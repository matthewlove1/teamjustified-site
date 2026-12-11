/* Keys' voice lines for gallery.html (computer voice). Creative Dawn · Matthias Love */
window.FPV_LINES={
 "intro": {
  "t": "Here are twenty different ways Team Justified's site could look. Same heart, a different way to get around in each one. Point at one and I'll tell you about it, or tap to try it.",
  "u": ""
 },
 "g01": {
  "t": "Window of Hope. Each glowing pane opens a different part.",
  "u": ""
 },
 "g02": {
  "t": "A New Chapter. Turn the pages, chapter by chapter.",
  "u": ""
 },
 "g03": {
  "t": "Porch Lights. Light a lamp to open its part.",
  "u": ""
 },
 "g04": {
  "t": "Welcome Folder. The folder a man gets on move-in day.",
  "u": ""
 },
 "g05": {
  "t": "A Day at the House. From first light to the porch light.",
  "u": ""
 },
 "g06": {
  "t": "Chairs at the Table. Pull up a chair.",
  "u": ""
 },
 "g07": {
  "t": "Porch Bell. Ring the bell to move on.",
  "u": ""
 },
 "g08": {
  "t": "The Road Home. Follow the road home.",
  "u": ""
 },
 "g09": {
  "t": "House Handbook. Thumb tabs down the edge.",
  "u": ""
 },
 "g10": {
  "t": "Kitchen Table. Every seat holds a part.",
  "u": ""
 },
 "g11": {
  "t": "Two Front Doors. Two ways in.",
  "u": ""
 },
 "g12": {
  "t": "The Greeter. I'll welcome you in myself.",
  "u": ""
 },
 "g13": {
  "t": "Homecoming Magazine. Cover story and spreads.",
  "u": ""
 },
 "g14": {
  "t": "Hope Wall. Cards on the wall.",
  "u": ""
 },
 "g15": {
  "t": "Welcome Film. Every part is a chapter.",
  "u": ""
 },
 "g16": {
  "t": "House Week. Every day of the week.",
  "u": ""
 },
 "g17": {
  "t": "Stepping Stones. Step stone to stone.",
  "u": ""
 },
 "g18": {
  "t": "House Photo Album. Polaroids on the table.",
  "u": ""
 },
 "g19": {
  "t": "Bright Tile Board. Big friendly tiles.",
  "u": ""
 },
 "g20": {
  "t": "Scripture Slides. Simple and elegant, verse by verse.",
  "u": ""
 }
};
function fpvCell(){var c=document.querySelectorAll("#g a.c");if(innerWidth>760||c.length<20)return 10;var r=c[c.length-1].getBoundingClientRect();return Math.max(10,Math.round(innerHeight-r.bottom+(r.height-46)/2));}
function fpvBottom(sel,maxW){var e=document.querySelector(sel);if(!e||innerWidth>maxW)return 10;return Math.max(10,Math.round(innerHeight-e.getBoundingClientRect().top+4));}
function fpvKeep(sel,maxW){addEventListener("resize",function(){var d=document.getElementById("fpv");if(d)d.style.bottom=fpvBottom(sel,maxW)+"px";});}
window.FPV_OPTS={pos:"right",bottom:fpvCell(),hook:function(FPV){addEventListener("resize",function(){var d=document.getElementById("fpv");if(d)d.style.bottom=fpvCell()+"px";});
  var g=document.getElementById("g");if(!g)return;
  /* Voice on/off + Hide only appear after tapping Keys, so his bubble never sits on a design card. */
  var bx=document.getElementById("fpv"),dv=bx&&bx.querySelector(".fpv-dove");if(dv)dv.addEventListener("click",function(){bx.classList.add("fpv-ctl");clearTimeout(bx._c);bx._c=setTimeout(function(){bx.classList.remove("fpv-ctl");},9000);});var t=null,lastK=null,touch=false;
  function key(a){var m=(a.getAttribute("href")||"").match(/c(\d\d)\.html/);return m?"g"+m[1]:null;}
  function card(e){return e.target&&e.target.closest?e.target.closest("a.c"):null;}
  g.addEventListener("pointerdown",function(e){touch=e.pointerType!=="mouse";},true);
  g.addEventListener("mouseover",function(e){if(touch)return;var a=card(e);if(!a)return;var k=key(a);if(!k||k===lastK)return;clearTimeout(t);t=setTimeout(function(){lastK=k;FPV.say(k);},220);});
  g.addEventListener("mouseleave",function(){clearTimeout(t);lastK=null;});
  g.addEventListener("focusin",function(e){if(touch)return;var a=card(e);var k=a&&key(a);if(k&&k!==lastK){lastK=k;FPV.say(k);}});
  /* Tap (touch): say the line first, then open the design when Keys finishes (max 4.5 s). */
  g.addEventListener("click",function(e){if(!touch)return;var a=card(e);if(!a||a.classList.contains("wait"))return;var k=key(a);if(!k||!FPV.on)return;
    e.preventDefault();var href=a.href,done=false;function go(){if(done)return;done=true;location.href=href;}
    FPV.say(k,true);var box=document.getElementById("fpv");var started=false;
    var mo=box&&new MutationObserver(function(){if(box.classList.contains("talking"))started=true;else if(started){mo.disconnect();setTimeout(go,150);}});
    if(mo)mo.observe(box,{attributes:true,attributeFilter:["class"]});setTimeout(go,4500);});
}};
/* hidden bubble must not block taps underneath */
(function(){var s=document.createElement("style");s.textContent="#fpv:not(.show) .fpv-bub{pointer-events:none;visibility:hidden}#fpv .fpv-bub{pointer-events:none!important}#fpv .fpv-row{display:none!important}#fpv.fpv-ctl .fpv-row{display:flex!important}#fpv .fpv-row button{pointer-events:auto}@media (min-width:761px){#fpv{top:4px;bottom:auto!important;right:auto!important;left:50%;transform:translateX(-50%);align-items:flex-start!important}#fpv .fpv-dove{width:44px!important;height:38px!important}}";document.head.appendChild(s);})();
