/* Keys's lines for c05 (Team Justified Ministries; computer voice). Creative Dawn / Matthias Love. */
window.FPV_LINES={
 "intro": {
  "t": "Welcome to Team Justified! I'm Keys. This design is a day at the house. Drag the sun across the sky, or tap a dot, to move from first light to the porch light.",
  "u": ""
 },
 "home": {
  "t": "Good morning! Your past does not have to define your future. Men's re-entry housing, right here in Indianapolis.",
  "u": ""
 },
 "why": {
  "t": "Here's who we serve: men coming home after incarceration, and justice-impacted men. Reach out, move in, grow, rebuild.",
  "u": ""
 },
 "about": {
  "t": "Meet David, our founder. He restores houses and turns them into homes for men coming home.",
  "u": ""
 },
 "believe": {
  "t": "What we stand on: just-if-I'd never sinned. Second Corinthians five seventeen: all things are become new.",
  "u": ""
 },
 "services": {
  "t": "Midday is full of what we offer: a place to live, resources and help, mentoring, and second chances.",
  "u": ""
 },
 "gallery": {
  "t": "A look around. These are sample pictures until the real photos of the houses come in.",
  "u": ""
 },
 "reviews": {
  "t": "This part of the day is saved for real stories from the men. The samples are marked, so nobody gets fooled.",
  "u": ""
 },
 "faq": {
  "t": "Good questions, answered. Who can live here, what it costs, and how to apply.",
  "u": ""
 },
 "quote": {
  "t": "Apply to live here. Fill it in and your phone opens a text to Team Justified, ready to send.",
  "u": ""
 },
 "areas": {
  "t": "We're in Indianapolis. House addresses are shared once a man is accepted, to protect the men who live there.",
  "u": ""
 },
 "contact": {
  "t": "Call or text 317, 966, 5432. A real person will get back to you.",
  "u": ""
 },
 "extra": {
  "t": "As dusk falls, here's how to help: leave the porch light on and pray, give, volunteer, or partner with us.",
  "u": ""
 },
 "prayer": {
  "t": "Know a man coming home? Refer him here. Together, we can rebuild lives.",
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
