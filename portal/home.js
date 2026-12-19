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
if($('#runtime')){tick();document.addEventListener('visibilitychange',showTime)}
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
const view=document.documentElement.dataset.view;
const routes=['projects','downloads','files','related','skills'];
function legacyLink(){
 const name=location.hash.slice(1);
 if(view==='index' && routes.includes(name))location.replace(name+'.html');
}
legacyLink();
addEventListener('hashchange',legacyLink);

let timer;
function note(msg){
 $("#notice").textContent=msg;
 clearTimeout(timer);
 timer=setTimeout(()=>$("#notice").textContent="",2600);
}
async function copyName(path){
 const value=new URL((window.filePrefix||'')+localPath(path),location.href).href;
 try{await navigator.clipboard.writeText(value);note('已复制链接')}
 catch{prompt("复制链接",value)}
}
function focusSearch(){
 if(view!=='files'){location.href=rootPath+'files.html?search=1';return}
 window.explore?.("");
 $("#query").focus();
}
$("#find").onclick=focusSearch;
document.addEventListener('keydown',e=>{
 if(e.isComposing||document.querySelector('dialog[open]'))return;
 if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k")||(e.key==='/'&&!e.target.matches("input,textarea,select"))){
   e.preventDefault();focusSearch();
 }
});

const dialog=$("#messageModal"), form=$("#feedback"), feedbackStatus=$("#formStatus");
const sendMessage=$("#sendMessage");
function feedbackSource(){
 const title=document.title.replace(/\s*·\s*(AnalogIC|Skill 库)$/,'').trim();
 const parts=['AnalogIC'];
 if(view==='reader'){
  parts.push('Skill 库');
  const parent=$('main a.slug');
  if(parent && parent.pathname!==location.pathname)parts.push(parent.textContent.trim());
 }
 parts.push(view==='index'?'首页':title);
 const category=$('#category')?.value;
 if(category && category!=='全部')parts.push(category);
 if(view==='files')parts.push(...$$('#crumbs button').slice(1).map(b=>b.textContent.trim()));
 return parts.filter(Boolean).join(' / ');
}
function showFeedback(text){
 feedbackStatus.textContent=text;
 feedbackStatus.scrollIntoView({block:"nearest"});
}
function openFeedback(){
 if(!dialog.open)dialog.showModal();
 form.elements.message.focus();
}
for(const button of $$('[data-message]'))button.onclick=()=>{
 openFeedback();
};
if(location.hash==='#feedback')openFeedback();
addEventListener('hashchange',()=>{if(location.hash==='#feedback')openFeedback()});
$("#closeMessage").onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
 const r=dialog.getBoundingClientRect();
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
});
form.oninput=()=>{
 form.elements.message.setCustomValidity('');
 feedbackStatus.textContent='';
};
form.onsubmit=async e=>{
 e.preventDefault();
 if(sendMessage.disabled)return;
 const field=form.elements.message;
 if(field.value.replace(/\s/g,'').length<5){
  field.setCustomValidity('请写至少 5 个非空白字符。');
  field.reportValidity();
  return;
 }
 const source=feedbackSource();
 const payload={"留言来源":source};
 for(const [key,value] of new FormData(form)){
  if(value.trim() || key==='_honey')payload[key]=value.trim();
 }
 payload._subject='[留言] '+source;
 const controls=[...form.querySelectorAll('input,select,textarea,button')];
 for(const el of controls)el.disabled=true;
 sendMessage.textContent='发送中…';
 showFeedback('正在发送留言…');
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),20000);
 try{
  const response=await fetch(form.action,{
   method:'POST',referrerPolicy:'strict-origin',
   headers:{'Content-Type':'application/json',Accept:'application/json'},
   body:JSON.stringify(payload),
   signal:controller.signal,
   redirect:'error'
  });
  if(!response.ok || String((await response.json()).success)!=='true'){
   showFeedback('发送失败，留言已保留，请稍后重试。');
   return;
  }
  form.reset();
  showFeedback('留言已发送，感谢你的反馈！');
 }catch{
  showFeedback(location.protocol==='file:'
   ? '未能确认发送结果。可复制留言，在网站或本地预览服务中重试。'
   : '未能确认发送结果，留言已保留。请检查网络后重试。');
 }finally{
  clearTimeout(timer);
  for(const el of controls)el.disabled=false;
  sendMessage.textContent='发送留言';
 }
};
sendMessage.disabled=false;
$('#copyMessage').onclick=async()=>{
 const {topic,nickname,contact,message}=form.elements;
 if(!message.value.trim()){message.focus();feedbackStatus.textContent='请先写下留言内容。';return}
 const text=[
  '留言来源：'+feedbackSource(),
  topic.value,
  nickname.value.trim() && '称呼：'+nickname.value.trim(),
  contact?.value.trim() && '联系方式：'+contact.value.trim(),
  message.value.trim()
 ].filter(Boolean).join('\n');
 try{await navigator.clipboard.writeText(text);feedbackStatus.textContent='留言已复制，尚未发送。'}
 catch{message.select();feedbackStatus.textContent='已选中正文，请手动复制。'}
};

function action(text,where,cls=""){
 const url=localPath(where.split("#")[0])+(where.includes("#")?"#"+encodeURIComponent(where.split("#")[1]):"");
 return '<a class="'+cls+'" '+(cls==='download'?'download':'target="_blank" rel="noopener"')+' href="'+url+'">'+text+'</a>';
}
function projectCard([id,title,tag,cat,folder,to,blurb,links]){
 return '<article class="card"><div class="cardhead">'+badge(id)+'<div><h3>'+action(title,to)+'</h3><small>'+tag+'</small></div>'+
   glyph("external")+'</div><p>'+blurb+'</p><div class="links">'+links.map(a=>action(...a)).join('')+
   '<a class="open-folder" href="files.html?dir='+encodeURIComponent(folder)+'">'+glyph('folder')+'文件</a></div></article>';
}
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function skillCard({id,title,description,category}){
 const zip=id==='analogic-skill-index'?'analogic-skills':id;
 const icon={'电路与 PCB':'chip','软件工程':'code','文档与交付':'report','沟通与学习':'book','技能导航':'grid'}[category]||'file';
 return '<article class="skill-row"><div class="skill-mark">'+glyph(icon)+'</div><div><h2><a href="skills/'+id+'.html">'+escapeText(title)+'</a></h2>'+
    '<small>'+id+'</small><p>'+escapeText(description)+'</p></div><div class="skill-actions"><a href="skills/'+id+'.html">在线查看 '+glyph('chevron')+'</a>'+
    '<a download href="skills/'+zip+'.zip">'+glyph('download')+(zip===id?'下载 ZIP':'下载合集')+'</a></div></article>';
}
function directory(isSkill){
 const data=isSkill?window.SKILLS:cards;
 const group=item=>isSkill?item.category:item[3];
 const groups=['全部',...new Set(data.map(group))];
 const list=isSkill?$('#skills'):$('#cards'),search=$('#filter'),select=$('#category');
 const params=new URLSearchParams(location.search);
 let chosen=groups.includes(params.get('category'))?params.get('category'):'全部';
 let page=Number(params.get('page'))||1;
 search.value=params.get('q')||'';
 const pageSize=isSkill?6:4;
 const tabs=groups.map(name=>{
   const count=name==='全部'?data.length:data.filter(it=>group(it)===name).length;
   const btn=document.createElement('button');
   btn.textContent=name;
   const n=document.createElement('span');n.textContent=count;btn.append(n);
   btn.onclick=()=>choose(name);
   $('#filters').append(btn);
   select.add(new Option(name+' · '+count,name));
   return btn;
 });
 function choose(name){chosen=name;page=1;show()}
 select.onchange=()=>choose(select.value);
 search.oninput=()=>{page=1;show()};
 function show(){
   select.value=chosen;
   tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(chosen===groups[i])));
   const words=search.value.toLowerCase().trim().split(/\s+/);
   const items=data.filter(it=>(chosen==='全部'||chosen===group(it))&&words.every(w=>JSON.stringify(Object.values(it)).toLowerCase().includes(w)));
   const pages=Math.max(1,Math.ceil(items.length/pageSize));
   page=Math.min(pages,Math.max(1,Math.trunc(page)));
   $('#status').textContent=chosen+' · '+items.length+(isSkill?' 个 Skill':' 个工程');
   list.innerHTML=items.slice((page-1)*pageSize,page*pageSize).map(isSkill?skillCard:projectCard).join('');
   if(!items.length){
     const reset=document.createElement('button');reset.className='reset-results';reset.textContent='没有匹配项，清除搜索和筛选';
     reset.onclick=()=>{search.value='';choose('全部')};list.append(reset);
   }
   const pager=$('#pager');pager.replaceChildren();
   if(pages>1){
     const add=(label,target,disabled)=>{
       const b=document.createElement('button');b.textContent=label;b.disabled=disabled;
       if(label===String(page))b.setAttribute('aria-current','page');
       b.onclick=()=>{page=target;show();document.querySelector('.directory').scrollIntoView()};pager.append(b);
     };
     add('上一页',page-1,page===1);
     for(let i=1;i<=pages;i++)add(String(i),i,false);
     add('下一页',page+1,page===pages);
   }
   if(location.protocol!=='file:'){
     const url=new URL(location.href);
     for(const [name,value] of Object.entries({category:chosen==='全部'?'':chosen,q:search.value,page:page>1?page:''})){
       if(value)url.searchParams.set(name,value);else url.searchParams.delete(name);
     }
     history.replaceState(null,'',url);
   }
 }
 show();
}
if(view==='index'){
 $('#project-count').textContent='('+cards.length+')';
 $('#cards').innerHTML=['eda','scope','books'].map(id=>projectCard(cards.find(c=>c[0]===id))).join('');
}
if(view==='projects'||view==='skills')directory(view==='skills');
if(view==='related')$("#related-items").innerHTML=others.map(([ic,title,desc,url])=>'<a href="'+webBase+url+'" target="_blank" rel="noreferrer">'+glyph(ic)+'<div>'+title+'<small>'+desc+'</small></div>'+glyph("external")+'</a>').join("");
