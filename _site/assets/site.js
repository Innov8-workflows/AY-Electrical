(function(){"use strict";
var nav=document.getElementById("nav");
var drawer=document.getElementById("drawer"),burger=document.getElementById("burger");
function openD(o){drawer.classList.toggle("open",o);burger.setAttribute("aria-expanded",o?"true":"false");document.body.style.overflow=o?"hidden":"";}
if(burger&&drawer){burger.addEventListener("click",function(){openD(true)});document.getElementById("closeDrawer").addEventListener("click",function(){openD(false)});drawer.querySelectorAll("nav a").forEach(function(a){a.addEventListener("click",function(){openD(false)})});}
document.querySelectorAll("[data-ba]").forEach(function(ba){
  var drag=false;
  var set=function(x){var r=ba.getBoundingClientRect();var p=Math.min(100,Math.max(0,((x-r.left)/r.width)*100));ba.style.setProperty("--pos",p.toFixed(2)+"%");};
  ba.addEventListener("pointerdown",function(e){drag=true;try{ba.setPointerCapture(e.pointerId)}catch(_){ }set(e.clientX);});
  ba.addEventListener("pointermove",function(e){if(drag)set(e.clientX);});
  ["pointerup","pointercancel"].forEach(function(t){ba.addEventListener(t,function(){drag=false;});});
});
var grid=document.getElementById("owGrid"),lb=document.getElementById("lightbox");
if(grid&&lb){
  var items=Array.prototype.slice.call(grid.querySelectorAll(".ow-item")),img=document.getElementById("lbImg"),cap=document.getElementById("lbCap"),ci=0;
  var show=function(){var im=items[ci].querySelector("img"),fc=items[ci].querySelector("figcaption");img.src=im.getAttribute("data-full")||im.src;img.alt=im.alt;cap.innerHTML=(fc?fc.textContent:"")+"<small>"+(ci+1)+" of "+items.length+"</small>";};
  var open=function(n){ci=n;show();lb.classList.add("open");document.body.style.overflow="hidden";};
  var close=function(){lb.classList.remove("open");document.body.style.overflow="";};
  var go=function(d){ci=(ci+d+items.length)%items.length;show();};
  items.forEach(function(it,n){it.addEventListener("click",function(){open(n);});});
  document.getElementById("lbClose").addEventListener("click",close);
  document.getElementById("lbPrev").addEventListener("click",function(e){e.stopPropagation();go(-1);});
  document.getElementById("lbNext").addEventListener("click",function(e){e.stopPropagation();go(1);});
  lb.addEventListener("click",function(e){if(e.target===lb)close();});
  document.addEventListener("keydown",function(e){if(!lb.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")go(-1);if(e.key==="ArrowRight")go(1);});
}
var form=document.getElementById("quoteForm");
if(form){form.addEventListener("submit",function(e){
  e.preventDefault();
  var v=function(k){return (form.elements[k]&&form.elements[k].value||"").trim();};
  if(!v("name")||!v("phone")){var bad=!v("name")?form.elements.name:form.elements.phone;bad.focus();bad.style.borderColor="#E4574C";setTimeout(function(){bad.style.borderColor="";},2200);return;}
  var lines=["Hi Aaron, I found you on your website and would like a quote.","","Name: "+v("name"),"Phone: "+v("phone"),"Area: "+(v("area")||"Not given"),"Service: "+v("service"),"","Details: "+(v("detail")||"Not given")];
  var url="https://wa.me/447504618944?text="+encodeURIComponent(lines.join("\n"));
  var win=window.open(url,"_blank");if(!win)window.location.href=url;
});}
})();
