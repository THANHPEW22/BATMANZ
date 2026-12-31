
(()=>{"use strict";const main=document.getElementById("main-photo");if(!main)return;
const thumbs=Array.from(document.querySelectorAll(".photo-thumb")),count=document.getElementById("photo-count"),dialog=document.getElementById("photo-dialog"),zoom=document.getElementById("dialog-photo");
const images=thumbs.map(b=>b.querySelector("img").getAttribute("src"));let current=0;
function show(n,scroll=false){current=(n+images.length)%images.length;main.src=images[current];main.alt=main.alt.replace(/ \d+$/,"")+" "+(current+1);count.textContent=(current+1)+" / "+images.length;thumbs.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===current)));if(scroll)thumbs[current].scrollIntoView({block:"nearest",inline:"nearest"});if(dialog.open)zoom.src=images[current];}
thumbs.forEach((b,i)=>b.addEventListener("click",()=>show(i)));
document.querySelector(".photo-prev").addEventListener("click",()=>show(current-1,true));
document.querySelector(".photo-next").addEventListener("click",()=>show(current+1,true));
document.querySelector(".photo-open").addEventListener("click",()=>{zoom.src=images[current];dialog.showModal()});
document.getElementById("dialog-close").addEventListener("click",()=>dialog.close());
document.getElementById("dialog-prev").addEventListener("click",()=>show(current-1,true));
document.getElementById("dialog-next").addEventListener("click",()=>show(current+1,true));
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")show(current-1,true);if(e.key==="ArrowRight")show(current+1,true)});
let startX=0;main.addEventListener("touchstart",e=>{startX=e.changedTouches[0].clientX},{passive:true});main.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>45)show(current+(d<0?1:-1),true)},{passive:true});
})();
