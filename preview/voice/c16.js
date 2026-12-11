/* Keys voice lines for c16 · House Week (Team Justified Ministries preview, Creative Dawn / Matthias Love). Computer voice until real voices are recorded. */
window.FPV_LINES={
 "intro": {
  "t": "Hi, I'm Keys, the house key! This design is House Week: tap a day along the bottom to open a part of life at Team Justified, and the morning and evening switch shows a second page for that day.",
  "u": ""
 },
 "home": {
  "t": "Welcome home. Team Justified Ministries is men's re-entry housing in Indianapolis. Your past does not have to define your future.",
  "u": ""
 },
 "live": {
  "t": "The kitchen table is where it happens: a safe, clean, structured home, with support, accountability, and hope for a successful future.",
  "u": ""
 },
 "why": {
  "t": "Here's who we serve: men coming home after incarceration, and justice-impacted men. Men with registered sex-offender status are welcome, subject to applicable laws, restrictions and screening.",
  "u": ""
 },
 "faq": {
  "t": "Here are the questions men and families ask: who can live here, what it costs, and how to start. Got one we missed? Call or text 317, 966, 5432.",
  "u": ""
 },
 "services": {
  "t": "Here's what we offer: a safe, clean place to live, resources and help, and faith-based mentoring and accountability. Second chances.",
  "u": ""
 },
 "extra": {
  "t": "Want to help rebuild a life? Give items, volunteer, or partner as a church or employer: adopt a house, or hire a man coming home.",
  "u": ""
 },
 "about": {
  "t": "Meet David, our founder. He turns houses into homes for men coming home. No photo. He's shy. I'm a key, I get it.",
  "u": ""
 },
 "believe": {
  "t": "What we stand on: justified means just-if-I'd never sinned. Second Corinthians five seventeen: old things are passed away; behold, all things are become new.",
  "u": ""
 },
 "gallery": {
  "t": "These are sample pictures for now. Real photos of the houses are coming.",
  "u": ""
 },
 "reviews": {
  "t": "These stories are marked as samples. Real stories from the men go here, only with their written OK.",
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
 "quote": {
  "t": "Apply to live here. Tell us a little, and it opens a text to Team Justified, ready to send. Nothing is stored.",
  "u": ""
 },
 "prayer": {
  "t": "Know a man coming home? Fill this in and it opens a text to Team Justified, ready to send. Nothing is stored.",
  "u": ""
 }
};
(function(){var m=innerWidth<700;window.FPV_OPTS={pos:m?"left":"left",bottom:m?20:10,hook:function(FPV){
  /* taps pass through Keys's speech bubble (only his two small buttons take taps), and nothing catches taps while she is hidden */
  var st=document.createElement('style');st.textContent='#fpv .fpv-bub{pointer-events:none}#fpv .fpv-bub button{pointer-events:auto}#fpv:not(.show) .fpv-bub button{pointer-events:none}';document.head.appendChild(st);
  /* only talk about sections the visitor opens: ignore the page's own opening animation before the first tap or key */
  var armed=false;function arm(){armed=true;}document.addEventListener('pointerdown',arm,true);document.addEventListener('keydown',arm,true);
  var G={say:function(k){if(armed)FPV.say(k);}};
  (function(FPV){var ps=[].slice.call(document.querySelectorAll('.panel[id^="p-"]'));
  var mo=new MutationObserver(function(rs){var hit=null;rs.forEach(function(r){var el=r.target,was=(' '+(r.oldValue||'')+' ').indexOf(' on ')>-1;if(!was&&el.classList.contains('on'))hit=el;});if(hit)FPV.say(hit.id.slice(2));});
  ps.forEach(function(p){mo.observe(p,{attributes:true,attributeFilter:['class'],attributeOldValue:true});});})(G);}};})();
