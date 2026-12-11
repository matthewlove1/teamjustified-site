/* Keys the House Key's lines for c02 (Team Justified; computer voice until real voices are recorded). Creative Dawn / Matthias Love. */
window.FPV_LINES={
 "intro": {
  "t": "Welcome to Team Justified! I'm Keys. This design is an open book, because every man gets a new chapter. Tap a chapter in the contents, or a tab on the edge, and the page turns.",
  "u": ""
 },
 "home": {
  "t": "This is the contents page. Pick any chapter, or turn the page to start at chapter one: who we serve.",
  "u": ""
 },
 "why": {
  "t": "Here's who we serve: men coming home after incarceration and justice-impacted men. Men with registered sex-offender status are welcome, subject to applicable laws, restrictions and screening.",
  "u": ""
 },
 "services": {
  "t": "Here's what Team Justified offers: a safe, clean, structured place to live, resources and help, and faith-based mentoring and accountability.",
  "u": ""
 },
 "about": {
  "t": "Meet our founder, David, and what we stand on. Second Corinthians five seventeen: if any man be in Christ, he is a new creature.",
  "u": ""
 },
 "reviews": {
  "t": "These spots are saved for real stories from the men. For now they're samples, clearly marked, so nobody gets fooled.",
  "u": ""
 },
 "gallery": {
  "t": "A look at Team Justified. These are sample pictures until David sends real photos of the houses.",
  "u": ""
 },
 "areas": {
  "t": "Team Justified serves men coming home to Indianapolis. House addresses are shared once a man is accepted, to keep everybody safe.",
  "u": ""
 },
 "faq": {
  "t": "Good questions, straight answers. Who can live here, what it costs, and the house rules.",
  "u": ""
 },
 "contact": {
  "t": "Call or text Team Justified at 317, 966, 5432. Families, chaplains and case managers can reach out too.",
  "u": ""
 },
 "quote": {
  "t": "Apply to live here, or refer a man. It opens a text to Team Justified with your words ready to send.",
  "u": ""
 },
 "extra": {
  "t": "Here's how to help rebuild a life: give items, volunteer, or bring your church or business alongside as a partner.",
  "u": ""
 }
};
var CSSX="@media (max-width:520px){#fpv{right:auto!important;left:10px!important;flex-direction:row!important;bottom:36px!important}}#fpv.show .fpv-t{pointer-events:none}#fpv:not(.show) .fpv-bub{pointer-events:none;visibility:hidden}";
window.FPV_OPTS={pos:"left",bottom:8,hook:function(FPV){
  var SEL="section.spread[id^=\"sp-\"]", MODE="hidden", PRE="sp-", ALIAS={};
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
