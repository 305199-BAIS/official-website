let items=[];const G=document.getElementById("gal"),S=document.getElementById("gcat"),D=document.getElementById("lb");
const esc=s=>String(s).replace(/[&<>"]/g,x=>"&#"+x.charCodeAt(0)+";");
function show(){G.innerHTML=items.filter(i=>!S.value||i.category===S.value).map((i,n)=>`<figure class="card"><img src="${esc(i.src)}" alt="${esc(i.alt)}" tabindex="0" data-n="${n}" loading="lazy"><figcaption>${esc(i.caption)}</figcaption></figure>`).join("")}
G.onclick=G.onkeydown=e=>{if(e.type==="keydown"&&e.key!=="Enter")return;const im=e.target.closest("img");if(!im)return;document.getElementById("lbimg").src=im.src;document.getElementById("lbimg").alt=im.alt;document.getElementById("lbcap").textContent=im.alt;D.showModal()};
document.getElementById("lbx").onclick=()=>D.close();S.onchange=show;
fetch("data/gallery.json").then(r=>r.json()).then(d=>{items=d;[...new Set(d.map(i=>i.category))].forEach(x=>S.add(new Option(x,x)));show()}).catch(()=>G.textContent="Could not load gallery.");