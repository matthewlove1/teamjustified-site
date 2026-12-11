/* Creative Dawn credit badge — drop-in for every federation and client site.
   Usage: <script src="assets/cd-credit.js" defer></script>
   1) If the page already has a short credit line mentioning "Creative Dawn", the badge
      (logo + link) is put into that line in place, so the page height never changes.
   2) Otherwise the badge goes into the last <footer>, or into a small fixed pill
      in the bottom corner (data-cd-pos="left" on the script tag moves it to the left).
   Same look as the Broken Champions badge. */
(function(){
  var LOGO='https://brokenchampions.com/assets/img/creative-dawn-mark.webp';
  var URL='https://creativedawninc.com/';
  function css(){
    if(document.getElementById('cd-credit-css'))return;
    var st=document.createElement('style');st.id='cd-credit-css';
    st.textContent='.cd-credit{display:inline-flex;vertical-align:middle;line-height:1}'+
      '.cd-credit a{display:inline-flex;align-items:center;gap:6px;text-decoration:none!important;color:#d9d3f0!important;font:600 11px/1 system-ui,-apple-system,Segoe UI,sans-serif;letter-spacing:.04em;padding:3px 9px 3px 4px;border-radius:999px;border:1px solid rgba(139,92,246,.4);background:rgba(20,14,30,.55);white-space:nowrap;transition:border-color .2s,box-shadow .2s}'+
      '.cd-credit a:hover,.cd-credit a:focus-visible{border-color:#ff3da8;box-shadow:0 0 14px rgba(255,61,168,.35)}'+
      '.cd-credit img{width:16px;height:16px;object-fit:contain}'+
      '.cd-credit b{font-weight:800;background:linear-gradient(90deg,#a78bfa,#ff3da8);-webkit-background-clip:text;background-clip:text;color:transparent}'+
      '.cd-credit.cd-fixed{position:fixed;bottom:8px;right:8px;z-index:2147483000;opacity:.85}'+
      '.cd-credit.cd-fixed.cd-left{right:auto;left:8px}'+
      '.cd-credit.cd-fixed:hover{opacity:1}'+
      'a.cd-credit.cd-lite{display:inline;color:inherit!important;text-decoration:none!important;white-space:normal}'+
      'a.cd-credit.cd-lite img{width:12px;height:12px;vertical-align:-1px;margin-right:3px;display:inline}'+
      'a.cd-credit.cd-lite b{font-weight:800;background:linear-gradient(90deg,#a78bfa,#ff3da8);-webkit-background-clip:text;background-clip:text;color:transparent}'+
      '@media print{.cd-credit{display:none}}';
    document.head.appendChild(st);
  }
  function badge(cls){
    var s=document.createElement('span');s.className='cd-credit'+(cls?' '+cls:'');
    s.innerHTML='<a href="'+URL+'" target="_blank" rel="noopener" title="Website by Creative Dawn · Matthias Love"><img src="'+LOGO+'" alt="" width="16" height="16" loading="lazy">Designed by <b>Creative Dawn</b></a>';
    return s;
  }
  function add(){
    if(document.querySelector('.cd-credit'))return;
    css();
    var me=document.currentScript||document.querySelector('script[src*="cd-credit.js"]');
    /* 1) an existing short credit line */
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,hit=null;
    while(n=w.nextNode()){
      if(/Creative Dawn/i.test(n.nodeValue)){
        var el=n.parentElement;
        if(el&&!el.closest('script,style,[aria-hidden="true"],button,.cd-credit')&&el.textContent.length<200){hit=n}
      }
    }
    if(hit){
      /* "Website by <b>Creative Dawn</b>": swap the whole <b> and trim the "Website by " in front of it */
      var pe=hit.parentElement;
      if(/^\s*Creative Dawn\s*$/i.test(hit.nodeValue)&&pe&&/^(B|STRONG|EM|I|SPAN|A)$/.test(pe.tagName)&&pe.childNodes.length===1){
        var pv=pe.previousSibling;
        if(pv&&pv.nodeType===3&&/(Website|Designed|Built|Made)?\s*by\s*$/i.test(pv.nodeValue)){
          pv.nodeValue=pv.nodeValue.replace(/(Website|Designed|Built|Made)?\s*by\s*$/i,'');
          var t=document.createTextNode('Creative Dawn');pe.parentNode.replaceChild(t,pe);hit=t;
        }
      }
      var m=hit.nodeValue.match(/(Website|Designed|Built|Made)?\s*by\s+Creative Dawn|Creative Dawn/i);
      var before=hit.nodeValue.slice(0,m.index),after=hit.nodeValue.slice(m.index+m[0].length);
      var frag=document.createDocumentFragment();
      if(before)frag.appendChild(document.createTextNode(before));
      frag.appendChild(badge());
      if(after)frag.appendChild(document.createTextNode(after));
      var par=hit.parentNode,bd=frag.querySelector('.cd-credit');
      par.replaceChild(frag,hit);
      /* if it doesn't fit (hidden, off-screen, or widens the page), undo and use the corner pill */
      var r=bd.getBoundingClientRect(),de=document.documentElement;
      if(r.width<2||r.right>innerWidth-2||r.left<0||de.scrollWidth>innerWidth+1){
        /* lighter version: keep the original words, add the logo and make it a link (wraps like normal text) */
        var lite=document.createElement('a');lite.className='cd-credit cd-lite';lite.href=URL;lite.target='_blank';lite.rel='noopener';
        lite.innerHTML='<img src="'+LOGO+'" alt="" width="12" height="12" loading="lazy">'+(/by/i.test(m[0])?'':'Website by ')+m[0].replace(/Creative Dawn/i,'<b>Creative Dawn</b>');
        bd.parentNode.replaceChild(lite,bd);
      }
      return;
    }
    if(document.querySelector('.cd-credit'))return;
    /* 2) the last footer */
    var f=document.querySelectorAll('footer');
    if(f.length){var h0=document.documentElement.scrollHeight,b=badge();b.style.marginLeft='8px';(f[f.length-1].querySelector('.foot-in')||f[f.length-1]).appendChild(b);
      var r2=b.getBoundingClientRect();
      if(r2.width>=2&&r2.right<=innerWidth-2&&document.documentElement.scrollWidth<=innerWidth+1&&document.documentElement.scrollHeight<=h0)return;
      b.remove()}
    /* 3) small fixed pill that never changes page height */
    document.body.appendChild(badge('cd-fixed'+(me&&me.getAttribute('data-cd-pos')==='left'?' cd-left':'')));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
