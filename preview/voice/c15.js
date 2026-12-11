/* Keys voice lines for c15 · Welcome Film (Team Justified Ministries preview, Creative Dawn / Matthias Love). Computer voice until real voices are recorded. */
window.FPV_LINES={
 "intro": {
  "t": "Hi, I'm Keys, the house key! This one plays like a film: the Team Justified story in eleven chapters. Pick a chapter on the right, or tap Play all and I'll roll the whole thing.",
  "u": ""
 },
 "home": {
  "t": "Now showing: the welcome film. Your past does not have to define your future. Grab some popcorn. Or a key.",
  "u": ""
 },
 "why": {
  "t": "Chapter two: who we serve. Men coming home after incarceration, and justice-impacted men. Men with registered sex-offender status are welcome, subject to applicable laws, restrictions and screening.",
  "u": ""
 },
 "services": {
  "t": "Chapter three: what we offer. A place to live, resources and help, mentoring and accountability, and a real second chance.",
  "u": ""
 },
 "about": {
  "t": "Chapter four: David, and what we stand on. Just-if-I'd never sinned. Second Corinthians five seventeen.",
  "u": ""
 },
 "reviews": {
  "t": "Chapter five is saved for real stories from the men. These are samples for now, and they're marked that way.",
  "u": ""
 },
 "gallery": {
  "t": "Chapter six: a look at the houses. Sample pictures until David sends the real ones.",
  "u": ""
 },
 "areas": {
  "t": "Chapter seven: Indianapolis. House addresses are shared after a man is accepted. Safety first, for everybody.",
  "u": ""
 },
 "faq": {
  "t": "Chapter eight: straight answers. Who can live here, what it costs, the house rules. Tap a question to open it.",
  "u": ""
 },
 "contact": {
  "t": "Chapter nine: call or text 317, 966, 5432. Families, case managers and chaplains are welcome to reach out too.",
  "u": ""
 },
 "quote": {
  "t": "Chapter ten: apply for a room, or refer a man. It opens a text to Team Justified, ready to send.",
  "u": ""
 },
 "extra": {
  "t": "Final chapter: help rebuild a life. Give items, volunteer, or partner as a church or employer. Roll credits.",
  "u": ""
 }
};
(function(){var m=innerWidth<700;window.FPV_OPTS={pos:m?"right":"left",bottom:m?30:520,hook:function(FPV){
  /* taps pass through Keys' speech bubble (only his two small buttons take taps), and nothing catches taps while he is hidden */
  var st=document.createElement('style');st.textContent='#fpv .fpv-bub{pointer-events:none}#fpv .fpv-bub button{pointer-events:auto}#fpv:not(.show) .fpv-bub button{pointer-events:none}';document.head.appendChild(st);
  /* only talk about sections the visitor opens: ignore the page's own opening animation before the first tap or key */
  var armed=false;function arm(){armed=true;}document.addEventListener('pointerdown',arm,true);document.addEventListener('keydown',arm,true);
  var G={say:function(k){if(armed)FPV.say(k);}};
  (function(FPV){var K=["home","why","services","about","reviews","gallery","areas","faq","contact","quote","extra"];
  var bs=[].slice.call(document.querySelectorAll('#clist button[data-i]'));
  var mo=new MutationObserver(function(rs){rs.forEach(function(r){var b=r.target;if(b.getAttribute('aria-current')==='true'&&r.oldValue!=='true')FPV.say(K[+b.getAttribute('data-i')]);});});
  bs.forEach(function(b){mo.observe(b,{attributes:true,attributeFilter:['aria-current'],attributeOldValue:true});});})(G);}};})();
