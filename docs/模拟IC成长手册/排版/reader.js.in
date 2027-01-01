"use strict";
try {
  const theme=localStorage.getItem("analogic:theme");
  if(theme) document.documentElement.dataset.theme=theme;
} catch {}
const menu=document.getElementById("menu");
const chapters=document.getElementById("chapters");
function showMenu(open){
  chapters.classList.toggle("open",open);
  menu.setAttribute("aria-expanded",String(open));
  menu.textContent=open?"收起":"篇目";
  if(open)chapters.querySelector("[aria-current]").scrollIntoView({block:"nearest"});
}
menu.onclick=()=>showMenu(!chapters.classList.contains("open"));
document.addEventListener("keydown",event=>{
  if(event.key==="Escape" && chapters.classList.contains("open")){showMenu(false);menu.focus()}
});
chapters.addEventListener("click",()=>showMenu(false));
if(location.protocol==="file:"){
  document.querySelectorAll("[data-disk]").forEach(a=>{
    a.href=a.dataset.disk;
    a.hidden=false;
    if(a.parentNode.classList.contains("disk-actions"))a.parentNode.hidden=false;
  });
  document.querySelectorAll(".offline").forEach(p=>p.hidden=true);
}
const query=document.getElementById("lookup");
if(query){
  const tables=Array.from(document.querySelectorAll("article .table"));
  function filter(){
    const words=query.value.trim().toLowerCase().split(/\s+/);
    let count=0;
    for(const table of tables){
      let found=0;
      for(const row of table.querySelectorAll("tbody tr")){
        const text=row.textContent.toLowerCase();
        row.hidden=!words.every(word=>text.includes(word));
        if(!row.hidden)found++;
      }
      table.hidden=!found;
      count+=found;
    }
    document.getElementById("matches").value=count+" 条";
  }
  query.addEventListener("input",filter);
  for(const link of document.querySelectorAll(".contents a")){
    link.addEventListener("click",()=>{query.value="";filter()});
  }
  filter();
}
