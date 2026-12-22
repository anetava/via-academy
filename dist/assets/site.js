document.addEventListener("DOMContentLoaded",()=>{
 const menu=document.querySelector(".menu-toggle"),nav=document.querySelector("#main-nav"),st=document.querySelector(".search-toggle"),sp=document.querySelector("#header-search"),input=document.querySelector("#site-search"),results=document.querySelector("#search-results");
 function setMenu(open){nav.classList.toggle("hidden",!open);menu.setAttribute("aria-expanded",String(open));}
 function setSearch(open){sp.classList.toggle("hidden",!open);st.setAttribute("aria-expanded",String(open));if(open){input.focus();renderSearch();}}
 menu.addEventListener("click",()=>{const open=nav.classList.contains("hidden");setSearch(false);setMenu(open);});
 st.addEventListener("click",()=>{const open=sp.classList.contains("hidden");setMenu(false);setSearch(open);});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){setMenu(false);setSearch(false);}});
 document.addEventListener("click",e=>{if(!e.target.closest(".head")){setMenu(false);setSearch(false);}});
 const clean=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 function renderSearch(){let q=clean(input.value.trim());let matches=(window.SLI_SEARCH||[]).filter(p=>!q||q.split(/\s+/).every(t=>clean(p.title+" "+p.desc+" "+p.category).includes(t))).slice(0,12);results.replaceChildren();if(!matches.length){let li=document.createElement("li");li.textContent="Nenalezen žádný odpovídající výsledek.";results.append(li);return;}for(const p of matches){const li=document.createElement("li"),a=document.createElement("a"),sm=document.createElement("small");a.href=p.url;a.textContent=p.title;sm.textContent=p.category;a.append(sm);li.append(a);results.append(li);}}
 input.addEventListener("input",renderSearch);
 const filters=document.querySelectorAll("[data-filter]"),rows=document.querySelectorAll("[data-category]");
 filters.forEach(btn=>{btn.setAttribute("aria-pressed",String(btn.classList.contains("active")));btn.addEventListener("click",()=>{filters.forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn));});rows.forEach(row=>row.classList.toggle("hidden",btn.dataset.filter!=="all"&&row.dataset.category!==btn.dataset.filter));});});
 const form=document.querySelector("#interest-form"),select=document.querySelector("#program-select"),status=document.querySelector("#form-status");
 if(form&&select){const p=new URLSearchParams(location.search).get("program");if([...select.options].some(o=>o.value===p))select.value=p;form.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(form);const txt=["Nezávazné vyjádření zájmu – School Leadership Institute","Program: "+select.options[select.selectedIndex].text,"Jméno: "+f.get("name"),"E-mail: "+f.get("email"),"Škola / organizace: "+f.get("organization"),"Pozice: "+f.get("role"),"Dotaz: "+f.get("message"),"Údaje nebyly odeslány institutu. Toto není přihláška."].join("\n");const u=URL.createObjectURL(new Blob([txt],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=u;a.download="nezavazny-zajem.txt";a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);status.classList.remove("hidden");});}
});
