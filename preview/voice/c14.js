/* Keys voice lines for c14 · Hope Wall (Team Justified Ministries preview, Creative Dawn / Matthias Love). Computer voice until real voices are recorded. */
window.FPV_LINES={
 "why": {
  "t": "Who we serve: men coming home after incarceration, and justice-impacted men. Men with registered sex-offender status are welcome, subject to applicable laws, restrictions and screening.",
  "u": ""
 },
 "services": {
  "t": "Pinned right here: a place to live, resources and help, mentoring and accountability, and a real second chance. Tap a tab to see each one.",
  "u": ""
 },
 "about": {
  "t": "Meet David, and what Team Justified stands on. Just-if-I'd never sinned. Old things are passed away; all things are become new.",
  "u": ""
 },
 "reviews": {
  "t": "These cards are saved for real stories from the men. For now they're samples, marked so nobody gets fooled.",
  "u": ""
 },
 "gallery": {
  "t": "A look at the houses. Sample pictures for now, until David sends the real ones.",
  "u": ""
 },
 "areas": {
  "t": "Team Justified serves men coming home to Indianapolis. House addresses are shared after a man is accepted, to keep everybody safe.",
  "u": ""
 },
 "faq": {
  "t": "Hank the Hammer nailed these down: who can live here, what it costs, the house rules. Tap a question to open it.",
  "u": ""
 },
 "contact": {
  "t": "Call or text 317, 966, 5432. Families, case managers, chaplains and the men themselves, all welcome.",
  "u": ""
 },
 "quote": {
  "t": "Apply for a room, or refer a man. It opens a text to Team Justified, ready to send.",
  "u": ""
 },
 "extra": {
  "t": "Want to help rebuild a life? Give items, volunteer, or partner as a church or employer. Grab a corner of the wall.",
  "u": ""
 },
 "intro": {
  "t": "Hi, I'm Keys, the house key! This is the Hope Wall. Read the cards, pin a prayer for a man coming home, or tap the tabs along the ledge to open any part of the site.",
  "u": ""
 },
 "home": {
  "t": "This is the Hope Wall. Every card is a prayer for a man coming home. Pin your own; it stays on your device unless you text it to us.",
  "u": ""
 }
};
(function(){var st=document.createElement('style');st.textContent="#fpv:not(.show) .fpv-bub{visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s}@media (max-width:520px){#fpv{right:10px!important;left:auto!important;flex-direction:row-reverse!important;bottom:40px!important}}";document.head.appendChild(st);var W=function(FPV,getKey,extra){var last=null,t=null;try{last=getKey();}catch(e){}
  function check(){t=null;var k=null;try{k=getKey();}catch(e){}if(k&&k!==last){last=k;FPV.say(k);}}
  new MutationObserver(function(){if(!t)t=setTimeout(check,90);}).observe(document.body,{subtree:true,attributes:true,attributeFilter:["class","hidden","aria-hidden"]});
  if(extra)extra(FPV);};
window.FPV_OPTS={pos:"right",bottom:340,hook:function(FPV){W(FPV,function(){var s=[].filter.call(document.querySelectorAll('.sheet'),function(x){return !x.hidden&&!x.classList.contains('sink');})[0];return s?s.id.slice(3):'home';});}};})();
