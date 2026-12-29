'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const {items,source} = window.classroomData;
  const site = 'https://circuits-and-systems.tokenzhang.com';
  const labs = [
    ['ADC','混叠与奈奎斯特区','改变采样率与输入频率，观察基波和谐波折叠到哪里。','fold','/adc/aliasing-and-nyquist-zones/'],
    ['ADC','二进制与冗余 SAR','跟踪每一步比较器判决，观察冗余位与位权校准的作用。','sar','/adc/binary-vs-redundant-sar/'],
    ['ADC','流水线 ADC','逐级跟踪余量放大过程，观察增益误差如何改变 DNL 和 INL。','pipe','/adc/pipeline-adc/'],
    ['ADC','非线性校准','用新数据检验逆函数，观察削顶与训练数据不足的影响。','curve','/adc/nonlinear-calibration/'],
    ['ADC','模拟输出分析面板','用十二个同步视图检查同一组 ADC 采样结果。','panel','/adc/analog-panel/'],
    ['ADC','时间交织 ADC','识别通道失配、抖动以及谐波产生的杂散。','ti','/adc/time-interleaved-adcs/'],
    ['PLL','锁相环入门','调节环路带宽与阻尼，看振荡器如何逐渐锁定。','lock','/pll/introduction/'],
    ['PLL','整数与分数分频','比较整数 N 和分数 N 频率合成器的输出步进。','divider','/pll/integer-vs-fractional/'],
    ['PLL','Bang-bang 锁相环','观察一位鉴相器的频率牵引、极限环和抖动。','bang','/pll/bang-bang/'],
    ['电路与系统','从开环到闭环','在单极点放大器中增加负反馈，对比增益与带宽。','feedback','/amplifiers/open-loop-and-closed-loop/'],
    ['SerDes','112G PAM4 串行链路','追踪四电平符号穿过芯片间通道的过程，观察均衡后的眼图。','eye','/serdes/112g-pam4-link/'],
    ['SerDes','224G 反射与均衡','改变阻抗突变与均衡器参数，观察回波和频响凹陷。','echo','/serdes/reflections-and-224g-eq/'],
    ['SerDes','时钟与数据恢复','观察 CDR 如何跟踪数据边沿，以及失去跟踪的条件。','clock','/serdes/clock-and-data-recovery/'],
    ['SerDes','PCI Express 链路','从通道与分组入手，理解错误重传和流量控制。','lane','/serdes/pci-express/'],
    ['电路与系统','波特图与稳定性','移动零极点，比较幅频和相频响应。外部工具由 many-question 提供。','bode','https://many-question.github.io/bode-sketch/']
  ].map(([group,title,intro,icon,url])=>({group,title,intro,icon,url:url.startsWith('/')?site+url:url,section:'labs'}));
  const all = items.concat(labs);
  // These four tools have a section in the upstream audit instead of an experiment guide.
  const audits = {fold:6, panel:3, ti:2, bode:7};
  function labNotes(item){
    const part=audits[item.icon];
    return part?'#read/web/SCIENTIFIC-AUDIT-2026-09-20.md@part-'+part:
      '#read/web/README.md@lab-'+item.url.split('/').at(-2);
  }
  const sections = {notes:'技术讲义', labs:'互动实验', docs:'项目文档'};
  const state = Object.fromEntries(Object.keys(sections).map(s=>[s,{query:'',topic:'全部',y:0}]));
  const link = item => '#read/'+item.path;
  let section='', active=null, anchors=[], origin='', returnLink='';
  const elem=(tag,text,cls='')=>{
    const n=document.createElement(tag);
    if(text!=null)n.textContent=text;
    n.className=cls;
    return n;
  };
  const setExternal=a=>{a.target='_blank';a.rel='noopener noreferrer'};
  const theme=$('#theme');
  theme.onclick=()=>{
    const d=document.documentElement.dataset;
    d.theme=d.theme==='dark'?'light':'dark';
    try{localStorage.setItem('analogic:theme',d.theme)}catch{}
  };
  function signal(){
    const sin=x=>72-49*Math.sin(Math.PI*2*x/275);
    let curve='',stairs='M0 72',dots='';
    for(let i=0;i<=396;i++){
      curve+=(i?' L':'M')+i+' '+sin(i).toFixed(2);
      if(i%18===0){
        const y=72+8*Math.round((sin(i)-72)/8);
        stairs+='H'+i+'V'+y;
        dots+='<circle cx="'+i+'" cy="'+y+'" r="2.6"/>';
      }
    }
    $('#signal').innerHTML='<svg viewBox="-5 0 406 144" fill="none"><path d="M0 72H396" stroke="var(--edge)"/><path d="'+curve+'" stroke="var(--blue)" stroke-width="1.55" stroke-dasharray="4 4"/><path d="'+stairs+'" stroke="var(--green)" stroke-width="2"/><g fill="var(--green)">'+dots+'</g></svg>';
  }

  function showList(){
    const s=state[section], set=all.filter(x=>x.section===section);
    const groups=['全部',...new Set(set.map(x=>x.group))];
    const filters=$('#filters');
    if(filters.dataset.section!==section){
      filters.dataset.section=section;
      filters.replaceChildren(...groups.map(group=>{
        const b=elem('button',group);
        b.onclick=()=>{s.topic=group;showList()};
        return b;
      }));
    }
    for(const b of filters.children)b.setAttribute('aria-pressed',b.textContent===s.topic);
    const terms=s.query.trim().toLowerCase().split(/\s+/);
    const matches=set.filter(x=>{
      const haystack=[x.group,x.title,x.intro,x.path,x.url,x.raw].join(' ').toLowerCase();
      return (s.topic==='全部'||s.topic===x.group)&&terms.every(term=>haystack.includes(term));
    });
    $('#total').textContent=matches.length+' / '+set.length+(section==='labs'?' 项':' 篇');
    $('#empty').hidden=matches.length>0;
    $('#extra').hidden=section!=='labs'||!!s.query||s.topic!=='全部';
    $('#list').replaceChildren(...matches.map(item=>{
      const a=elem(item.url?'div':'a',null,'entry');
      if(!item.url)a.href=link(item);
      const plot=elem('div',null,'plot');
      plot.innerHTML=window.coursePlot(item.icon);
      const box=elem('div',null,'desc');
      const heading=elem('h2',item.title);
      box.append(elem('span',item.group,'tag'),heading,elem('p',item.intro));
      if(item.url){
        const launch=elem('a',item.title,'launch');
        launch.href=item.url;setExternal(launch);
        launch.title='打开在线实验（新标签页）';
        heading.replaceChildren(launch);
        const md=elem('a',audits[item.icon]?'阅读核查记录':'阅读实验说明','lab-md');
        md.href=labNotes(item);
        md.setAttribute('aria-label',item.title+' · '+md.textContent);
        box.append(md);
      }
      const arrow=elem('span',item.url?'↗':'→','arrow');
      arrow.setAttribute('aria-hidden','true');
      a.append(plot,box,arrow);
      return a;
    }));
  }
  $('#query').oninput=e=>{state[section].query=e.target.value;showList()};
  $('#clear').onclick=()=>{
    state[section].query=$('#query').value='';
    state[section].topic='全部';showList();$('#query').focus();
  };
  window.addEventListener('keydown',e=>{
    if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
    if(!active&&e.key==='/'&&e.target!==$('#query')){
      e.preventDefault();$('#query').focus();$('#query').select();
    }
    if(active&&e.key==='Escape')location.hash=section;
  });
  function catalog(name){
    const returning=origin===name&&active;
    section=name;active=null;anchors=[];origin='';
    $('#catalog').hidden=false;$('#reader').hidden=true;
    $('#content').replaceChildren();$('#raw').textContent='';
    document.title=sections[name]+' · 电路与系统课堂 · AnalogIC';
    for(const a of document.querySelectorAll('#sections a')){
      if(a.hash==='#'+name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
    $('#query').placeholder=name==='labs'?'搜索实验或主题':'搜索标题、文件名或正文';
    $('#query').value=state[name].query;
    showList();
    window.scrollTo(0,returning?state[name].y:0);
    if(returning){
      const el=[...document.querySelectorAll('#list a')].find(a=>a.hash===returnLink);
      el?.focus({preventScroll:true});
    }
  }
  function setRaw(raw){
    $('#content').hidden=raw;$('#raw').hidden=!raw;
    $('#mode').textContent=raw?'阅读排版':'查看源码';
    $('#mode').setAttribute('aria-pressed',String(raw));
    $('#outline').hidden=raw||!anchors.length;
    $('#reader').classList.toggle('source',raw||!anchors.length);
    $('#toggle').setAttribute('aria-expanded','false');
  }
  $('#mode').onclick=()=>{setRaw($('#raw').hidden);window.scrollTo(0,0)};
  $('#toggle').onclick=e=>{
    const b=e.currentTarget;
    b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true'));
  };
  function article(item,part){
    if(!active&&section)state[section].y=window.scrollY;
    origin=section==='labs'&&labs.some(l=>labNotes(l)===link(item)+'@'+part)?'labs':item.section;
    returnLink=link(item)+(origin==='labs'?'@'+part:'');
    section=item.section; active=item;
    $('#catalog').hidden=true;$('#reader').hidden=false;
    $('#back').href='#'+origin;
    $('#back').textContent='← '+sections[origin];
    $('#category').textContent=item.group+'　/　'+item.path;
    $('#title').textContent=item.title;
    document.title=item.title+' · 电路与系统课堂';
    $('#download').href=item.path.replace(/README\.md$/, 'README_en.md');
    $('#original').href=source+item.path;
    $('#raw').textContent=item.raw;
    const panel=$('#content');
    panel.innerHTML=item.body;
    const headline=panel.querySelector('h1');
    if(headline){
      const sub=elem('p',null,'subtitle');
      sub.append(...headline.childNodes);headline.replaceWith(sub);
    }
    for(const table of panel.querySelectorAll('table')){
      const wrap=elem('div',null,'table-scroll');
      table.replaceWith(wrap);wrap.append(table);
    }
    for(const img of panel.querySelectorAll('img')){
      const a=elem('a');a.href=img.getAttribute('src');setExternal(a);a.title='打开原图';
      img.replaceWith(a);a.append(img);
    }
    anchors=[...panel.querySelectorAll('h2,h3,li[data-title]')];
    $('#toc').replaceChildren(...anchors.map((h,i)=>{
      const label=h.cloneNode(true);
      label.querySelectorAll('.tex').forEach(t=>t.remove());
      const text=h.dataset.title||label.textContent.replace(/\(\s*\)/g,'').replace(/:\s*$/,'').replace(/\s+/g,' ').trim();
      const a=elem('a',text||h.textContent,h.localName==='h2'?'h2':'h3');
      h.id=h.id||'part-'+(i+1);a.href=link(item)+'@'+h.id;
      a.onclick=()=>{$('#toggle').setAttribute('aria-expanded','false');if(a.hash===location.hash)h.scrollIntoView()};
      return a;
    }));
    for(const span of panel.querySelectorAll('.tex')){
      if(window.katex)katex.render(span.textContent,span,{displayMode:span.classList.contains('block'),throwOnError:false,trust:false,strict:'ignore'});
    }
    const group=items.filter(x=>x.section===section),i=group.indexOf(item);
    $('#pager').replaceChildren(...[group[i-1],group[i+1]].map((n,j)=>{
      const a=elem('a',n?(j?n.title+' →':'← '+n.title):sections[section]);
      a.href=n?link(n):'#'+section;
      return a;
    }));
    setRaw(false);
    $('#title').focus({preventScroll:true});
  }
  function progress(){
    const pct=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
    $('#progress').style.transform='scaleX('+(active?Math.min(1,pct):0)+')';
    if(!active||$('#outline').hidden)return;
    const now=anchors.findLastIndex(h=>h.getBoundingClientRect().top<145);
    const links=$('#toc').children;
    const selected=links[Math.max(0,now)];
    if(selected&&!selected.classList.contains('current')){
      $('#toc .current')?.classList.remove('current');selected.classList.add('current');
      const toc=$('#toc');
      if(selected.offsetTop<toc.scrollTop||selected.offsetTop+selected.offsetHeight>toc.scrollTop+toc.clientHeight)
        toc.scrollTop=selected.offsetTop-toc.clientHeight/3;
    }
  }
  function route(){
    const [hash,part]=location.hash.slice(1).split('@');
    if(hash==='main'){$('#main').focus();return}
    const item=items.find(x=>link(x)==='#'+hash);
    if(item){
      if(active!==item)article(item,part);
      if(part&&anchors.some(h=>h.id===part)){
        setRaw(false);
        document.getElementById(part)?.scrollIntoView();
      }else window.scrollTo(0,0);
    }else catalog(Object.hasOwn(sections,hash)?hash:'notes');
    progress();
  }
  history.scrollRestoration='manual';
  $('.skip').onclick=e=>{e.preventDefault();$('#main').focus()};
  for(const a of document.querySelectorAll('#sections a')){
    a.querySelector('span').textContent=all.filter(x=>x.section===a.hash.slice(1)).length;
  }
  addEventListener('hashchange',route);
  addEventListener('scroll',progress,{passive:true});
  signal();route();
})();
