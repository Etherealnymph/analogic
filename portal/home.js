"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const localPath=p=>p.split('/').map(encodeURIComponent).join('/');
const pretty=n=>n.toLocaleString('en-US');
const startTime=Date.parse("2026-12-14T00:00:00+08:00");
function showTime(){
  const diff=Date.now()-startTime;
  const seconds=Math.floor(diff/1000), s=Math.abs(seconds), pad=x=>String(x).padStart(2,'0');
  $("#elapsed-label").textContent=diff<0?"距启动":"已运行";
  $("#elapsed").textContent=Math.floor(s/86400)+" 天 "+pad(Math.floor(s/3600)%24)+":"+pad(Math.floor(s/60)%60)+":"+pad(s%60);
  $("#runtime").setAttribute('aria-label',$("#elapsed-label").textContent+" "+$("#elapsed").textContent+"，计时起点为北京时间 2026 年 12 月 14 日零点");
}
function tick(){showTime();setTimeout(tick,1005-Date.now()%1000)}
tick();
document.addEventListener('visibilitychange',showTime);
$("#theme").onclick=()=>{
  const d=document.documentElement.dataset;d.theme=d.theme==="dark"?"light":"dark";
  try{localStorage.setItem('analogic:theme',d.theme)}catch{}
};
const rootPath=document.documentElement.dataset.root||"";
const webBase="https://etherealnymph.github.io/web-projects/";
const others=[
  ["chip","硅海图谱","浏览模拟电路拓扑","analog-atlas/"],
  ["pulse","观澜电路","搭建与仿真电路","circuit-lab/"],
  ["book","硅间札记","芯片设计笔记","silicon-notes/"],
  ["wave","GM/ID Studio","晶体管设计与选型","gm-id-studio/dist/GM-ID-Studio.html"],
  ["grid","逻辑织机","试验数字逻辑","logic-loom/"],
  ["globe","芯片工作台","查看观澜的芯片设计项目","workbench.html"]
];
function action(text,where,cls=""){
 if(cls==="download")return '<a download href="'+rootPath+localPath(where)+'">'+text+'</a>';
 if(where[0]==="#")return '<button class="'+cls+'" data-browse="'+where.slice(1)+'">'+text+'</button>';
 return '<a class="'+cls+'" target="_blank" rel="noopener" href="'+rootPath+localPath(where.split("#")[0])+(where.includes("#")?"#"+encodeURIComponent(where.split("#")[1]):"")+'">'+text+'</a>'
}
$("#cards").innerHTML=cards.map(([id,title,tag,cat,folder,to,blurb,links])=>
 '<article class="card" data-cat="'+cat+'"><div class="cardhead">'+badge(id)+'<div><h3>'+action(title,to)+'</h3><small>'+tag+'</small></div>'+glyph("external")+'</div><p>'+blurb+'</p><div class="links">'+links.map(a=>action(...a)).join('')+action(glyph("folder")+"文件","#"+folder,"open-folder")+'</div></article>').join("");
$("#related-items").innerHTML=others.map(([ic,title,desc,url])=>'<a href="'+webBase+url+'" target="_blank" rel="noreferrer">'+glyph(ic)+'<div>'+title+'<small>'+desc+'</small></div>'+glyph("external")+'</a>').join("");
$("#filters").onclick=e=>{
 const btn=e.target.closest("button");if(!btn)return;
 $$("#filters button").forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
 $$(".card").forEach(c=>c.hidden=btn.textContent!=="全部" && btn.textContent!==c.dataset.cat)
};
let timer;
function note(msg){$("#notice").textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$("#notice").textContent="",2600)}
async function copyName(path){
 const value=new URL((window.filePrefix||'')+localPath(path),location.href).href;
 try{await navigator.clipboard.writeText(value);note('已复制链接')}
 catch{prompt("复制链接",value)}
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-browse]');
 if(a)window.explore?.(a.dataset.browse)
});
function focusSearch(){
 if(window.explore)window.explore("");
 else location.hash="files";
 $("#query").focus({preventScroll:true})
}
$("#find").onclick=focusSearch;
document.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k")||(e.key==='/'&&!e.target.matches("input,textarea,select"))){e.preventDefault();focusSearch()}
});
const sections=$$("nav a").map(a=>[a,$(a.hash)]);
function active(){
 let i=0;sections.forEach(([,el],j)=>{if(el.getBoundingClientRect().top<=125)i=j});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)i=sections.length-1;
 sections.forEach(([a],j)=>a.classList.toggle("active",j===i))
}
addEventListener("scroll",active,{passive:true});active();
