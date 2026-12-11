/* Keys voice lines for c12 · The Greeter (Team Justified Ministries preview, Creative Dawn / Matthias Love). Computer voice until real voices are recorded. */
window.FPV_LINES={
 "why": {
  "t": "Who we serve: men coming home after incarceration, and justice-impacted men. Reach out, move in, grow, rebuild. Men with registered sex-offender status are welcome, subject to applicable laws, restrictions and screening.",
  "u": ""
 },
 "services": {
  "t": "Here's what Team Justified hands you: a place to live, resources and help, faith-based mentoring and accountability, and a real second chance.",
  "u": ""
 },
 "about": {
  "t": "Meet David and what we stand on. Just-if-I'd never sinned. Second Corinthians five seventeen: old things are passed away, all things are become new.",
  "u": ""
 },
 "reviews": {
  "t": "These pages are saved for real stories from the men. For now they're samples, and they're marked that way so nobody gets fooled.",
  "u": ""
 },
 "gallery": {
  "t": "A look at the houses. These are sample pictures until David sends real photos. Frankly, I'm better looking in person.",
  "u": ""
 },
 "areas": {
  "t": "We serve men coming home to Indianapolis. House addresses are shared after a man is accepted. Safety first, for everybody.",
  "u": ""
 },
 "faq": {
  "t": "Good questions, straight answers: who can live here, what it costs, the house rules. Tap a question to open it.",
  "u": ""
 },
 "contact": {
  "t": "Call or text 317, 966, 5432. Families, case managers, chaplains and the men themselves are all welcome to reach out.",
  "u": ""
 },
 "quote": {
  "t": "Apply for a room, or refer a man. It opens a text to Team Justified with your words ready to send. No forms that eat your afternoon.",
  "u": ""
 },
 "extra": {
  "t": "Want to help rebuild a life? Give items, volunteer, or partner as a church or employer. Every brick counts.",
  "u": ""
 },
 "intro": {
  "t": "Hi, I'm Keys, and I open doors for a living. Ask me anything, or tap an answer below.",
  "u": ""
 },
 "home": {
  "t": "Welcome to Team Justified. Your past does not have to define your future. Tap an answer below and I will bring you whatever you want to see.",
  "u": ""
 }
};
(function(){var st=document.createElement('style');st.textContent="#fpv:not(.show) .fpv-bub{visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s}@media (max-width:520px){#fpv{right:10px!important;left:auto!important;flex-direction:row-reverse!important;bottom:10px!important}}";document.head.appendChild(st);var W=function(FPV,getKey,extra){var last=null,t=null;try{last=getKey();}catch(e){}
  function check(){t=null;var k=null;try{k=getKey();}catch(e){}if(k&&k!==last){last=k;FPV.say(k);}}
  new MutationObserver(function(){if(!t)t=setTimeout(check,90);}).observe(document.body,{subtree:true,attributes:true,attributeFilter:["class","hidden","aria-hidden"]});
  if(extra)extra(FPV);};
window.FPV_OPTS={pos:"left",bottom:10,hook:function(FPV){W(FPV,function(){var s=[].filter.call(document.querySelectorAll('#card .sec'),function(x){return !x.hidden;})[0];return s?s.id.slice(4):null;});}};})();
