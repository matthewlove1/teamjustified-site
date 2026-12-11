/* Team Justified: hero Music button plays the jingle; adds a "Watch our commercial" button. */
(function(){
  var COMM="assets/tj-film-v2.mp4?v=1";
  function ready(f){document.readyState!=="loading"?f():document.addEventListener("DOMContentLoaded",f);}
  ready(function(){
    var old=document.getElementById("dh-sound"); if(!old) return;
    var b=old.cloneNode(true); old.parentNode.replaceChild(b,old);
    b.removeAttribute("aria-disabled"); b.title="Play our song: Just-If-I'd (Team Justified)";
    var a=new Audio("assets/jingle.mp3"); a.preload="none";
    b.classList.add("fp-song");
    var st=document.createElement("style");
    st.textContent="@container (max-width:520px){#dsu-hero .dh-tools #dh-sound.fp-song{display:inline-flex!important}}";
    document.head.appendChild(st);
    var hero=b.closest("#dsu-hero");
    function narrow(){return hero&&hero.clientWidth<=520;}
    function lab(){b.textContent=a.paused?(narrow()?"♪ Song":"♪ Our song · tap to play"):(narrow()?"❚❚ Pause":"❚❚ Pause song"); b.setAttribute("aria-pressed",a.paused?"false":"true");}
    window.addEventListener("resize",lab);
    lab(); b.addEventListener("click",function(){a.paused?a.play().catch(function(){}):a.pause();});
    a.addEventListener("play",function(){lab();var v=document.getElementById("dh-v");if(v){try{v.currentTime=0;var q=v.play();if(q&&q.catch)q.catch(function(){});}catch(e){}}}); /* restart the hero film so the song and the picture line up */ a.addEventListener("pause",lab); a.addEventListener("ended",lab);
    document.addEventListener("visibilitychange",function(){if(document.hidden) a.pause();});
    window.addEventListener("pagehide",function(){a.pause();});
    var w=document.createElement("button"); w.type="button"; w.id="fp-watch"; w.textContent="▶ Watch our commercial"; w.className=b.className;
    b.parentNode.insertBefore(w,b);
    w.addEventListener("click",function(){
      a.pause();
      var m=document.createElement("div"); m.setAttribute("role","dialog"); m.setAttribute("aria-label","Team Justified jingle video");
      m.style.cssText="position:fixed;inset:0;z-index:2147483600;background:rgba(10,7,14,.92);display:grid;place-items:center;padding:12px";
      m.innerHTML='<video controls autoplay playsinline style="max-width:100%;max-height:calc(100% - 56px);border-radius:12px;box-shadow:0 20px 60px #000" src="'+COMM+'"></video><button type="button" style="position:absolute;top:12px;right:12px;font:700 16px/1 Lato,Arial,sans-serif;padding:10px 16px;border-radius:999px;border:1px solid #d9a441;background:#14101a;color:#f7f0e3;cursor:pointer">✕ Close</button>';
      function close(){var v=m.querySelector("video"); v.pause(); m.remove(); w.focus(); document.removeEventListener("keydown",esc);}
      function esc(e){if(e.key==="Escape") close();}
      m.querySelector("button").onclick=close; m.addEventListener("click",function(e){if(e.target===m) close();});
      document.addEventListener("keydown",esc); document.body.appendChild(m); m.querySelector("button").focus();
    });
  });
})();
