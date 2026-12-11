/* Keys's lines for c07 (Team Justified Ministries; computer voice). Creative Dawn / Matthias Love. */
window.FPV_LINES={
 "intro": {
  "t": "Welcome to Team Justified! I'm Keys. This design is a porch bell. Ring the bell, or pull the rope, and the next part of the house swings into view.",
  "u": ""
 },
 "home": {
  "t": "Ding dong! Somebody's home. Your past does not have to define your future.",
  "u": ""
 },
 "why": {
  "t": "Here's who we serve: men coming home after incarceration, and justice-impacted men.",
  "u": ""
 },
 "faq": {
  "t": "Good questions, answered. Who can live here, what it costs, and how to apply.",
  "u": ""
 },
 "services": {
  "t": "Ring, ring: here's what we offer. A place to live, resources and help, mentoring, and second chances.",
  "u": ""
 },
 "about": {
  "t": "Meet David, our founder. He restores houses and turns them into homes for men coming home.",
  "u": ""
 },
 "believe": {
  "t": "What we stand on: just-if-I'd never sinned. All things are become new.",
  "u": ""
 },
 "reviews": {
  "t": "This ring is saved for real stories from the men. The samples are clearly marked.",
  "u": ""
 },
 "gallery": {
  "t": "A look around the house. These are sample pictures for now.",
  "u": ""
 },
 "extra": {
  "t": "Want to help? Leave the porch light on and pray, give, volunteer, or partner with us.",
  "u": ""
 },
 "prayer": {
  "t": "Know a man coming home? Refer him here, and it opens a text to Team Justified.",
  "u": ""
 },
 "contact": {
  "t": "Call or text 317, 966, 5432.",
  "u": ""
 },
 "quote": {
  "t": "Apply to live here. Fill it in and your phone opens a text, ready to send.",
  "u": ""
 },
 "areas": {
  "t": "We're in Indianapolis. House addresses are shared once a man is accepted. Together, we can rebuild lives.",
  "u": ""
 }
};
var CSSX="@media (max-width:520px){#fpv{right:auto!important;left:10px!important;flex-direction:row!important;bottom:8px!important}}#fpv.show .fpv-t{pointer-events:none}#fpv:not(.show) .fpv-bub{pointer-events:none;visibility:hidden}";
window.FPV_OPTS={pos:"left",bottom:8,hook:function(FPV){
  var SEL="section.panel[id^=\"p-\"]", MODE="on", PRE="p-", ALIAS={};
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
