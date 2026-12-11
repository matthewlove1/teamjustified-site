/* Team Justified: always-visible side tabs on every page, so David can always reach his options:
     "Vision Board" (mix/) and "All 20 designs" (gallery.html). The tab for the page you're already on is left out.
   Usage: <script src="assets/fp-nav.js?v=2" defer></script>  (data-base="../" on pages one folder down, data-pos="right" to start on the right)
   The pair moves itself to a spot where it covers no button or link. */
(function(){
  var me=document.currentScript||document.querySelector('script[src*="fp-nav.js"]');
  var base=(me&&me.getAttribute('data-base'))||'';
  var right=me&&me.getAttribute('data-pos')==='right';
  var path=location.pathname;
  var onBoard=/\/mix\/(index\.html)?$/.test(path), onGallery=/gallery\.html$/.test(path);
  function add(){
    /* inside the Vision Board's preview frame the board already has its own tabs: don't stack a second set */
    try{if(window.self!==window.top)return;}catch(e){return;}
    if(document.getElementById('fp-navtabs'))return;
    var st=document.createElement('style');
    st.textContent='#fp-navtabs{position:fixed;top:50%;left:0;z-index:2147482000;display:flex;gap:6px;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl}'+
      '#fp-navtabs a{display:flex;align-items:center;gap:6px;padding:12px 6px;color:#1b1420;font:800 12px/1 system-ui,-apple-system,Segoe UI,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;border:1px solid #f3d48a;border-left:0;border-radius:0 12px 12px 0;box-shadow:0 6px 20px rgba(0,0,0,.45);opacity:.93;transition:opacity .2s,padding .2s}'+
      '#fp-navtabs.r a{border-left:1px solid #f3d48a;border-right:0;border-radius:12px 0 0 12px}'+
      '#fp-navtabs a:hover,#fp-navtabs a:focus-visible{opacity:1;padding:12px 9px;outline:2px solid #fff4d6;outline-offset:2px}'+
      '#fp-all20{background:linear-gradient(180deg,#e7b04d,#c98a2b)}'+
      '#fp-vboard{background:linear-gradient(180deg,#8fb4ff,#2f6fe0);border-color:#cfe0ff!important}'+
      '#fp-navtabs span{writing-mode:horizontal-tb;font-size:13px}'+
      '@media (max-width:520px){#fp-navtabs a{font-size:10px;padding:10px 4px}#fp-navtabs{gap:4px}}'+
      '@media print{#fp-navtabs{display:none}}';
    document.head.appendChild(st);
    var w=document.createElement('nav');w.id='fp-navtabs';w.setAttribute('aria-label','Preview shortcuts');
    var h='';
    if(!onBoard) h+='<a id="fp-vboard" href="'+base+'mix/" title="Open the Vision Board: mix your own look" aria-label="Open the Vision Board"><span aria-hidden="true">🎨</span>Vision Board</a>';
    if(!onGallery) h+='<a id="fp-all20" href="'+base+'gallery.html" title="See all 20 design examples" aria-label="See all 20 design examples"><span aria-hidden="true">▦</span>All 20 designs</a>';
    if(!h)return;
    w.innerHTML=h;document.body.appendChild(w);
    /* dodge: try spots on both edges until the tabs cover no button or link */
    function covers(){var links=w.querySelectorAll('a');for(var L=0;L<links.length;L++){var q=links[L].getBoundingClientRect(),cx=q.left+q.width/2;for(var y=q.top+3;y<q.bottom-3;y+=8){var es=document.elementsFromPoint(cx,y);for(var i=0;i<es.length;i++){var e=es[i];if(w.contains(e))continue;if(/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(e.tagName)){var cs=getComputedStyle(e);if(cs.visibility!=='hidden'&&cs.opacity!=='0')return true;}}}}return false;}
    function place(sd,top){w.style.top=top+'%';if(sd==='left'){w.style.left='0';w.style.right='auto';w.style.transform='translateY(-50%) rotate(180deg)';w.classList.remove('r');}else{w.style.left='auto';w.style.right='0';w.style.transform='translateY(-50%)';w.classList.add('r');}}
    function dodge(){var first=right?'right':'left',other=right?'left':'right',tops=[50,35,65,25,75,42,58];
      for(var t=0;t<tops.length;t++){for(var s=0;s<2;s++){place(s?other:first,tops[t]);if(!covers())return;}}
      place(first,50);}
    place(right?'right':'left',50);
    setTimeout(dodge,900);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(dodge,300);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
