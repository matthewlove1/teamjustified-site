/* Keys the House Key: voice lines for c11 (Team Justified Ministries preview, Creative Dawn / Matthias Love). Computer voice until real voices are recorded. */
window.FPV_LINES={
 "intro": {
  "t": "Welcome to Team Justified! I'm Keys, and I open doors for a living. Pick I'm coming home, or I'm here to help, and the door opens into a room just for you.",
  "u": ""
 },
 "new": {
  "t": "Coming home? Welcome. These signs take you to everything a man coming home needs to know.",
  "u": ""
 },
 "family": {
  "t": "Glad you're here! These signs are for families, case managers, chaplains and volunteers: our founder, stories, photos, and how to help.",
  "u": ""
 },
 "doors": {
  "t": "Back at the front doors. Pick either one. Your past does not have to define your future.",
  "u": ""
 },
 "why": {
  "t": "Here's how coming home works, step by step: reach out, move in, grow, and rebuild. Men with registered sex-offender status are welcome, subject to applicable laws, restrictions and screening.",
  "u": ""
 },
 "faq": {
  "t": "These are the questions men and families ask most: who can live here, what it costs, the house rules. Tap one for the answer.",
  "u": ""
 },
 "services": {
  "t": "Here's what Team Justified offers: a place to live, resources and help, faith-based mentoring, accountability, and second chances.",
  "u": ""
 },
 "areas": {
  "t": "Team Justified serves men coming home to Indianapolis. House addresses are shared once a man is accepted. Safety first, for everybody.",
  "u": ""
 },
 "quote": {
  "t": "We leave the light on. Apply to live here or refer a man, and it opens a text to Team Justified with your words ready to send.",
  "u": ""
 },
 "about": {
  "t": "Meet David, our founder, and what we stand on. Just-if-I'd never sinned. That's what justified means.",
  "u": ""
 },
 "reviews": {
  "t": "This room is saved for real stories from the men. For now these are samples, clearly marked, so nobody gets fooled.",
  "u": ""
 },
 "beforeafter": {
  "t": "Slide from before to after. One bag and no address, to a key, a bed and a future. This one is a sample story.",
  "u": ""
 },
 "gallery": {
  "t": "Here's a look at the houses. These are sample pictures until David sends real photos.",
  "u": ""
 },
 "extra": {
  "t": "One brick doesn't build a house. You do. Give, volunteer, partner with us, or share this page.",
  "u": ""
 },
 "contact": {
  "t": "Call or text 317, 966, 5432. Families, case managers, chaplains and the men themselves, all welcome.",
  "u": ""
 }
};
(function(){var st=document.createElement('style');st.textContent="#fpv:not(.show) .fpv-bub{visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s}@media (max-width:520px){#fpv{right:10px!important;left:auto!important;flex-direction:row-reverse!important;bottom:10px!important}}";document.head.appendChild(st);var W=function(FPV,getKey,extra){var last=null,t=null;try{last=getKey();}catch(e){}
  function check(){t=null;var k=null;try{k=getKey();}catch(e){}if(k&&k!==last){last=k;FPV.say(k);}}
  new MutationObserver(function(){if(!t)t=setTimeout(check,90);}).observe(document.body,{subtree:true,attributes:true,attributeFilter:["class","hidden","aria-hidden"]});
  if(extra)extra(FPV);};
window.FPV_OPTS={pos:"left",bottom:520,hook:function(FPV){var path=null;W(FPV,function(){var B=document.body;if(!B.classList.contains('inroom')){path=null;return 'doors';}
  var r=document.getElementById('c11-room').textContent.indexOf('here')>-1?'family':'new';var s=document.querySelector('#c11-stage .sec.on');
  if(r!==path){path=r;return r;}return s?s.dataset.k:r;});}};})();
