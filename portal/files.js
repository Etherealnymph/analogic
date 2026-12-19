"use strict";
(async()=>{
 const prefix=document.documentElement.dataset.root||'';
 const classroom='doc/circuits-and-systems-classroom/';
 // When the original workspace is opened from disk the private catalog stays local.
 if(location.protocol==='file:'){
   await new Promise(resolve=>{
     const el=document.createElement('script');
     el.src='portal/catalog.js';el.onload=el.onerror=resolve;document.head.append(el);
   });
 }
 // GitHub Pages project sites use the first path component as repository.
 async function publishedTree(snapshot){
   const owner=location.hostname.match(/^([\w-]+)\.github\.io$/i)?.[1];
   if(!owner)return snapshot;
   const repo=location.pathname.split('/')[1]||location.hostname;
   if(!/^[\w.-]+$/.test(repo))return snapshot;
   const response=await fetch('https://api.github.com/repos/'+owner+'/'+repo+'/git/trees/HEAD?recursive=1',{signal:AbortSignal.timeout(4000),cache:'no-cache'});
   if(!response.ok)return snapshot;
   const {tree,truncated}=await response.json();
   if(truncated||!tree.some(e=>e.path==='portal/public-catalog.js'))return snapshot;
   const paths=[],labels=new Map();
   snapshot.dirs.forEach(([parent,name])=>paths.push(parent<0?'':paths[parent]+name+'/'));
   for(const [dir,name,,label] of snapshot.files)if(label!=null)labels.set(paths[dir]+name,label);
   const dirs=[[-1,'AnalogIC']],files=[],ids=new Map([['',0]]);
   for(const {type,path,size,mode} of tree){
     if(type!=='blob'||mode==='120000'||/(^|\/)\./.test(path))continue;
     const parts=path.split('/'),name=parts.pop();
     let parent=0,key='';
     for(const part of parts){
       key+=part+'/';
       if(!ids.has(key))ids.set(key,dirs.push([parent,part])-1);
       parent=ids.get(key);
     }
     files.push([parent,name,size,labels.get(path)]);
   }
   return {...snapshot,dirs,files,stamp:'GitHub · '+new Date().toLocaleString(),live:true};
 }
 let db=window.AIC_INDEX;
 if(!db)return;
 const local=location.protocol==='file:'&&db.dirs.some(r=>r[0]===0&&r[1]==='docs');
 if(!local){
   try{db=await publishedTree(db)}catch{/* Offline, rate-limited or unavailable. */}
 }
 // Drop private subtrees even when a cached catalog or GitHub tree predates the exclusions.
 const privateEntry=/^(?:202612(?:15-hcxh11|16-(?:ahc[56]|serdes(?:-x)?)|18-ahc7)(?:\.zip(?:\.sha256)?)?|sha256sums\.txt)$/i;
 const simulation=db.dirs.findIndex(([parent,name])=>parent===0&&name.toLowerCase()==='pre-simulation');
 {
   const excluded=new Set();
   db.dirs.forEach(([parent,name],id)=>{
     if(excluded.has(parent)||/^(?:\.?private|\.cache)$/i.test(name)||(parent===simulation&&privateEntry.test(name)))excluded.add(id);
   });
   db.files=db.files.filter(([parent,name])=>!excluded.has(parent)&&!(parent===simulation&&privateEntry.test(name)));
   if(excluded.size){
     const ids=new Map([[-1,-1]]),kept=[];
     db.dirs.forEach(([parent,name],id)=>{
       if(!excluded.has(id))ids.set(id,kept.push([ids.get(parent),name])-1);
     });
     db.dirs=kept;
     db.files.forEach(row=>row[0]=ids.get(row[0]));
   }
 }
 window.filePrefix=local?'':prefix;
 const {info,meta}=db;
 for(const [key,id] of Object.entries({circuits:'circuit-count',netlists:'net-count',sims:'sim-count'})){
   if(info[key]!=null&&$('#'+id))$('#'+id).textContent=pretty(info[key]);
 }
 const descriptions={
  'doc':'电路与系统课堂和设计资料',
  'doc/circuits-and-systems-classroom':'电路与系统课堂 · 模拟电路讲义与互动实验',
  'doc/circuits-and-systems-classroom/index.html':'电路与系统课堂 · ADC、PLL、SerDes、放大器、噪声与采样',
  'cadence-bridge/v1':'Cadence Bridge 初版 · 工具、波形与验证报告',
  'cadence-bridge/v2':'Cadence Bridge V2 · 控制台回放、交互波形与 PVT 结果',
  'cadence-bridge/v3-notes':'V3 开发笔记 · 常用操作与复现脚本',
  'circuit-reference':'Analog Canvas · 拓扑分类、器件信息与原站链接',
  'docs':'公共工艺模型库',
  'pre-simulation':'六类电路的前仿真报告、Cadence 原图和单元索引',
  'PaperDB/audit':'分卷与本机数据库对照 · 待核查记录、年份、正文及索引清单',
  'PaperDB':'JSSC 与 ISSCC 论文检索',
  'index.html':'AnalogIC 工程首页',
  'portal/releases':'整站发布包',
  'portal':'首页图标、脚本、样式与文件索引',
  'reading':'模拟 CMOS 论文分类及阅读索引',
  'circuitjs':'经典电路实验及浏览器仿真入口',
  'ciciec':'第十一届集创赛 · 赛题、附件、选题推荐及企业调研',
  'ic-careers':'中国大陆 IC 设计就业行情 · 岗位、薪酬与历期报告',
  'razavi-bench':'Razavi-Bench · AI 模拟电路推理跑分榜',
  'razavi-bench/index.html':'Razavi-Bench 实时跑分榜 · 模型排名、分卷得分、Token 与费用',
  'ic-careers/index.html':'IC 设计就业行情 · 校招与社招薪资、模拟电路、PMIC、ADC、PLL、SerDes、射频、存储与传感器',
  'opencircuit-eda':'OpenCircuit EDA · 在线仿真与 Windows 版下载',
  'opencircuit-eda/download.html':'下载 Windows x64 便携版',
  'opencircuit-eda/examples.html':'CircuitJS 经典电路和 ngspice 测试台',
  'portal/catalog.js':'文件快照与分类标签',
  'portal/export.py':'生成公开网页和发布清单',
  'portal/templates':'静态网页源模板 · 使用根目录首页浏览',
  'portal/pages-manifest.json':'静态站文件校验清单，用于保护本地修改',
  'portal/build.py':'按本地目录生成文件索引'
 };
 const types={doc:'pdf txt md markdown doc docx ppt pptx epub rst hwp rtf',circuit:'scs sp cir spf spi spice cdslib oa va vams cdl net lib veriloga sch gds dspf s2p mdl',image:'png svg jpg jpeg gif bmp ico webp avif tiff',table:'csv tsv db sqlite sqlite3 parquet xls xlsx psf psfascii tran ac dc raw out json jsonl mat npy',code:'py ps1 sh bat cmd exe js mjs css ts tsx jsx c cpp cc h ipynb il ils ocn skill v sv m tcl lua pl rs java xml sql yaml yml toml',html:'html htm',zip:'zip 7z rar gz tar tgz xz bz2'};
 const exts=Object.fromEntries(Object.entries(types).flatMap(([k,v])=>v.split(' ').map(t=>[t,k])));
 const icons={dir:'folder',doc:'book',circuit:'chip',table:'table',image:'image',code:'code',html:'globe',zip:'zip'};
 const desc={scs:'Spectre 网表',ocn:'OCEAN 脚本',il:'SKILL 脚本',va:'Verilog-A 模型',psfascii:'Cadence 仿真数据',tran:'瞬态波形',ac:'交流分析',dc:'直流分析',md:'Markdown 文档',docx:'Word 文档',py:'Python 脚本',csv:'CSV 数据表',pdf:'PDF 文档',html:'网页',svg:'SVG 矢量图'};
 const states={ready:'有网表',review:'网表待检查','revision-mismatch':'版本待核对',unavailable:'无网表',unsynced:'待同步'};
 const node=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
 const dirs=[],byPath=new Map();
 const query=$('#query'),scope=$('#scope'),kind=$('#kind'),list=$('#list'),pages=$('#pages'),crumbs=$('#crumbs');
 const join=(d,n)=>d?d+'/'+n:n;
 const norm=t=>t.normalize('NFKC').toLowerCase().replaceAll('\\','/');
 for(const [parent,name] of db.dirs){
   const id=dirs.length,path=parent<0?'':join(dirs[parent].path,name);
   dirs.push({kind:'dir',name,parent,path,id,root:parent<1?id:dirs[parent].root,count:0,size:0,search:norm(path+' '+(descriptions[path]||''))});
   byPath.set(path,id);
   if(parent===0)scope.add(new Option(name,String(id)));
 }
 const files=db.files.map(([parent,name,size,label])=>{
   const dir=dirs[parent],path=join(dir.path,name),ext=name.includes('.')?name.split('.').pop().toLowerCase():'';
   const m=meta[label]||[],type=exts[ext]||'other';
   dir.count++;dir.size+=size;
   const detail=descriptions[path]||[m[1],states[m[2]]||m[2],desc[ext]||(ext?ext.toUpperCase()+' 文件':'文件')].filter(Boolean).join(' · ');
   return {name,path,size,parent,ext,kind:type,detail,title:m[0],search:norm([path,detail,...m].join(' '))};
 });
 for(let i=dirs.length-1;i>0;i--){
   const d=dirs[i],p=dirs[d.parent];p.size+=d.size;p.count+=d.count;
 }
 const size=n=>{let u=0;while(n>=1024&&u<4){n/=1024;u++}return (+n.toFixed(u?1:0))+' '+['B','KB','MB','GB','TB'][u]};
 $('#totals').textContent=pretty(files.length)+' 个文件 · '+size(dirs[0].size)+' · '+(db.live?'GitHub 最新':(local?'本地 ':'快照 ')+db.stamp);
 $('#totals').title='索引生成时间 '+db.stamp;
 const sorted=[...dirs.slice(1),...files];
 let dir=0,page=1,items=[],recursive=false,delay;
 const limit=12;
 function folderButton(id,label,cls){
   const b=node('button',cls,label);b.onclick=()=>go(id);return b
 }
 function drawRow(item){
   const isDir=item.kind==='dir',row=node('div','row'),ic=node('div','docicon '+item.kind);
   ic.innerHTML=glyph(icons[item.kind]||'file');
   const box=node('div','info');
   const copyOnly=/^(?:exe|bat|cmd|msi|lnk|ps1|vbs|reg|scr)$/.test(item.ext);
   let label;
   if(isDir)label=folderButton(item.id,item.name,'main-name');
   else{
     label=node(copyOnly?'button':'a','main-name',item.title||item.name);
     if(copyOnly)label.onclick=()=>copyName(item.path,label);
     else{
       const inClass=item.ext==='md'&&item.path.startsWith(classroom);
       label.href=window.filePrefix+(inClass?classroom+'index.html#read/'+localPath(item.path.slice(classroom.length)):localPath(item.path));
       label.target='_blank';label.rel='noopener'
     }
   }
   label.title=item.path;box.append(label);
   const sub=isDir?descriptions[item.path]||'文件夹 · '+size(item.size):
     [item.title&&item.title!==item.name?item.name:null,item.detail,copyOnly?'点击复制路径，在本机打开':null].filter(Boolean).join(' · ');
   box.append(node('small','',sub));
   if(recursive)box.append(folderButton(item.parent,dirs[item.parent].path||'AnalogIC','file-path'));
   if(!isDir&&!copyOnly){
     const download=node('a','file-path','下载');
     download.href=window.filePrefix+localPath(item.path);
     download.download=item.name;
     download.setAttribute('aria-label','下载 '+item.name);
     box.append(download);
   }
   const btn=node('button','icon-btn');btn.innerHTML=glyph(isDir?'chevron':'copy');
   btn.title=isDir?'进入目录':'复制链接';btn.setAttribute('aria-label',btn.title+' '+item.name);
   btn.onclick=()=>isDir?go(item.id):copyName(item.path,btn);
   row.append(ic,box,node('span','size',isDir?pretty(item.count)+' 项':size(item.size)),btn);
   return row;
 }
 function render(){
   const start=(page-1)*limit,max=Math.ceil(items.length/limit);
   list.replaceChildren(...items.slice(start,start+limit).map(drawRow));
   if(!items.length)list.append(node('div','waiting',recursive?'没有匹配项。请更换关键词或扩大搜索范围。':'这个目录暂无文件。'));
   $('#count').textContent=pretty(items.length)+(recursive?' 个匹配项':' 项');
   pages.replaceChildren();
   if(max<=1)return;
   const turn=n=>{page=Math.min(max,Math.max(1,Math.trunc(n)||1));render();$('#files').scrollIntoView()};
   const prev=node('button','','上一页'),next=node('button','','下一页'),input=node('input');
   prev.disabled=page===1;next.disabled=page===max;prev.onclick=()=>turn(page-1);next.onclick=()=>turn(page+1);
   input.type='number';input.min=1;input.max=max;input.value=page;input.setAttribute('aria-label','输入页码，回车跳转');
   input.onkeydown=e=>{if(e.key==='Enter')turn(input.valueAsNumber)};
   pages.append(prev,input,' / '+pretty(max),next);
 }
 function filter(){
   clearTimeout(delay);
   const terms=norm(query.value.trim()).replace(/^(?:[a-z]:\/.*?\/)?analogic\//,'').split(/\s+/).filter(Boolean),prefix=dirs[dir].path+'/';
   recursive=!!(terms.length||kind.value);
   items=sorted.filter(r=>recursive?(!dir||r.path.startsWith(prefix))&&(!kind.value||r.kind===kind.value)&&terms.every(t=>r.search.includes(t)):r.parent===dir);
   page=1;render();
 }
 function go(id,keep=false,scroll=true){
   dir=id;scope.value=String(dirs[dir].root);
   if(!keep){query.value='';kind.value=''}
   const chain=[];
   for(let i=dir;i>=0;i=dirs[i].parent)chain.unshift(i);
   crumbs.replaceChildren();
   for(const i of chain){
     if(i)crumbs.insertAdjacentHTML('beforeend',glyph('chevron'));
     const b=folderButton(i,dirs[i].name,'');if(i===id)b.setAttribute('aria-current','location');crumbs.append(b);
   }
   filter();if(scroll)$('#files').scrollIntoView()
 }
 query.oninput=()=>{clearTimeout(delay);delay=setTimeout(filter,110)};
 kind.onchange=filter;scope.onchange=()=>go(+scope.value,true,false);
 window.explore=path=>{const target=path; if(byPath.has(target))go(byPath.get(target));else note('未找到此目录')};
 const params=new URLSearchParams(location.search);
 go(byPath.get(params.get('dir'))??0,false,false);
 if(params.has('search'))query.focus();
})();
