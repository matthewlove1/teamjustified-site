/* Keys's lines for c06 (Team Justified Ministries; computer voice). Creative Dawn / Matthias Love. */
window.FPV_LINES={
 "intro": {
  "t": "Welcome to Team Justified! I'm Keys. This design is chairs pulled up to the table. Swipe or tap Next to move up a chair, or tap a brass plaque to jump ahead.",
  "u": ""
 },
 "home": {
  "t": "Chair one: welcome home. Your past does not have to define your future.",
  "u": ""
 },
 "why": {
  "t": "Chair two: who we serve. Men coming home after incarceration, and justice-impacted men.",
  "u": ""
 },
 "services": {
  "t": "Chair three: what we offer. Tap each one to read about it.",
  "u": ""
 },
 "about": {
  "t": "Chair four: meet David, our founder, and what we stand on. Just-if-I'd never sinned.",
  "u": ""
 },
 "reviews": {
  "t": "Chair five is saved for real stories from the men. The samples are clearly marked.",
  "u": ""
 },
 "beforeafter": {
  "t": "Chair six: life change. From one bag at the bus stop to a key in the door. Slide the bar.",
  "u": ""
 },
 "gallery": {
  "t": "Chair seven: a look around. These are sample pictures for now.",
  "u": ""
 },
 "faq": {
  "t": "Chair eight: good questions, answered.",
  "u": ""
 },
 "areas": {
  "t": "Chair nine: we're in Indianapolis. House addresses are shared once a man is accepted.",
  "u": ""
 },
 "quote": {
  "t": "Chair ten: apply to live here, or refer a man. It opens a text to Team Justified.",
  "u": ""
 },
 "extra": {
  "t": "Chair eleven: get involved. Leave the porch light on, give, volunteer, or partner with us.",
  "u": ""
 },
 "contact": {
  "t": "The last chair: call or text 317, 966, 5432. Together, we can rebuild lives.",
  "u": ""
 }
};
var CSSX="@media (max-width:520px){#fpv{left:auto!important;right:10px!important;flex-direction:row-reverse!important;bottom:476px!important}}#fpv.show .fpv-t{pointer-events:none}#fpv:not(.show) .fpv-bub{pointer-events:none;visibility:hidden}";
window.FPV_OPTS={pos:"left",bottom:8,hook:function(FPV){
  var SEL="section.pew[id^=\"pew-\"]", MODE="front", PRE="pew-", ALIAS={};
  var st=document.createElement("style"); st.textContent=CSSX; document.head.appendChild(st);
  var secs=[].slice.call(document.querySelectorAll(SEL)); if(!secs.length) return;
  var ATTR=MODE==="hidden"?"hidden":MODE==="aria"?"aria-current":"class";
  function key(el){ var k=MODE==="aria"?el.getAttribute("data-k"):el.id.slice(PRE.length); return ALIAS[k]||k; }
  function on_(v){ return v!=null && v!=="false"; }
  function act(el){ return MODE==="hidden" ? !el.hidden : MODE==="aria" ? on_(el.getAttribute("aria-current")) : el.classList.contains(MODE); }
  var pend=null, t=null, was=null;
  secs.forEach(function(s){ if(act(s)&&key(s)!=="home") was=key(s); });
  function fire(){ t=null; if(pend&&pend!==was){ was=pend; FPV.say(pend); } pend=null; }
  var mo=new MutationObserver(function(recs){
    recs.forEach(function(r){ var el=r.target, now=act(el), before;
      if(MODE==="hidden") before=r.oldValue===null; else if(MODE==="aria") before=on_(r.oldValue); else before=(" "+(r.oldValue||"")+" ").indexOf(" "+MODE+" ")>=0;
      if(r.attributeName===ATTR && now && !before) pend=key(el); });
    if(pend){ clearTimeout(t); t=setTimeout(fire,300); }
  });
  if(MODE==="aria") document.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest("button[data-k]"); if(!b) return; var k=key(b); if(k){ was=null; pend=k; clearTimeout(t); t=setTimeout(fire,300); } },true);
  secs.forEach(function(s){ mo.observe(s,{attributes:true,attributeOldValue:true,attributeFilter:[ATTR]}); });
}};
