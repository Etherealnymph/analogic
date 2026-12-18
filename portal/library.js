"use strict";
(()=>{
 const $=id=>document.getElementById(id);
 const {mode,icon,placeholder,filters,rows,caption}=window.LIBRARY;
 const pretty=n=>n.toLocaleString('en-US'),str=x=>String(x??''),norm=x=>str(x).normalize('NFKC').toLowerCase();
 const count=15,form=$('filter'),q=$('q'),facets=$('facets'),matches=$('matches'),pages=$('pages');
 $('icon').innerHTML=badge(icon);$('edition').textContent=caption;q.placeholder=placeholder;
 $('theme').onclick=()=>{
   const d=document.documentElement.dataset;d.theme=d.theme==="dark"?"light":"dark";
   try{localStorage.setItem('analogic:theme',d.theme)}catch{}
 };
 function el(tag,text='',css=''){const c=document.createElement(tag);c.className=css;c.textContent=text;return c}
 function link(label,url,download){
   const a=el('a',label);a.href=url;
   if(download)a.download=download;
   else if(url.startsWith('https:')){a.target='_blank';a.rel='noreferrer'}
   return a
 }
 function option(label,value){return new Option(label,str(value))}
 let fragment='';try{fragment=decodeURIComponent(location.hash.slice(1))}catch{}
 const params=new URLSearchParams(location.search);
 q.value=params.get('q')||'';
 for(const [name,label] of filters){
   const select=el('select');select.name=name;select.setAttribute('aria-label',label);
   const values=[...new Set(rows.map(r=>r[name]).filter(Boolean))].sort((a,b)=>name==='year'?b-a:str(a).localeCompare(str(b),'zh-CN',{numeric:true}));
   select.add(option(label,''));
   for(const value of values)select.add(option(value,value));
   if(values.includes(fragment))select.value=fragment;
   if(params.has(name)&&values.map(str).includes(params.get(name)))select.value=params.get(name);
   if(name==='state'&&fragment==='ready')select.value='有网表';
   facets.append(select);
 }
 if(mode==='reference'){
   form.classList.add('reference-filters');
   const only=el('label','','verified-filter'),check=el('input');
   check.type='checkbox';check.name='verified';check.value='1';
   check.checked=params.get('verified')==='1'||fragment==='verified';
   only.append(check,'只看 Verified（'+pretty(rows.filter(r=>r.verified).length)+'）');
   facets.append(only);
   const sel=el('select');sel.name='by';sel.setAttribute('aria-label','计数范围');
   for(const [label,value] of [['晶体管数','mos'],['无源元件数','passive'],['两者合计','sum']])sel.add(option(label,value));
   facets.append(sel);
   for(const [name,label] of [['lo','最少数量'],['hi','最多数量']]){
     const input=el('input'); input.type='number';input.name=name;input.min='0';input.step='1';
     input.placeholder=label;input.setAttribute('aria-label',label);facets.append(input)
   }
   const order=el('select');order.name='order';order.setAttribute('aria-label','排序');
   order.add(option('原站置顶优先','pinned'));order.add(option('最新发布','newest'));
   order.add(option('网表优先','state'));facets.append(order);
 }
 function showReference(r){
   const dlg=el('dialog','','reference-view'),head=el('div','','reference-head');
   const title=el('h2',r.title),close=el('button','关闭 ×');
   title.id='reference-title';dlg.setAttribute('aria-labelledby',title.id);
   close.type='button';close.onclick=()=>dlg.close();
   head.append(title,close);
   const content=el('div','','reference-content'),info=el('div','','reference-info');
   const image=el('div','','reference-image');
   if(r.drawing)image.append(window.diagramButton(r),el('small','点击原理图放大'));
   else image.append(el('p','暂无本地原理图'));
   const meta=el('div','','reference-meta');
   meta.append(el('p',[r.category,r.mos+' 个晶体管',r.passive+' 个无源元件',r.state].join(' · ')),
     el('p','端口　'+(r.pins||'未标注')),el('p',[r.source,r.license].filter(Boolean).join(' · ')));
   if(r.tags)meta.prepend(el('p',r.tags));
   info.append(window.circuitNotes.notes(r),link('打开原站条目 ↗',r.url),meta);
   content.append(image,info);dlg.append(head,content);
   dlg.onclose=()=>dlg.remove();
   dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
   document.body.append(dlg);dlg.showModal();
 }
 function paper(r,body,bar){
   if(r.authors)body.append(el('p',r.authors,'note'));
   if(mode==='reading'){
     const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
     bar.append(link('HTML 导读','guides/'+r.id+'.html'),link(local||r.online?'查看 PDF':'打开本机 PDF','pdf.html?id='+r.id));
     if(local)bar.append(link('下载 PDF',r.pdf,r.pdf.split('/').pop()));
   }
   if(r.reason){
     body.append(el('p',r.reason));
     const d=el('details');d.append(el('summary','先修知识与关键词'),el('p',r.pre),el('p',r.tags,'note'));body.append(d)
   }
   if(r.doi){
     body.append(el('small','DOI  '+r.doi));
     bar.append(link('出版页 ↗','https://doi.org/'+r.doi.split('/').map(encodeURIComponent).join('/')));
   }else bar.append(link('查找论文 ↗','https://scholar.google.com/scholar?q='+encodeURIComponent(r.title+' '+(r.year||''))));
   const btn=el('button','复制引用');
   btn.onclick=async()=>{
     const text=[r.authors,r.title,r.venue,r.year,r.doi&&'https://doi.org/'+r.doi].filter(Boolean).join('. ');
     try{await navigator.clipboard.writeText(text);btn.textContent='已复制';setTimeout(()=>btn.textContent='复制引用',1500)}
     catch{prompt('请复制引用',text)}
   };bar.append(btn)
 }
 function card(r){
   const box=el('article','','entry'),body=el('div','','body'),bar=el('div','','links'),tags=el('div','','tags');
   const labels={
     paper:[r.venue,r.year,r.type,r.pages?r.pages+' 页':'',r.coverage==='有正文'?'':r.coverage],
     reading:[r.category,r.year,r.venue,r.level,r.id],
     reference:[r.category,r.source,r.state],
     lab:[r.category,r.source]
   }[mode];
   for(const t of labels)if(t)tags.append(el('span',t));
   body.append(tags,el('h2',r.title));
   if(mode==='reference'){
     const open=()=>showReference(r);
     const detail=el('button','查看详情'),title=el('button',r.title);
     title.onclick=detail.onclick=open;
     body.querySelector('h2').replaceChildren(title);
     box.classList.add('reference-card');
     box.onclick=e=>{
       if(!e.target.closest('button,a')&&!window.getSelection()?.toString())open()
     };
     if(r.verified&&!r.drawing)tags.prepend(window.circuitNotes.badge());
     body.append(el('p',[r.author,r.mos+' 个晶体管',r.passive+' 个无源元件'].filter(Boolean).join(' · '),'note'),
        el('p',r.description_zh||r.description.trim()||'原站未提供说明 · '+r.structure,'snippet'));
     bar.append(detail,link('原站条目 ↗',r.url));
     if(r.drawing)box.append(window.diagramButton(r,open))
   }else if(mode==='lab'){
     body.append(el('p',r.note,'note'));
     bar.append(link('开始实验 →','simulator.html?id='+encodeURIComponent(r.id)),link('下载电路','examples/'+r.id+'.txt',r.title+'.txt'))
   }else paper(r,body,bar);
   box.append(body,bar);return box
 }
 let results=[],page=1,timer;
 const index=rows.map(({drawing,url,verified,metrics,...r})=>norm(Object.values(r).join(' ')+
   (verified?' Verified 原站已验证':'')+' '+(metrics?.metrics||[]).join(' ')));
 function render(){
   const start=(page-1)*count,last=Math.max(1,Math.ceil(results.length/count));
   $('result').textContent=pretty(results.length)+' / '+pretty(rows.length)+' 条';
   if(mode==="reference")window.resetDrawings();
   matches.replaceChildren(...results.slice(start,start+count).map(card));
   if(!results.length)matches.append(el('p','没有匹配的记录，请调整条件或重置筛选。','waiting'));
   pages.replaceChildren();
   if(last===1)return;
   const prev=el('button','上一页'),next=el('button','下一页'),n=el('input');
   prev.disabled=page===1;next.disabled=page===last;
   function go(i){page=Math.max(1,Math.min(last,Math.trunc(i)||1));render();form.scrollIntoView()}
   prev.onclick=()=>go(page-1);next.onclick=()=>go(page+1);
   n.type='number';n.value=page;n.min=1;n.max=last;n.setAttribute('aria-label','跳转到页码，按回车确认');
   n.onkeydown=e=>{if(e.key==='Enter')go(n.valueAsNumber)};
   pages.append(prev,n,' / '+pretty(last),next)
 }
 function refresh(){
   const f=Object.fromEntries(new FormData(form)),terms=norm(q.value.trim()).split(/\s+/).filter(Boolean);
   results=rows.filter((r,i)=>{
     if(filters.some(([k])=>f[k]&&str(r[k])!==f[k]))return false;
     if(mode==='reference'){
       if(f.verified&&!r.verified)return false;
       const n=f.by==='sum'?r.mos+r.passive:r[f.by];
       if((f.lo!==''&&n<+f.lo)||(f.hi!==''&&n>+f.hi))return false;
     }
     return terms.every(term=>index[i].includes(term))
   });
   if(mode==='reference'){
     if(f.order==='newest')results.sort((a,b)=>b.created_at.localeCompare(a.created_at));
     if(f.order==='pinned')results.sort((a,b)=>str(b.pinned).localeCompare(str(a.pinned)));
   }
   page=1;render()
 }
 form.onsubmit=e=>{e.preventDefault();refresh()};
 form.onreset=()=>setTimeout(refresh,0);
 form.oninput=()=>{clearTimeout(timer);timer=setTimeout(refresh,90)};
 refresh();
 if(mode==='reference'&&params.has('entry')){
   const requested=rows.find(r=>r.id===params.get('entry'));
   if(requested)showReference(requested);
 }
})();
