<?php
/* Team Justified's Vision Board — saves mixes, counts votes, and sends the final pick to Matthias at Creative Dawn (never to anyone else automatically).
   (Creative Dawn, Oct 28 2026.) Data lives in a private folder OUTSIDE the public website folder.
   Actions:  POST save {mix}            -> {ok,id}
             GET  get&id=               -> {ok,mix,final}
             POST vote {id,love,part,note,name} -> {ok}
             GET  votes&id=             -> {ok,love,change,notes:[...]}
             POST final {id,note,summary} -> {ok,mailed}
             POST ask {q,matched,why,mix}  -> {ok,mailed}   (questions Keys couldn't answer)
             GET  questions               -> {ok,rows}                            */
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
function out($a) { echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
function fail($msg, $code = 400) { http_response_code($code); out(['ok' => false, 'error' => $msg]); }

$host = preg_replace('/^www\./', '', strtolower(preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')));
if (!in_array($host, ['teamjustified.com', 'leaderofvisionempoweringothers.com', 'localhost'], true)) fail('unknown site', 403);
$NOTIFY = 'admin@brokenchampions.com';           // Creative Dawn inbox (forwards to Matthias Love)
$FROM = 'no-reply@' . ($host === 'localhost' ? 'leaderofvisionempoweringothers.com' : $host);

$docroot = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? __DIR__), '/');
$dir = dirname($docroot) . '/tj-mix-data';   // kept apart from every other client's data
foreach (['', '/mixes', '/votes'] as $s) if (!is_dir($dir . $s)) @mkdir($dir . $s, 0700, true);
if (!is_writable($dir . '/mixes')) fail('storage unavailable', 500);

$a = $_GET['a'] ?? '';
$in = [];
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') { $raw = file_get_contents('php://input', false, null, 0, 65536); $in = json_decode((string)$raw, true) ?: []; }
function idok($id) { return is_string($id) && preg_match('/^[a-z0-9]{8}$/', $id); }
function txt($s, $n) { return mb_substr(trim(str_replace(["\0", "\r"], '', (string)$s)), 0, $n); }

// light flood control: 40 writes per address per 10 minutes
function limit($dir) { $ip = $_SERVER['REMOTE_ADDR'] ?? 'x'; $f = $dir . '/rate-' . substr(hash('sha256', $ip), 0, 16); $now = time();
  $h = is_file($f) ? array_filter(array_map('intval', explode(',', (string)file_get_contents($f))), fn($t) => $t > $now - 600) : [];
  if (count($h) >= 40) fail('slow down', 429); $h[] = $now; @file_put_contents($f, implode(',', $h), LOCK_EX); }

if ($a === 'save') {
  limit($dir);
  $mix = $in['mix'] ?? null; if (!is_array($mix)) fail('no mix');
  $json = json_encode($mix, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); if (strlen($json) > 20000) fail('too big');
  do { $id = substr(str_shuffle('abcdefghjkmnpqrstuvwxyz23456789'), 0, 8); } while (is_file("$dir/mixes/$id.json"));
  file_put_contents("$dir/mixes/$id.json", json_encode(['mix' => $mix, 'saved' => date('c'), 'final' => null]), LOCK_EX);
  out(['ok' => true, 'id' => $id]);
}
if ($a === 'get') {
  $id = $_GET['id'] ?? ''; if (!idok($id) || !is_file("$dir/mixes/$id.json")) fail('not found', 404);
  $d = json_decode(file_get_contents("$dir/mixes/$id.json"), true); out(['ok' => true, 'mix' => $d['mix'], 'final' => $d['final'] ?? null]);
}
if ($a === 'vote') {
  limit($dir);
  $id = $in['id'] ?? ''; if (!idok($id) || !is_file("$dir/mixes/$id.json")) fail('not found', 404);
  $v = ['when' => date('c'), 'love' => !empty($in['love']), 'part' => txt($in['part'] ?? '', 40), 'note' => txt($in['note'] ?? '', 500), 'name' => txt($in['name'] ?? '', 60)];
  file_put_contents("$dir/votes/$id.jsonl", json_encode($v, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
  out(['ok' => true]);
}
if ($a === 'votes') {
  $id = $_GET['id'] ?? ''; if (!idok($id)) fail('bad id');
  $love = 0; $change = 0; $notes = []; $f = "$dir/votes/$id.jsonl";
  if (is_file($f)) foreach (file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $l) { $v = json_decode($l, true); if (!$v) continue;
    if ($v['love']) $love++; else $change++; if ($v['note'] !== '' || $v['part'] !== '') $notes[] = ['name' => $v['name'], 'part' => $v['part'], 'note' => $v['note'], 'love' => $v['love']]; }
  out(['ok' => true, 'love' => $love, 'change' => $change, 'notes' => array_slice(array_reverse($notes), 0, 30)]);
}
if ($a === 'final') {
  limit($dir);
  $id = $in['id'] ?? ''; if (!idok($id) || !is_file("$dir/mixes/$id.json")) fail('not found', 404);
  $d = json_decode(file_get_contents("$dir/mixes/$id.json"), true);
  $d['final'] = ['when' => date('c'), 'note' => txt($in['note'] ?? '', 1000)];
  file_put_contents("$dir/mixes/$id.json", json_encode($d), LOCK_EX);
  $link = 'https://' . ($host === 'localhost' ? 'leaderofvisionempoweringothers.com' : $host) . ($host === 'teamjustified.com' ? '/preview' : '/tj-2863e717be') . '/mix/?m=' . $id;
  $body = "Team Justified picked a mix: \"This is the one.\"\n\nOpen it: $link\n\n" . txt($in['summary'] ?? '', 6000) .
    "\n\nTheir note: " . ($d['final']['note'] !== '' ? $d['final']['note'] : '(none)') . "\n";
  $sent = @mail($NOTIFY, '=?UTF-8?B?' . base64_encode('Team Justified: a Vision Board mix was picked') . '?=', $body,
    "From: Team Justified Vision Board <$FROM>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8", '-f' . $FROM);
  out(['ok' => true, 'mailed' => (bool)$sent, 'link' => $link]);
}
if ($a === 'ask') {   // a question Keys couldn't answer (or she asked Matthias directly): saved + emailed to Matthias
  limit($dir);
  $q = txt($in['q'] ?? '', 600); if ($q === '') fail('empty');
  $row = ['when' => date('c'), 'q' => $q, 'matched' => txt($in['matched'] ?? '', 200), 'why' => txt($in['why'] ?? 'unknown', 20), 'mix' => idok($in['mix'] ?? '') ? $in['mix'] : ''];
  file_put_contents("$dir/questions.jsonl", json_encode($row, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
  $body = "Someone asked Keys a question on Team Justified's Vision Board:\n\n\"$q\"\n\n" . ($row['matched'] !== '' ? "Closest answer Keys had: " . $row['matched'] . "\n\n" : "Keys had no answer for this one.\n\n") .
    "See every question: https://teamjustified.com/preview/mix/inbox.html\n";
  $sent = @mail($NOTIFY, '=?UTF-8?B?' . base64_encode('Team Justified: a question for Matthias') . '?=', $body,
    "From: Team Justified Vision Board <$FROM>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8", '-f' . $FROM);
  out(['ok' => true, 'mailed' => (bool)$sent]);
}
if ($a === 'questions') {   // for Matthias's inbox page
  $f = "$dir/questions.jsonl"; $rows = [];
  if (is_file($f)) foreach (file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $l) { $v = json_decode($l, true); if ($v) $rows[] = $v; }
  out(['ok' => true, 'rows' => array_slice(array_reverse($rows), 0, 60)]);
}
if ($a === 'recent') {   // for Matthias's inbox page: newest saved mixes, final picks first
  $rows = [];
  foreach (glob("$dir/mixes/*.json") as $f) { $d = json_decode(file_get_contents($f), true); if (!$d) continue; $id = basename($f, '.json');
    $vf = "$dir/votes/$id.jsonl"; $love = 0; $chg = 0;
    if (is_file($vf)) foreach (file($vf, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $l) { $v = json_decode($l, true); if ($v && $v['love']) $love++; elseif ($v) $chg++; }
    $rows[] = ['id' => $id, 'saved' => $d['saved'] ?? '', 'final' => $d['final'] ?? null, 'shell' => $d['mix']['shell'] ?? '', 'love' => $love, 'change' => $chg]; }
  usort($rows, fn($x, $y) => [($y['final'] ? 1 : 0), $y['saved']] <=> [($x['final'] ? 1 : 0), $x['saved']]);
  out(['ok' => true, 'rows' => array_slice($rows, 0, 40)]);
}
fail('unknown action');
