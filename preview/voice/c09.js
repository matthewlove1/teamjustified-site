/* Keys the House Key: voice lines for c09 (Team Justified Ministries preview, Creative Dawn / Matthias Love). Computer voice until real voices are recorded. */
window.FPV_LINES={
 "why": {
  "t": "Here's how coming home works, step by step: reach out, move in, grow, and rebuild. Men with registered sex-offender status are welcome, subject to applicable laws, restrictions and screening.",
  "u": ""
 },
 "faq": {
  "t": "These are the questions men and families ask most: who can live here, what it costs, the house rules. Tap one for the answer.",
  "u": ""
 },
 "services": {
  "t": "Here's what Team Justified offers: a place to live, resources and help, faith-based mentoring and accountability, and second chances.",
  "u": ""
 },
 "about": {
  "t": "Meet David, our founder. He builds homes that rebuild lives, one house and one man at a time.",
  "u": ""
 },
 "believe": {
  "t": "Just-if-I'd never sinned. That's what justified means. Second Corinthians five seventeen: old things are passed away, all things are become new.",
  "u": ""
 },
 "reviews": {
  "t": "This page is saved for real stories from the men. For now these are samples, clearly marked, so nobody gets fooled.",
  "u": ""
 },
 "gallery": {
  "t": "Here's a look at the houses. These are sample pictures until David sends real photos.",
  "u": ""
 },
 "extra": {
  "t": "One brick doesn't build a house. You do. Light a candle and pray, give, volunteer, or share this page.",
  "u": ""
 },
 "prayer": {
  "t": "Know a man coming home? Refer him here. It opens a text to Team Justified, ready to send.",
  "u": ""
 },
 "quote": {
  "t": "We leave the light on. Apply to live here, and it opens a text to Team Justified with your words ready to send.",
  "u": ""
 },
 "intro": {
  "t": "Welcome to Team Justified! I'm Keys. This is the house handbook. Tap a tab on the right edge to turn to any page.",
  "u": ""
 },
 "home": {
  "t": "Your past does not have to define your future. Men's re-entry housing, right here in Indianapolis. Call or text 317, 966, 5432.",
  "u": ""
 },
 "contact": {
  "t": "Call or text 317, 966, 5432. Families, case managers, chaplains and the men themselves, all welcome.",
  "u": ""
 },
 "areas": {
  "t": "Team Justified serves men coming home to Indianapolis. House addresses are shared once a man is accepted. Safety first, for everybody.",
  "u": ""
 }
};
(function(){var st=document.createElement('style');st.textContent="#fpv:not(.show) .fpv-bub{visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s}@media (max-width:520px){#fpv{right:10px!important;left:auto!important;flex-direction:row-reverse!important;bottom:50px!important}}";document.head.appendChild(st);var W=function(FPV,getKey,extra){var last=null,t=null;try{last=getKey();}catch(e){}
  function check(){t=null;var k=null;try{k=getKey();}catch(e){}if(k&&k!==last){last=k;FPV.say(k);}}
  new MutationObserver(function(){if(!t)t=setTimeout(check,90);}).observe(document.body,{subtree:true,attributes:true,attributeFilter:["class","hidden","aria-hidden"]});
  if(extra)extra(FPV);};
window.FPV_OPTS={pos:"left",bottom:10,hook:function(FPV){W(FPV,function(){var p=document.querySelector('.panel.on');return p?p.id.slice(2):null;});}};})();
