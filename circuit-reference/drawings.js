/* Static, lazily loaded batches of original SVG files. Never insert SVG markup into the page. */
(()=>{
 const pending=new Map(),cache=new Map(),urls=new Map(),items=new WeakMap();
 window.loadDrawings=(name,base64)=>{
   const decode=pending.get(name);
   if(decode)decode(base64);
 };
 function drawings(name){
   if(cache.has(name))return cache.get(name);
   const p=new Promise((resolve,reject)=>{
     const s=document.createElement('script');
     pending.set(name,data=>{pending.delete(name);resolve(data)});
     s.src='drawings/'+encodeURIComponent(name);
     s.onload=()=>{s.remove();if(pending.delete(name))reject(new Error('绘图文件内容不完整'))};
     s.onerror=()=>{pending.delete(name);s.remove();reject(new Error('绘图文件未加载'))};
     document.head.append(s);
   }).then(async base64=>{
     const bytes=Uint8Array.from(atob(base64),s=>s.charCodeAt(0));
     const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
     return new Response(stream).json();
   }).catch(error=>{cache.delete(name);throw error});
   cache.set(name,p);
   p.then(()=>{while(cache.size>4)cache.delete(cache.keys().next().value)},()=>{});
   return p;
 }
 const dlg=document.createElement('dialog');
 dlg.className='drawing-view';
 dlg.innerHTML='<div><strong id="drawingTitle"></strong><button type="button" id="scale">放大</button><button type="button" id="dismiss">关闭 ×</button></div><section><img alt=""></section>';
 dlg.setAttribute('aria-labelledby','drawingTitle');
 document.body.append(dlg);
 const frame=dlg.querySelector('section'),big=dlg.querySelector('img'),scale=dlg.querySelector('#scale');
 function zoom(){
   const active=frame.classList.toggle('zoom');
   scale.textContent=active?'适应窗口':'放大';
   frame.scrollTo((frame.scrollWidth-frame.clientWidth)/2,(frame.scrollHeight-frame.clientHeight)/2);
 }
 scale.onclick=big.onclick=zoom;
 dlg.querySelector('#dismiss').onclick=()=>dlg.close();
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 dlg.onclose=()=>big.removeAttribute('src');
 async function render(b){
   const entry=items.get(b);
   try{
     const [file,id]=entry.drawing, list=await drawings(file);
     if(!b.isConnected||!list[id])return;
     if(!urls.has(entry.id))urls.set(entry.id,URL.createObjectURL(new Blob([list[id]],{type:'image/svg+xml'})));
     const url=urls.get(entry.id);
     const img=new Image();img.src=url;img.alt=entry.title+' 原理图';img.className='preview';
     b.replaceChildren(img);b.disabled=false;
     if(!b.onclick)b.onclick=()=>{
       dlg.querySelector('strong').textContent=entry.title;
       frame.classList.remove('zoom');scale.textContent='放大';
       big.src=url;big.alt=img.alt;dlg.showModal()
     }
   }catch{b.textContent='请打开原站查看电路图'}
 }
 const obs=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){obs.unobserve(e.target);render(e.target)}
 },{rootMargin:'300px'});
 window.diagramButton=(r,openDetail)=>{
   const b=document.createElement('button');b.type='button';b.disabled=!openDetail;
   b.className='preview-btn';b.textContent='正在载入原图…';b.title='放大原图';
   if(openDetail){
     b.onclick=openDetail;b.title='查看电路详情';
     if(r.verified)b.classList.add('verified-drawing');
   }
   b.setAttribute('aria-label',b.title+' · '+r.title);
   items.set(b,r);obs.observe(b);return b;
 };
 window.resetDrawings=()=>{
   obs.disconnect();
   for(const url of urls.values())URL.revokeObjectURL(url);
   urls.clear()
 };
})();
