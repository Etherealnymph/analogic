(() => {
  "use strict";
  const root=document.querySelector("#article") || document.querySelector("main");
  const panel=document.querySelector(".narrator");
  const toggle=panel.querySelector(".narrate");
  const stop=panel.querySelector(".end-speech");
  const rate=panel.querySelector(".speech-rate");
  const voice=panel.querySelector(".speech-voice");
  const message=panel.querySelector(".speech-message");
  const count=panel.querySelector(".speech-count");
  const synth=window.speechSynthesis;
  let timeout;
  const tell=text=>{
    clearTimeout(timeout);
    message.textContent=text;
    message.hidden=!text;
    if(text)timeout=setTimeout(()=>message.hidden=true,text==="已读完本页"?1800:8500);
  };
  if(!synth || !window.SpeechSynthesisUtterance){
    toggle.disabled=true;
    tell("浏览器不支持朗读，请用 Edge 或 Chrome 打开。");
    return;
  }
  let voices=[], entries=[], position=0, state="idle", active=null, marked=null, wait=0;
  const load=key=>{try{return localStorage.getItem("analogic:speech:"+key)}catch{return null}};
  const save=(key,value)=>{try{localStorage.setItem("analogic:speech:"+key,value)}catch{}};
  const savedRate=load("rate");
  if([...rate.options].some(o=>o.value===savedRate)) rate.value=savedRate;

  const units={"mV":"毫伏","µV":"微伏","μV":"微伏","μA":"微安","µA":"微安","mA":"毫安","µS":"微西门子","μS":"微西门子","mW":"毫瓦","µW":"微瓦","pF":"皮法","fF":"飞法","kΩ":"千欧","MΩ":"兆欧","MHz":"兆赫","GHz":"吉赫","kHz":"千赫","Hz":"赫兹","dB":"分贝","ns":"纳秒","ps":"皮秒","µs":"微秒","μs":"微秒","ms":"毫秒","MS/s":"兆采样每秒","V":"伏","A":"安","Ω":"欧","℃":"摄氏度","°C":"摄氏度","°":"度"};
  const unitPattern=new RegExp("(\\d)\\s*("+Object.keys(units).join("|")+")(?![a-zA-Z])","g");
  function normalize(s){
    return s.replace(/\s+/g," ").trim()
      .replace(unitPattern,(_,n,u)=>n+units[u])
      .replace(/(\d)\s*[—–~]\s*(?=\d)/g,"$1 至 ")
      .replace(/→/g," 到 ").replace(/≈/g," 约等于 ").replace(/≤/g," 小于等于 ").replace(/≥/g," 大于等于 ")
      .replace(/×/g," 乘以 ").replace(/÷/g," 除以 ").replace(/±/g," 正负 ").replace(/−(?=\d)/g,"负")
      .replace(/\b(SAR|ADC|DAC|CMOS|LDO|IC|OTA|FFT|DNL|INL|AI)\b/g,m=>m.split("").join(" "));
  }
  function content(el){
    const copy=el.cloneNode(true);
    copy.querySelectorAll("nav,button,script,style,select,[hidden],[aria-hidden=true],ul,ol").forEach(e=>e.remove());
    copy.querySelectorAll("math[aria-label]").forEach(e=>e.replaceWith(e.getAttribute("aria-label")));
    copy.querySelectorAll("br").forEach(e=>e.replaceWith("。"));
    copy.querySelectorAll("input").forEach(e=>e.replaceWith(e.type==="number"?e.value:""));
    return normalize(copy.textContent);
  }
  // Short utterances keep long Chinese paragraphs and table rows playable across engines.
  function chunks(text){
    const result=[];
    while(text.length>84){
      const part=text.slice(0,84);
      const breaks=[...part.matchAll(/[。！？；，、：\s]/g)];
      const end=breaks.length && breaks.at(-1).index>=26 ? breaks.at(-1).index+1 : 84;
      result.push(text.slice(0,end));
      text=text.slice(end);
    }
    if(text.trim()) result.push(text);
    return result;
  }
  function collect(){
    const out=[];
    const selector="h1,h2,h3,h4,p,li,tbody tr,.note,#summary";
    for(const el of root.querySelectorAll(selector)){
      if(el.closest("nav,.byline,.lookup,.disk-actions,.offline,[hidden],details:not([open]),[aria-hidden=true]")) continue;
      if(el.matches("p") && el.closest("li,.note,td")) continue;
      let text;
      if(el.matches("tr")){
        const headings=Array.from(el.closest("table").querySelectorAll("thead th"),content);
        text=Array.from(el.cells,(cell,i)=>{
          const value=content(cell), name=headings[i];
          return value && name && value!==name ? name+"，"+value : value;
        }).filter(Boolean).join("。");
      }else text=content(el);
      if(text) for(const part of chunks(text))out.push({el,text:part});
    }
    return out;
  }
  function update(){
    toggle.textContent=({idle:"朗读正文",waiting:"正在准备",reading:"暂停",paused:"继续"})[state];
    toggle.disabled=state==="waiting";
    stop.hidden=state==="idle";
    panel.dataset.state=state;
    count.textContent=entries.length ? (position+1)+" / "+entries.length : "";
    count.hidden=!entries.length;
  }
  function cancel(){
    clearTimeout(wait);
    active=null;
    synth.cancel();
    if(synth.paused)synth.resume();
  }
  function finish(reason=""){
    cancel();
    marked?.classList.remove("speaking-now");
    marked=null;
    entries=[];position=0;state="idle";
    update();tell(reason);
  }
  function say(){
    if(state!=="reading")return;
    if(position>=entries.length){finish("已读完本页");return}
    const {el,text}=entries[position];
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.voice=voices.find(v=>v.voiceURI===voice.value) || voices[0];
    utterance.lang=utterance.voice.lang;
    utterance.rate=Number(rate.value);
    active=utterance;
    update();
    utterance.onstart=()=>{
      if(active!==utterance)return;
      if(marked!==el){
        marked?.classList.remove("speaking-now");
        marked=el;
        el.classList.add("speaking-now");
        const box=el.getBoundingClientRect();
        if(box.top<158 || box.top>innerHeight-90)el.scrollIntoView({block:"center",inline:"nearest"});
      }
    };
    utterance.onend=()=>{
      if(active!==utterance)return;
      active=null;
      position++;
      if(state==="reading")say();
    };
    utterance.onerror=e=>{
      if(active!==utterance)return;
      finish(e.error==="not-allowed"?"请允许浏览器播放声音，再点朗读正文。":"语音播放失败，请换一个系统中文语音后重试。");
    };
    try{synth.speak(utterance)}catch{finish("无法播放，请检查系统中文语音。")}
  }
  function begin(){
    clearTimeout(wait);
    if(!voices.length){
      finish("未找到本机中文语音。请在系统语音设置中添加普通话语音，然后刷新。");
      return;
    }
    entries=collect();
    if(!entries.length){finish("当前没有可朗读的正文。");return}
    state="reading";position=0;tell("");say();
  }
  function refresh(){
    const preferred=voice.value || load("voice");
    voices=synth.getVoices().filter(v=>v.localService && /^(zh|cmn)(-|_|$)/i.test(v.lang));
    const priority=v=>/CN|Hans/i.test(v.lang)?0:1;
    voices.sort((a,b)=>priority(a)-priority(b));
    const options=voices.map(v=>{
      const short=v.name.replace(/^Microsoft /,"").split(" - ")[0];
      const name=({Huihui:"慧慧",Kangkang:"康康",Yaoyao:"瑶瑶"})[short]||short;
      return new Option(name,v.voiceURI,false,v.voiceURI===preferred);
    });
    voice.replaceChildren(...options);
    voice.hidden=options.length<2;
    if(voices.length && state==="waiting")begin();
  }
  synth.addEventListener("voiceschanged",refresh);
  refresh();
  toggle.onclick=()=>{
    if(state==="idle"){
      cancel();refresh();
      if(voices.length)begin();
      else{
        state="waiting";tell("");update();
        wait=setTimeout(()=>{if(state==="waiting")begin()},3000);
      }
    }else if(state==="reading"){
      state="paused";synth.pause();update();
    }else if(state==="paused"){
      state="reading";synth.resume();update();
      if(!active)say();
    }
  };
  stop.onclick=()=>finish();
  function change(){
    save("voice",voice.value);save("rate",rate.value);
    if(state==="reading" || state==="paused"){
      cancel();
      if(state==="reading")say();
    }
  }
  rate.onchange=change;voice.onchange=change;
  // Follow an in-page chapter jump only during playback.
  root.querySelectorAll("a[href^='#']").forEach(a=>a.addEventListener("click",()=>{
    if(state!=="reading" && state!=="paused")return;
    const target=document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if(!target)return;
    const i=entries.findIndex(e=>e.el===target || target.contains(e.el));
    if(i<0)return;
    cancel();position=i;update();say();
  }));
  document.getElementById("lookup")?.addEventListener("input",()=>{if(state!=="idle")finish()});
  window.addEventListener("pagehide",()=>finish());
  update();
})();
