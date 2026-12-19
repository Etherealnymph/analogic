/* Inline artwork. All geometry is generated locally; the component paths are reused by the cards. */
(()=>{
const ns='http://www.w3.org/2000/svg';
const small={
 message:'<path d="M21 11.5a9 9 0 0 1-13.1 8L3 21l1.4-4.7A9 9 0 1 1 21 11.5Z"/><path d="M8 12h.1m3.9 0h.1m3.9 0h.1" stroke-width="2.6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 moon:'<path d="M20.8 14.2A9 9 0 0 1 9.8 3a9.1 9.1 0 1 0 11 11.2Z"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 external:'<path d="M6 18 19 5M7 5h12v12"/>',
 down:'<path d="M12 4v16m-7-7 7 7 7-7"/>',left:'<path d="M20 12H4l7 7m-7-7 7-7"/>',
 report:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 17v-3m4 3v-6m4 6v-4"/>',
 pulse:'<path d="M1 12h5l3-8 5 16 3-8h6"/>',
 grid:'<rect x="3" y="3" width="7.3" height="7.3" rx="2"/><rect x="13.7" y="3" width="7.3" height="7.3" rx="2"/><rect x="3" y="13.7" width="7.3" height="7.3" rx="2"/><rect x="13.7" y="13.7" width="7.3" height="7.3" rx="2"/>',
 folder:'<path d="M3 18V6a2 2 0 0 1 2-2h5l2.5 3H20a2 2 0 0 1 2 2v8.5a2.5 2.5 0 0 1-2.5 2.5H5a2 2 0 0 1-2-2ZM3 10h19"/>',
 wave:'<path d="M2 6q2.5-3 6 0t7 0q3-3 7 0M2 12q2.5-3 6 0t7 0q3-3 7 0M2 18q2.5-3 6 0t7 0q3-3 7 0"/>',
 x:'<path d="m5 5 14 14M19 5 5 19"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
 refresh:'<path d="M20 4v6h-6M4 20v-6h6M4 9a8.3 8.3 0 0 1 15-2l1 3M4 14l1 3a8.3 8.3 0 0 0 15-2"/>',
 file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h7m-7 4h5"/>',
 chevron:'<path d="m9 5 7 7-7 7"/>',
 book:'<path d="M12 6Q8 3 2 4v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15"/>',
 chip:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3M9 9h6v6H9z"/>',
 code:'<path d="m7 6-5 6 5 6M17 6l5 6-5 6M14 4l-4 16"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2q-10 10 0 20 10-10 0-20"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="2"/><path d="m4 18 5-5 3 3 4-5 5 5"/>',
 zip:'<path d="M5 3h14v18H5zM11 3v2h2v2h-2v2h2v2h-2v2h2v2h-2v2"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 10v10"/>'
};
window.glyph=k=>'<svg aria-hidden="true" class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(small[k]||small.file)+'</svg>';
document.querySelectorAll('[data-i]').forEach(i=>i.outerHTML=glyph(i.dataset.i));
const icons={
 bench:['#184787','#518edc','#e1efff','<rect x="7" y="9" width="50" height="46" rx="8" fill="url(#bench-g)"/><path d="M15 45h34M19 38v-9m12 9V18m12 20V25" stroke-width="5" stroke="#153f7a"/><circle cx="45" cy="18" r="9" fill="#ffe2a3"/><path d="m41 18 3 3 5-6"/>'],
 classroom:['#125864','#58bba9','#daf5e8','<rect x="7" y="12" width="50" height="35" rx="5" fill="url(#classroom-g)"/><path d="M32 47v7M21 54h22M13 30h6l5-10 8 20 7-14 5 4h7" stroke-width="3"/><circle cx="39" cy="26" r="3" fill="#fbe39b"/>'],
 careers:['#164e72','#54b7c0','#ddf5f5',`<rect x="9" y="14" width="46" height="36" rx="6" fill="url(#careers-g)"/><path d="M17 42V23m0 19h30M22 34l8-8 7 5 10-11m-7 0h7v7" stroke-width="3"/><path d="M24 50v4m16-4v4M19 54h26"/><circle cx="44" cy="41" r="8" fill="#ffda91"/><path d="m50 47 6 6" stroke-width="4"/>`],
 eda:['#096c65','#45b9a5','#d5f7ed',`<rect x="12" y="12" width="40" height="40" rx="10" fill="url(#eda-g)"/><path d="M22 6v6m10-6v6m10-6v6M22 52v6m10-6v6m10-6v6M6 22h6M6 32h6M6 42h6m40-20h6m-6 10h6m-6 10h6"/><rect x="17" y="17" width="30" height="30" rx="6" fill="#063f46" stroke="none"/><path d="M20 32h6l4-9 5 18 4-9h5" stroke="#8bf4d9" stroke-width="2.8"/>`],
 contest:['#91441e','#ea9756','#fff0cb',`<path d="M19 17H9v5q0 11 14 12m22-17h10v5q0 11-14 12" stroke-width="3"/><path d="M18 12h28v10q0 13-11 17v8h9v6H20v-6h9v-8Q18 35 18 22Z" fill="url(#contest-g)"/><path d="m32 17 2.7 5.3 6 .8-4.3 4.1 1 5.8-5.4-2.7-5.4 2.7 1-5.8-4.3-4.1 6-.8Z" fill="#fff9db" stroke-width="1.6"/><path d="M18 54h28"/>`],
 scope:['#124988','#5995cf','#dbf0ff',`<path d="M11 12h40a6 6 0 0 1 6 6v28H7V16z" fill="url(#scope-g)"/><path d="M7 41h50v5H7z" fill="#b7d5ef"/><rect x="12" y="17" width="32" height="20" rx="3" fill="#123e6f"/><path d="M16 27h5l3-6 5 12 4-9 3 3h5" stroke="#8ff8f0"/><circle cx="51" cy="22" r="2.6" fill="#ffad51"/><path d="M49 30h4m-4 4h4M26 46l-2 6h16l-2-6M18 53h28"/>`],
 topology:['#12635f','#43b49f','#dcf8eb',`<rect x="10" y="10" width="44" height="44" rx="8" fill="url(#topology-g)"/><path d="M10 21h8l4 4h9m-21 9h10m-5 18 8-7v-6h7m24 4h-8l-6-6m0-27v8l6 6h8M30 10v6"/><path d="M26 22v20l17-10z" fill="#fffdee"/><path d="M30 29h4m-2-2v4m-2 5h4" stroke-width="1.5"/><g fill="#ffb444"><circle cx="17.5" cy="21" r="2.7"/><circle cx="45" cy="32" r="3.2"/><circle cx="23" cy="45" r="2.7"/></g>`],
 paper:['#89462b','#e89157','#ffedd5',`<path d="m9 19 31-9 9 35-31 9z" fill="#e8a26a"/><path d="M18 9h24l8 8v33H18z" fill="url(#paper-g)"/><path d="M41 9v10h9M24 18h10m-10 6h18m-18 5h13m-13 6h6m-6 6h5"/><circle cx="43" cy="40" r="10" fill="#f8feff" stroke="#224764" stroke-width="3"/><path d="m50 47 7 7" stroke="#224764" stroke-width="5"/><path d="M38 39q1-4 5-4" stroke="#4d98ba"/>`],
 bridge:['#433c81','#8984cf','#f0eaff',`<g fill="url(#bridge-g)"><rect x="6" y="17" width="17" height="32" rx="4"/><rect x="41" y="17" width="17" height="32" rx="4"/></g><path d="M6 39h17m18 0h17M11 22h7m28 0h7M11 27h4m31 0h4M14 17v-6h35v6"/><path d="M22 31h20v6H22z" fill="#ffd585"/><path d="m28 39 5-11m4 11 4-11"/><g fill="#dffcef"><circle cx="15" cy="44" r="2"/><circle cx="50" cy="44" r="2"/></g><path d="M14 50v4h36v-4"/>`],
 books:['#27516f','#61a1b2','#e2f4f5',`<path d="M6 16q14-2 26 5 10-7 26-5v34q-14-2-26 4-12-6-26-4z" fill="url(#books-g)"/><path d="M10 11q11-2 22 6 10-8 22-6v33q-12-1-22 6-10-7-22-6z" fill="#fffbeb"/><path d="M32 17v33M16 20l10 3m-10 4 10 3m-10 4 7 2M38 32l10-3m-10 10 10-3"/><path d="M40 13v13l4-4 4 2V10l-8 2z" fill="#ef704a"/>`],
 lab:['#86501a','#ecae42','#fff3c8',`<path d="M18 10h28M23 10v13L9 47q-3 7 5 7h36q8 0 5-7L41 23V10z" fill="#fffdf6"/><path d="M14 38q10-7 19-3t16 1l6 11q3 7-5 7H14q-8 0-5-7z" fill="url(#lab-g)"/><path d="m29 19 7-2-5 8h5l-8 10 3-8h-5z" fill="#ffb32a" stroke-width="1.6"/><circle cx="22" cy="43" r="2" fill="#fff"/><circle cx="40" cy="46" r="2.7" fill="#fff"/><path d="M48 12h8m-4-4v8M7 24h7m-3-3v6"/>`]
};
window.badge=k=>{
 const body=icons[k][3].replace(/fill="[^"]*"/g,'fill="none"').replace(/stroke="[^"]*"/g,'');
 return `<svg viewBox="0 0 64 64" aria-hidden="true" class="badge"><defs><linearGradient id="${k}-g" gradientUnits="userSpaceOnUse" x1="5" y1="5" x2="54" y2="45"><stop stop-color="#009AE4"/><stop offset=".5" stop-color="#6C78D2"/><stop offset="1" stop-color="#9F50A3"/></linearGradient></defs><g fill="none" stroke="url(#${k}-g)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
};
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),num=x=>+x.toFixed(1);
const path=(d,s,w=1,f='none',op=1)=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" opacity="${op}"/>`;
const rect=(x,y,w,h,f,s='none',sw=1,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const circle=(x,y,r,fill,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${s}" stroke-width="${w}"/>`;
const ink='#0d3156',cream='#faf0d8',gold='#ffc975';
let seed=127;const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
function hill(x,y,rise,seed,c){
 let p=`M${x} 370`;for(let j=0;j<=400;j+=2){let h=rise*Math.sin(j*.00785)**3*(.74+.12*Math.cos(j*.097+seed)+.08*Math.sin(j*.21+seed)+rng()*.06);p+='L'+(x+j)+' '+num(y-h)}
 return path(p+'V390Z','none',0,c)}
function tide(y,size,shift,base,edge,n){
 let curve=(i)=>{let p='';for(let x=0;x<=1000;x+=4){
 let t=x+shift+i*1.6;
 let a=size*Math.exp(-Math.pow((t-818)/114,2)),b=size*.44*Math.exp(-Math.pow((t-272)/100,2));
 let z=y+i*4.4-a*(1-.011*i)-b+11*Math.sin(t/64)+4*Math.cos(t/37)+.85*Math.sin(t/9+i/5);
 p+=(x?'L':'M')+x+' '+num(z)}return p};
 return path(curve(0)+'V432H0Z',edge,2,base)+many(n,i=>path(curve(i+1),edge,i%4===0?1.45:.73,'none',i%6===0?.9:.58))}
const plateau=(z,r,fill,side,edge)=>`<g transform="translate(0 ${z})">${path('M'+(-r*1.92)+' 0 0 '+num(r*1.04)+' '+num(r*1.92)+' 0v15L0 '+num(r*1.04+15)+' '+(-r*1.92)+' 15Z',ink,1.4,side)}${path('M0 '+num(r*1.04)+'v15L'+num(r*1.92)+' 15V0Z',ink,1,'#081f3c')}${path('M'+num(-r*1.92)+' 0 0 '+num(-r*1.04)+' '+num(r*1.92)+' 0 0 '+num(r*1.04)+'Z',edge,2,fill)}</g>`;
function legs(behind){
 return [1,-1].map(sign=>`<g transform="scale(${sign} 1)">`+many(15,i=>{
 const x=12+i*11.7, y=102-i*6.32;
 if(behind){
   // Only the in-plane slope reverses. Both rows bend down towards the PCB.
   const bendX=x+27, bendY=12-y;
   return `<g transform="translate(${num(bendX)} ${num(bendY)})">`+
     path('M0 13l16-9v5l-9 5-7 4Z',ink,1.4,'#b36b35')+
     path('M0 13l16-9-9-5-16 9Z',ink,1.4,gold)+
     path('M0 0v13l-9-5V-5Z',ink,1.4,'#b36b35')+
     path('M0 0l-9-5-27 15 9 5Z',ink,1.4,'url(#pin)')+
     path('M-3 0l-22 12',cream,1.4)+'</g>'
 }
 return path(`M${x} ${y}l23 12v13l14 8v6l-9 5-16-9v-13l-20-11z`,ink,1.4,'url(#pin)')+path(`M${x-4} ${y+2}l23 12v13l13 7`,cream,1.4)
 })+'</g>').join('')}
function die(){
 let g=rect(-76,-76,152,152,'#082b50',gold,1.7,4)+rect(-68,-68,136,136,'url(#silicon)','#87b4c3',2);
 for(let j=0;j<4;j++){
 g+=`<g transform="rotate(${90*j})">`+many(17,i=>rect(-65+7.8*i,-74,4.6,4.2,gold))+many(6,i=>path(`M${-59+i*10} -64v${7+i*2}l6 6v${18-i}l7 7`,'#7ae1d1',1.2))+
 rect(5,-61,54,31,j%2?'#3f849e':'#277689','#85c6cb')+many(8,i=>rect(9+6*i,-57,3.5,22,i%3?'#184267':'#ffba69'))+
 many(5,i=>path(`M${28+i*7} -24h-5v11h-6`,i%2?'#eebc6c':'#8cdddf',1.2))+'</g>'}
 g+=rect(-25,-25,50,50,'#0d3c5d',gold,1.7)+rect(-20,-20,40,40,'#135c79','#71bbc4')+path('M-16 0h6l4-10 7 21 5-16 4 5h7',cream,3.5);
 return g}
if(!document.getElementById("ocean"))return;
let svg=`<svg viewBox="0 0 950 400" width="950" height="400" xmlns="${ns}" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">
<defs>
<linearGradient id="pin" x2="0.7" y2="1"><stop stop-color="#b36b35"/><stop offset=".4" stop-color="#ffe6a3"/><stop offset=".55" stop-color="#a96332"/><stop offset=".85" stop-color="#fab551"/><stop offset="1" stop-color="#ffdda0"/></linearGradient>
<linearGradient id="case" x2=".83" y2=".55"><stop stop-color="#326a92"/><stop offset=".52" stop-color="#174170"/><stop offset="1" stop-color="#0f2a4b"/></linearGradient>
<linearGradient id="silicon" x2=".95" y2=".55"><stop stop-color="#176d94"/><stop offset=".42" stop-color="#45889a"/><stop offset="1" stop-color="#114d69"/></linearGradient>
<linearGradient id="coral" x2="0" y2="1"><stop stop-color="#ee572e"/><stop offset="1" stop-color="#fba566"/></linearGradient>
<linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".23" stop-color="white"/></linearGradient>
<mask id="mist"><rect width="950" height="400" fill="url(#fade)"/></mask>
</defs><g mask="url(#mist)">`;
svg+=circle(691,115,65,'url(#coral)')+many(3,i=>circle(691,115,74+i*6,'none','#e8a068',.7));
svg+=many(22,i=>{let y=93+i*4.2,x=615+rng()*24;return path(`M${num(x)} ${num(y)}h${num(180*rng())}`,'var(--sky)',rng()*1.6,'none',.48)});
for(const [x,y,z] of [[300,114,1],[671,132,.78],[165,180,.7],[760,62,.68]]){
 svg+=`<g transform="translate(${x} ${y})scale(${z})">`+path('M-38 0H0q6-10 22-8 13-24 39-7 17-4 23 6l16 2h44l-26 4H62L55 0Z','var(--cloud)',.6,'var(--cloud)',.86)+path('M-8 5H77m14 0h49m-109 5h72','var(--cloud)',1.9)+'</g>'}
for(const [x,y,s] of [[594,56,1],[563,43,.7],[317,145,.65],[786,97,.85],[805,84,.55]]){
 svg+=`<g transform="translate(${x},${y}) scale(${s})">`+path('M-12 -4Q-3 -4 0 2Q4 -6 13 -7Q5 -4 0 5Q-3 0 -12 -4Z','var(--bird)',.8,'var(--bird)')+'</g>'}
svg+=hill(478,227,88,33,'var(--far)')+hill(620,229,124,2,'var(--hill)')+hill(39,272,97,1,'var(--far)')+hill(137,245,65,1,'var(--hill)');
svg+=tide(261,72,25,'var(--tide1)','var(--line1)',19);
for(let s of [1,-1])for(let i=0;i<6;i++){
 let x=89+17*i,y=180+10*i;let l=98+17*(5-i);
 svg+=`<g transform="translate(512 0) scale(${s} 1)">`+path(`M${x} ${y}l${42+i*5} ${-22-i*3}h${l}l38 -23h${41+i*6}`,'var(--trace)',1.6)+circle(x+42+i*5+l+38+41+i*6,y-45-i*3,3.5,'var(--sky)','var(--trace)',1.6)+'</g>'}
svg+=tide(298,93,8,'var(--tide2)','var(--line2)',25);
svg+='<g transform="translate(508 180)">'+legs(true)+plateau(30,97,'#113854','#1a4a6b','#082747')+legs(false)+plateau(11,100,'url(#case)','#28527a','#0b284c')+plateau(-2,94,'url(#case)','#15375c','#4379a1')+
'<g transform="matrix(.96 .52 -.96 .52 0 -3)">'+rect(-87,-87,174,174,'none','#7aa9bf',1.15,6)+circle(-81,-81,3.3,'#ffc77f')+die()+'</g></g>';
svg+=tide(363,94,-22,'#16588b','#8fc0cd',23)+tide(389,97,-45,'#103b69','#579aba',24);
svg+=many(65,i=>{let x=rng()*640+190,y=315+48*Math.sin(x/76)-rng()*22;return circle(num(x),num(y),num(rng()*1.9+.4),'#fdeece')});
svg+='</g></svg>';
document.getElementById('ocean').innerHTML=svg;
})();
