/* Keys the House Key: voice lines for c19 (Team Justified Ministries, Creative Dawn / Matthias Love). The computer voice reads them. */
window.FPV_LINES={
 "intro": {
  "t": "Hi, I'm Keys! This design is the bright tile board. Tap any tile and it grows to fill the screen. Tap All tiles to come back.",
  "u": ""
 },
 "home": {
  "t": "This is our welcome film. Team Justified is men's re-entry housing in Indianapolis. Your past does not have to define your future.",
  "u": ""
 },
 "why": {
  "t": "Here's who walks through our door: men coming home after incarceration, and justice-impacted men. Men with registered sex-offender status are welcome, subject to applicable laws, restrictions and screening.",
  "u": ""
 },
 "about": {
  "t": "Meet David, our founder. He restores houses and turns them into homes for men coming home. Photo coming. He's shy. I'm a key, I get it.",
  "u": ""
 },
 "believe": {
  "t": "What we stand on: justified means just-if-I'd never sinned. Second Corinthians five seventeen: old things are passed away; all things are become new.",
  "u": ""
 },
 "services": {
  "t": "Here's what Team Justified hands you: a safe, clean place to live, resources and help, and faith-based mentoring and accountability.",
  "u": ""
 },
 "gallery": {
  "t": "These are sample pictures for now. Real photos of the houses are coming. Frankie the frame is already complaining.",
  "u": ""
 },
 "reviews": {
  "t": "These stories are marked as samples. Real stories from the men go here, only with their written OK.",
  "u": ""
 },
 "faq": {
  "t": "Good questions: who can live here, what it costs, and where the houses are. Got one we missed? Call or text 317, 966, 5432.",
  "u": ""
 },
 "quote": {
  "t": "Apply to live here. Tell us a little, and it opens a text to Team Justified, ready to send.",
  "u": ""
 },
 "areas": {
  "t": "We serve men coming home to Indianapolis. House addresses are shared once a man is accepted. Safety first, for everybody.",
  "u": ""
 },
 "contact": {
  "t": "A real person answers. Call or text 317, 966, 5432.",
  "u": ""
 },
 "extra": {
  "t": "Want to help rebuild a life? Leave the porch light on and pray, give, volunteer, or share this page. Partner churches and employers welcome.",
  "u": ""
 },
 "prayer": {
  "t": "Know a man coming home? Fill this in and it opens a text to Team Justified, ready to send. Nothing is stored.",
  "u": ""
 },
 "board": {
  "t": "Back to all the tiles. Tap any one and it opens up big.",
  "u": ""
 }
};
(function(){var m=innerWidth<700;window.FPV_OPTS={pos:m?"left":"left",bottom:m?40:10,hook:function(FPV){
  /* taps pass through Keys' speech bubble (only his two small buttons take taps), and nothing catches taps while he is hidden */
  var st=document.createElement('style');st.textContent='#fpv .fpv-bub{pointer-events:none}#fpv .fpv-bub button{pointer-events:auto}#fpv:not(.show) .fpv-bub button{pointer-events:none}';document.head.appendChild(st);
  /* only talk about sections the visitor opens: ignore the page's own opening animation before the first tap or key */
  var armed=false;function arm(){armed=true;}document.addEventListener('pointerdown',arm,true);document.addEventListener('keydown',arm,true);
  var G={say:function(k){if(armed)FPV.say(k);}};
  (function(FPV){var ps=[].slice.call(document.querySelectorAll('.panel[id^="p-"]'));
  var mo=new MutationObserver(function(rs){var hit=null;rs.forEach(function(r){var el=r.target,was=(' '+(r.oldValue||'')+' ').indexOf(' on ')>-1;if(!was&&el.classList.contains('on'))hit=el;});if(hit)FPV.say(hit.id.slice(2));});
  ps.forEach(function(p){mo.observe(p,{attributes:true,attributeFilter:['class'],attributeOldValue:true});});var op=document.getElementById('open');if(op)new MutationObserver(function(rs){rs.forEach(function(r){var was=(' '+(r.oldValue||'')+' ').indexOf(' on ')>-1;if(was&&!op.classList.contains('on'))FPV.say('board');});}).observe(op,{attributes:true,attributeFilter:['class'],attributeOldValue:true});})(G);}};})();
