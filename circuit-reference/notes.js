/* Shared by the static library and the loopback preview. Gallery strings are plain text. */
(()=>{
  const labels = new Map(Object.entries({
    "Resolution":"分辨率","Sample rate":"采样率","Process":"工艺","Technology":"工艺",
    "Settling time":"建立时间","Supply span":"电源范围","Supply":"电源","Supply voltage":"电源电压",
    "Supply current":"电源电流","Power":"功耗","Power consumption":"功耗","Bandwidth":"带宽",
    "Phase margin":"相位裕度","Unity-gain frequency":"单位增益频率","Frequency":"频率",
    "Current":"电流","Static error":"静态误差","Current span":"电流范围","Load":"负载",
    "Gain":"增益","DC gain":"直流增益","Small-signal gain":"小信号增益","Voltage span":"电压范围",
    "Load capacitance":"负载电容","Noise":"噪声","Delay":"延迟","Slew rate":"压摆率",
    "Output":"输出","Output voltage":"输出电压","Output swing":"输出摆幅","Input":"输入",
    "Energy":"能量","Temperature coefficient":"温度系数","Transistor count":"晶体管数",
    "Drain efficiency":"漏极效率","Data rate":"数据速率","Frequency range":"频率范围"
  }));
  function node(tag, text, cls){
    const n=document.createElement(tag);
    n.textContent=text;
    if(cls)n.className=cls;
    return n;
  }
  function metric({label,value}){
    // Some author cards put the modulator order in the Resolution field.
    const order=label==="Resolution" && /^(\d+)\s*(?:st|nd|rd|th)-order$/i.exec(value);
    if(order)return "阶数 "+order[1]+" 阶";
    const [name,...at]=label.split(" @ ");
    return [labels.get(name)||name,...at].join(" @ ")+" "+value;
  }
  function badge(){
    const b=node("span","✓ Verified","verified-tag");
    b.title="原站已验证";
    return b;
  }
  function notes(row){
    const box=node("section","","circuit-notes");
    const byline=node("div","","byline");
    if(row.verified)byline.append(badge());
    byline.append(node("span",[row.author||"未署名",row.created_at?.slice(0,10),"♡ "+row.likes].filter(Boolean).join("  ·  ")));
    box.append(byline);
    const m=row.metrics;
    if(m?.metrics?.length || m?.readings?.length || m?.feature){
      const metrics=node("div","","readings");
      const sources={measured:"仿真测量",author:"作者提供",target:"设计目标"};
      const items=m.readings?.length?m.readings.map(metric):[...(m.metrics||[])];
      if(m.feature)items.push(m.feature);
      for(const s of items)metrics.append(node("span",s));
      if(sources[m.source])metrics.append(node("small",sources[m.source]));
      box.append(metrics);
      if(m.conditions?.length)box.append(node("p",m.conditions.join(" · "),"conditions"));
    }
    const original=row.description.trim();
    if(!original){
      box.append(node("h3","原站未提供说明"),node("p","本地结构摘要 · "+row.structure));
    }else{
      const heading=row.description_zh?row.description_kind:"原站说明 · 暂无翻译";
      if(heading && heading!=="中文译文")box.append(node("h3",heading));
      box.append(node("p",row.description_zh||original,"annotation"));
      if(row.description_zh && row.description_zh!==original){
        const details=node("details","");
        details.append(node("summary","对照原文"),node("p",original,"annotation"));
        box.append(details);
      }
    }
    return box;
  }
  window.circuitNotes={notes,badge};
})();
