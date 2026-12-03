document.getElementById("yr").textContent=new Date().getFullYear();
const b=document.getElementById("menuBtn"),m=document.getElementById("menu");
b.onclick=()=>{const o=m.classList.toggle("open");b.setAttribute("aria-expanded",o)};
const t=document.getElementById("top");addEventListener("scroll",()=>t.hidden=scrollY<400);t.onclick=()=>scrollTo({top:0});
document.querySelectorAll("[data-count]").forEach(e=>{const n=+e.dataset.count;let i=0;const s=setInterval(()=>{e.textContent=++i;if(i>=n)clearInterval(s)},120)});
const k=document.getElementById("tick");
if(k)fetch("data/announcements.json").then(r=>r.json()).then(d=>k.textContent=d[0]?d[0].title:"No announcements yet.").catch(()=>k.textContent="Announcements unavailable.");