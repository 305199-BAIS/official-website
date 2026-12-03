let all=[];const L=document.getElementById("list"),q=document.getElementById("q"),c=document.getElementById("cat");
const esc=s=>String(s).replace(/[&<>"]/g,x=>"&#"+x.charCodeAt(0)+";");
function show(){const s=q.value.toLowerCase(),k=c.value;const r=all.filter(a=>(!k||a.category===k)&&(a.title+a.summary).toLowerCase().includes(s));
L.innerHTML=r.length?r.map(a=>`<article class="card"><h3>${esc(a.title)}</h3><p><small>${esc(a.date)} | ${esc(a.category)}</small></p><p>${esc(a.summary)}</p></article>`).join(""):"<p>No matching announcements.</p>"}
fetch("data/announcements.json").then(r=>r.json()).then(d=>{all=d;[...new Set(d.map(a=>a.category))].forEach(x=>c.add(new Option(x,x)));show()}).catch(()=>L.textContent="Could not load announcements. Open the site through a web server or GitHub Pages, not by double-clicking the file.");
q.oninput=show;c.onchange=show;