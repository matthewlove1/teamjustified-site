/* Team Justified voice guide: Keys the house key talks on every page (computer voice until real voices are recorded), voice ON by default.
   Page setup (before </body>):
     <script src="voice/<page>.js?v=1"></script>      defines window.FPV_LINES = { intro:{t:"text",u:"https://...mp3/wav"}, someKey:{t,u}, ... }
     <script src="assets/fp-voice.js?v=1" defer></script>
   Optional on the voice/<page>.js data file: window.FPV_OPTS = { pos:"left"|"right", bottom:<px>, hook:function(FPV){...} }
   API: FPV.say(key)  · FPV.stop()  · FPV.on (bool) · FPV.toggle()
   Browsers block sound until the first tap or key press: the intro line plays on that first gesture.
   Voice off is remembered on this device (localStorage "fpVoice" = "off"). */
(function(){
  var L=window.FPV_LINES||{}, O=window.FPV_OPTS||{};
  var IDLE=(document.currentScript&&document.currentScript.src||"").replace(/assets\/fp-voice\.js.*$/,"")+"assets/cast/keys4.webp";
  var POINT=IDLE.replace("keys4.webp","keys4b.webp");
  var STILL=IDLE;
  var on=true; try{ if(localStorage.getItem("fpVoice")==="off") on=false; }catch(e){}
  var au=new Audio(); au.preload="none";
  var unlocked=false, introDone=false, hideT=null, box, img, txt, btn, last=null;
  var side=O.pos==="left"?"left":"right";
  function css(){
    var st=document.createElement("style"); st.id="fpv-css";
    st.textContent="#fpv{position:fixed;"+side+":10px;bottom:"+(O.bottom!=null?O.bottom:10)+"px;z-index:2147481000;display:flex;align-items:flex-end;gap:6px;flex-direction:"+(side==="right"?"row-reverse":"row")+";pointer-events:none;max-width:min(380px,calc(100vw - 20px))}"+
    "#fpv .fpv-dove{pointer-events:auto;width:64px;height:56px;border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 6px 12px rgba(0,0,0,.5));flex:none}"+
    "#fpv .fpv-dove img{width:100%;height:100%;object-fit:contain}"+
    "#fpv .fpv-bub{pointer-events:auto;background:#fff8ec;color:#2a1a22;border:2px solid #d9a441;border-radius:14px;padding:8px 10px;font:500 13px/1.35 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45);opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s;max-width:290px}"+
    "#fpv.show .fpv-bub{opacity:1;transform:none}"+
    "#fpv:not(.show) .fpv-bub{pointer-events:none;visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s}"+
    "#fpv .fpv-bub b{color:#8a2a3a}"+
    "#fpv .fpv-row{display:flex;gap:6px;margin-top:6px}"+
    "#fpv .fpv-row button{font:700 11px/1 system-ui,sans-serif;padding:5px 9px;border-radius:999px;border:1px solid #c98a2b;background:#fff;color:#6b2a35;cursor:pointer}"+
    "#fpv.talking .fpv-dove{animation:fpvbob .5s ease-in-out infinite alternate}"+
    "@keyframes fpvbob{to{transform:translateY(-4px) rotate(-3deg)}}"+
    "@media (max-width:520px){#fpv .fpv-dove{width:52px;height:46px}#fpv .fpv-bub{font-size:12px;max-width:230px}}"+
    "@media (prefers-reduced-motion:reduce){#fpv.talking .fpv-dove{animation:none}}"+
    "@media print{#fpv{display:none}}";
    document.head.appendChild(st);
  }
  function build(){
    css();
    box=document.createElement("div"); box.id="fpv"; box.setAttribute("aria-live","polite");
    box.innerHTML='<button type="button" class="fpv-dove" aria-label="Keys: tap to hear him again"><img alt="" src="'+IDLE+'"></button>'+
      '<div class="fpv-bub" role="status"><div class="fpv-t"><b>Keys:</b> Tap anywhere and I\'ll talk you through this page.</div><div class="fpv-row"><button type="button" class="fpv-vo"></button><button type="button" class="fpv-x">Hide</button></div></div>';
    document.body.appendChild(box);
    img=box.querySelector("img"); txt=box.querySelector(".fpv-t"); btn=box.querySelector(".fpv-vo");
    img.onerror=function(){img.onerror=null; img.src=STILL;};
    btn.onclick=function(e){e.stopPropagation(); FPV.toggle();};
    box.querySelector(".fpv-x").onclick=function(e){e.stopPropagation(); hide();};
    box.querySelector(".fpv-dove").onclick=function(e){e.stopPropagation(); unlocked=true; FPV.say(last||"intro",true);};
    lab(); show(); hideLater(7000);
  }
  function lab(){ if(btn) btn.textContent=on?"🔊 Voice on":"🔇 Voice off"; }
  function show(){ clearTimeout(hideT); box&&box.classList.add("show"); }
  function hide(){ clearTimeout(hideT); box&&box.classList.remove("show"); }
  function hideLater(ms){ clearTimeout(hideT); hideT=setTimeout(hide,ms); }
  function plain(s){ var d=document.createElement("div"); d.innerHTML=s; return d.textContent||""; }
  au.addEventListener("playing",function(){box&&box.classList.add("talking"); if(img){img.src=POINT;}});
  ["ended","pause","error"].forEach(function(ev){au.addEventListener(ev,function(){box&&box.classList.remove("talking"); if(img){img.src=IDLE;} if(ev!=="pause") hideLater(2500);});});
  var FPV={
    get on(){return on;},
    say:function(key,force){
      var l=L[key]; if(!l||!box) return; last=key;
      txt.innerHTML="<b>Keys:</b> "+plain(l.t).replace(/[<>&]/g,function(c){return {"<":"&lt;",">":"&gt;","&":"&amp;"}[c];});
      show(); au.pause();
      if(on && l.u && (unlocked||force)){ au.src=l.u; var p=au.play(); if(p&&p.catch) p.catch(function(){ hideLater(9000); }); }
      else if(on && (unlocked||force) && window.speechSynthesis){ try{ speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance(plain(l.t)); u.rate=1.05; u.pitch=1.15;
        var vs=speechSynthesis.getVoices().filter(function(v){return /^en/i.test(v.lang);}); var m=vs.filter(function(v){return /david|mark|guy|daniel|george|james|male|ryan|eric|christopher|aaron/i.test(v.name);}); if((m[0]||vs[0])) u.voice=m[0]||vs[0];
        u.onstart=function(){box&&box.classList.add("talking"); if(img) img.src=POINT;}; u.onend=function(){box&&box.classList.remove("talking"); if(img) img.src=IDLE; hideLater(2500);}; speechSynthesis.speak(u);}catch(e){ hideLater(9000); } }
      else { hideLater(Math.max(5000, plain(l.t).length*55)); }
    },
    stop:function(){ au.pause(); try{speechSynthesis.cancel();}catch(e){} },
    toggle:function(){ on=!on; try{localStorage.setItem("fpVoice",on?"on":"off");}catch(e){} lab(); if(!on){ au.pause(); try{speechSynthesis.cancel();}catch(e){} } else if(last) FPV.say(last,true); }
  };
  window.FPV=FPV;
  function first(){
    if(unlocked) return; unlocked=true;
    document.removeEventListener("pointerdown",first,true); document.removeEventListener("keydown",first,true);
    if(!introDone && L.intro){ introDone=true; setTimeout(function(){ if(!last || last==="intro") FPV.say("intro"); },120); }
  }
  function start(){
    build();
    document.addEventListener("pointerdown",first,true); document.addEventListener("keydown",first,true);
    document.addEventListener("visibilitychange",function(){ if(document.hidden) au.pause(); });
    window.addEventListener("pagehide",function(){ au.pause(); });
    if(typeof O.hook==="function"){ try{ O.hook(FPV); }catch(e){} }
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",start); else start();
})();
