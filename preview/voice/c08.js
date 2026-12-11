/* Keys's lines for c08 (Team Justified Ministries; computer voice). Creative Dawn / Matthias Love. */
window.FPV_LINES={
 "why": {
  "t": "Here's who we serve: men coming home after incarceration, and justice-impacted men. Reach out, move in, grow, rebuild.",
  "u": ""
 },
 "faq": {
  "t": "These are the questions men and families ask most: who can live here, what it costs, how to apply. Tap one for the answer.",
  "u": ""
 },
 "services": {
  "t": "Here's what we offer: a place to live, resources and help, faith-based mentoring, and second chances.",
  "u": ""
 },
 "about": {
  "t": "Meet David, our founder. He restores houses and turns them into homes for men coming home.",
  "u": ""
 },
 "believe": {
  "t": "We stand on this: just-if-I'd never sinned. Second Corinthians five seventeen: all things are become new.",
  "u": ""
 },
 "reviews": {
  "t": "This is where stories from the men will go. For now these are clearly marked samples.",
  "u": ""
 },
 "gallery": {
  "t": "Here's a look around. These are sample pictures until the real photos of the houses come in.",
  "u": ""
 },
 "extra": {
  "t": "Want to help? Leave the porch light on and pray, give, volunteer, or partner with us.",
  "u": ""
 },
 "prayer": {
  "t": "Know a man coming home? Refer him here. It opens a text to Team Justified.",
  "u": ""
 },
 "quote": {
  "t": "Ready to apply? Fill it in and your phone opens a text to Team Justified, ready to send.",
  "u": ""
 },
 "intro": {
  "t": "Hi, I'm Keys! This is the road home. Tap any stop along the road, or press Drive on, and the little car takes you there.",
  "u": ""
 },
 "home": {
  "t": "Back at the start of the road. Your past does not have to define your future.",
  "u": ""
 },
 "contact": {
  "t": "Here's how to reach us: call or text 317, 966, 5432.",
  "u": ""
 },
 "areas": {
  "t": "Welcome home! Team Justified is in Indianapolis. House addresses are shared once a man is accepted. Together, we can rebuild lives.",
  "u": ""
 }
};
(function(){var st=document.createElement('style');st.textContent="#fpv:not(.show) .fpv-bub{visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s}@media (max-width:520px){#fpv{left:10px!important;right:auto!important;flex-direction:row!important;bottom:50px!important}}";document.head.appendChild(st);var W=function(FPV,getKey,extra){var last=null,t=null;try{last=getKey();}catch(e){}
  function check(){t=null;var k=null;try{k=getKey();}catch(e){}if(k&&k!==last){last=k;FPV.say(k);}}
  new MutationObserver(function(){if(!t)t=setTimeout(check,90);}).observe(document.body,{subtree:true,attributes:true,attributeFilter:["class","hidden","aria-hidden"]});
  if(extra)extra(FPV);};
window.FPV_OPTS={pos:"right",bottom:170,hook:function(FPV){W(FPV,function(){var p=document.querySelector('.panel.on');return p?p.id.slice(2):null;});}};})();
