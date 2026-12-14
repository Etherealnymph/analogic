"use strict";
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const number = n => n.toLocaleString("zh-CN");
  const pad = n => String(n).padStart(2,"0");
  const reports = [...window.icReports].sort((a,b) => b.recorded.localeCompare(a.recorded));
  const key = issue => issue.recorded.slice(0,16);
  const requested = new URLSearchParams(location.search).get("issue");
  const day = r => key(r).slice(0,10);
  const clock = r => key(r).slice(11);
  const issueURL = r => "?issue=" + encodeURIComponent(key(r));
  const stamp = r => key(r).replace("T"," ");
  const root = document.documentElement;
  $("#theme").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("analogic:theme",root.dataset.theme); } catch {}
  };

  // 旧的章节书签仍指向最新报告，直接打开目录则只显示更新表。
  const legacySection = /^#(tracks|pay|companies|labs|research|forecast|track-[\w-]+)$/.test(location.hash);
  if (!requested && legacySection) {
    location.replace(issueURL(reports[0])+location.hash);
    return;
  }
  const report = reports.find(r => key(r) === requested || day(r) === requested);
  if (!report) {
    const days = new Map();
    for (const item of reports) {
      if (!days.has(day(item))) days.set(day(item),[]);
      days.get(day(item)).push(item);
    }
    $("#missing").hidden = !requested;
    $("#issues").innerHTML = [...days.values()].map(([r,...older]) => {
      const previous = older.length ? `<details class="versions"><summary>早期版本（${older.length}）</summary>
        ${older.map(item=>`<a href="${issueURL(item)}"><time datetime="${esc(item.recorded)}">${clock(item)}</time> ${esc(item.changes)}</a>`).join("")}</details>` : "";
      return `<tr><th scope="row"><a class="day" href="${issueURL(r)}"><time datetime="${esc(r.recorded)}">${day(r)}</time></a>
        <small>${clock(r)} 更新 ${r===reports[0]?"<b>最新</b>":""}</small></th>
        <td><p>${esc(r.changes)}</p><small>${r.tracks.length} 个方向 · ${r.firms.length} 家公司 · ${r.labs.length} 个课题组 · ${Object.values(r.pay).flat().length} 条薪酬数据</small>${previous}</td>
        <td class="count">${Object.keys(r.sources).length} 条<span>支持材料</span></td>
        <td><a class="read" href="${issueURL(r)}">打开报告 →</a></td></tr>`;
    }).join("");
    return;
  }
  $("#directory").hidden = $("#about").hidden = true;
  $("#writeup").hidden = $("#issueNav").hidden = false;
  const {sources,tracks,demand,signals,firms,labs,pay,payNotes,insights} = report;
  const fields = Object.fromEntries(tracks.map(t => [t.id,t]));
  const ref = (id,label) => {
    const [name,title,period,url] = sources[id];
    return `<a class="ref" href="${esc(url)}" target="_blank" rel="noopener noreferrer" title="${esc(title+" · "+period)}">${esc(label || name)} ↗</a>`;
  };
  const cite = ids => `<span class="refs">${ids.map(id => ref(id)).join("")}</span>`;
  document.title = "IC 设计就业行情 · " + stamp(report) + " · AnalogIC";
  $("#date").textContent = stamp(report) + (report === reports[0] ? "  最新一期" : "  历史版本");
  $("#intro").innerHTML = `<p>${esc(report.intro)}</p>${cite(report.refs)}`;
  const panels = demand.panels || [{...demand, scope:"猎聘 · 集成电路行业岗位需求",refs:[demand.source]}];
  const pct = n => (n>0?"+":"")+n.toLocaleString("zh-CN",{maximumFractionDigits:2})+"%";
  const max = Math.max(...panels.flatMap(p=>p.bars.map(([,n])=>Math.abs(n))),1);
  function drawDemand(index){
    const panel = panels[index];
    $("#period").textContent = panel.period;
    $("#bars").innerHTML = panel.bars.map(([name,n]) =>
      `<div class="barrow${name.startsWith("模拟")?" analog":""}"><span>${esc(name)}</span>
        <div><i style="width:${Math.abs(n)/max*100}%"></i></div><b>${pct(n)}</b></div>`).join("") +
      `<div class="caption">${esc(panel.scope)}${cite(panel.refs)}</div>` +
      (panel.note?`<p class="basis">${esc(panel.note)}</p>`:"");
  }
  if(panels.length > 1) {
    $("#periodTabs").innerHTML = panels.map((p,i)=>`<button data-panel="${i}" aria-pressed="${!i}">${esc(p.label)}</button>`).join("");
    choose("#periodTabs","panel",drawDemand);
  } else $("#periodTabs").hidden = true;
  drawDemand(0);
  $("#signals").innerHTML = signals.map(([value,title,body,ids]) => `<article>
    <h3><strong>${esc(value)}</strong> ${esc(title)}</h3><p>${esc(body)}</p>${cite(ids)}</article>`).join("");

  function choose(container,attribute,redraw) {
    $(container).onclick = event => {
      const btn = event.target.closest("button");
      if (!btn) return;
      $(container).querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed",String(b===btn)));
      redraw(btn.dataset[attribute]);
    };
  }

  const forecast = report.forecast;
  if (forecast) {
    const {year,overview,market,scenarios} = forecast;
    $("#forecast").hidden = false;
    $("#forecast").innerHTML = `<div class="heading"><h2>${year} 年行业展望</h2><span class="muted">观察期 · ${year} 年 1–12 月</span></div>
      <div class="outlook">
        <article><h3>国内生产与招聘</h3><p>${esc(overview)}</p>${cite(forecast.refs)}
          <p class="muted">下方为本期对大陆岗位的判断。观察春招、秋招时，优先比较同一企业、同一岗位和相同学历要求的招聘计划。</p></article>
        <div class="market">
          <h3>全球销售额同比预测</h3>
          <table aria-label="全球半导体销售额同比预测">
            <thead><tr><th>产品类别</th><th>${year-1} 年</th><th>${year} 年</th></tr></thead>
            <tbody>${market.rows.map(([name,prev,next])=>`<tr><th scope="row">${esc(name)}</th><td>${pct(prev)}</td><td>${pct(next)}</td></tr>`).join("")}</tbody>
          </table>
          <p class="muted">${ref(market.source)} · 两列均为预测，不代表国内招聘增幅。</p>
        </div>
      </div>
      <div class="scenarios">${scenarios.map(([name,id,title,body,watch,ids])=>`<article>
        <a href="#track-${esc(id)}">${esc(name)} ↘</a><h3>${esc(title)}</h3><p>${esc(body)}</p>
        <p><b>下期观察</b>${esc(watch)}</p>${cite(ids)}</article>`).join("")}</div>`;
  } else {
    $("#forecastNav").hidden = true;
    $("#forecastLink").href = "#pay";
    $("#forecastLink").textContent = "查看薪酬样本 ↓";
  }

  const trackRefs = t => [...t.campus,...t.experienced,...(t.extra || [])];
  const count = (t,group) => new Set(t[group].map(id=>sources[id][0])).size;
  const labels = {campus:"校招",experienced:"社招",average:"平台均值"};
  let order = "campus";
  const rows = $("#rows");
  const expand = $("#expand");
  function updateButton(){
    const all = rows.children.length > 0 && !rows.querySelector("details:not([open])");
    expand.disabled = !rows.children.length;
    expand.textContent = all ? "收起全部 －" : "展开全部 ＋";
    expand.setAttribute("aria-expanded",String(all));
  }
  function drawTracks(){
    const query = $("#query").value.trim().toLowerCase();
    const open = new Set([...rows.querySelectorAll("[open]")].map(d => d.id));
    const ranked = [...tracks];
    const original = order === "original";
    if(!original) ranked.sort((a,b)=>count(b,order)-count(a,order));
    $("#method").textContent = original ? "按参考讨论的原始次序列出。每行展示校招与社招样本单位数。" :
      "按本期选取的"+ labels[order] +"单位数排序，同数并列。一个单位可涉及多个方向，0 表示本期未收录。样本覆盖不代表全国岗位规模或薪资高低。";
    let rank = 1;
    rows.innerHTML = ranked.map((t,i)=>{
      if(original || (i && count(t,order)!==count(ranked[i-1],order))) rank=i+1;
      const refs = trackRefs(t);
      const matches = [t.name,t.code,t.detail,t.tip,t.terms,t.project,...refs.map(id=>sources[id].slice(0,2).join(" ")),
        ...pay.experienced.filter(p=>refs.includes(p[6])).map(p=>p.slice(0,3).join(" "))].join(" ").toLowerCase();
      if(query && !matches.includes(query)) return "";
      const id = "track-" + t.id;
      const amount = original ? count(t,"campus")+" / "+count(t,"experienced") : count(t,order)+" 家";
      return `<details id="${id}" ${open.has(id)?"open":""}>
        <summary><span class="rank">${pad(rank)}</span><span class="topic">${esc(t.name)} <small>${esc(t.code)}</small></span>
        <span class="tip">${esc(t.tip)}</span><span class="amount">${amount}</span><span class="plus" aria-hidden="true"></span></summary>
        <div class="more"><div><p>${esc(t.detail)}</p>
          ${["campus","experienced","extra"].filter(k=>t[k]?.length).map(k=>`<div class="evidence"><b>${labels[k]||"补充"}</b>${cite(t[k])}</div>`).join("")}</div>
          <div><b>项目准备</b><p>${esc(t.project)}</p><p class="keywords">${esc(t.terms)}</p>
          <a class="jump" data-field="${esc(t.id)}" href="#labs">查看对应课题组 →</a></div>
        </div></details>`;
    }).join("");
    $("#result").textContent = rows.children.length ? "显示 "+rows.children.length+" / "+tracks.length+" 个方向 · 展开可查看岗位证据、项目建议及课题组" : "未找到匹配方向，可尝试 ADC、光通信或上海。";
    updateButton();
  }
  rows.addEventListener("toggle",updateButton,true);
  expand.onclick = () => {
    const next = expand.getAttribute("aria-expanded")!=="true";
    rows.querySelectorAll("details").forEach(d=>d.open=next);
    updateButton();
  };
  $("#query").oninput = drawTracks;
  choose("#order","order",v=>{order=v;drawTracks()});
  drawTracks();

  function plot(mode){
    const data = pay[mode];
    const scale = Math.ceil(Math.max(...data.map(p=>p[5]))/10000)*10000;
    $("#payChart").innerHTML = data.map(([name,role,location,level,low,high,source,months])=>
      `<div class="salary"><div><b>${esc(role)}</b><small>${esc(name)}</small></div>
        <div class="condition">${esc(location)}<small>${esc(level)}</small></div>
        <div class="range" aria-hidden="true"><i style="left:${low/scale*100}%;width:${(high-low)/scale*100}%"></i></div>
        <div class="price">${number(low)}${low===high?"":"–"+number(high)}${months?"<small>"+months+" 薪</small>":""}</div>
        ${ref(source,"原文")}</div>`).join("") +
      `<div class="axis"><div>${[0,0.25,0.5,0.75,1].map(n=>`<span>${number(scale*n)}</span>`).join("")}</div></div>`;
    $("#payNote").innerHTML = esc(payNotes[mode][0]) + cite(payNotes[mode][1]);
  }
  choose("#payMode","mode",plot);
  plot("campus");
  $("#download").onclick = () => {
    const table = [["本期记录时间","类别","机构","岗位","城市或统计期","门槛或口径","月薪下限或均值（元）","月薪上限或均值（元）","薪月数","材料时间或类型","出处"]];
    for(const [mode,entries] of Object.entries(pay)){
      for(const [name,role,area,level,low,high,source,months] of entries){
        table.push([report.recorded,labels[mode],name,role,area,level,low,high,months||"",sources[source][2],sources[source][3]]);
      }
    }
    const csv=table.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
    link.download = "IC设计薪酬-"+key(report).replace(":","")+".csv";
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  };

  const companyFilter = $("#companyFilter"), labFilter = $("#labFilter");
  companyFilter.add(new Option("全部类别 · "+firms.length+" 家",""));
  for(const type of new Set(firms.flatMap(f=>f[4]))) companyFilter.add(new Option(type,type));
  function drawFirms(){
    $("#firms").innerHTML = firms.filter(f=>!companyFilter.value || f[4].includes(companyFilter.value))
      .map(([name,area,context,job,types,refs]) => `<article class="firm">
        <div><h3>${esc(name)}</h3><small>${esc(area)}</small></div>
        <p>${esc(context)}</p><div><b>${types.join(" / ")}</b><p>${esc(job)}</p>${cite(refs)}</div></article>`).join("");
  }
  companyFilter.onchange = drawFirms;
  drawFirms();
  labFilter.add(new Option("全部方向 · "+labs.length+" 组",""));
  for(const t of tracks) labFilter.add(new Option(t.name,t.id));
  function drawLabs(){
    const id = labFilter.value;
    const list = labs.filter(l=>!id||l[2].includes(id));
    $("#groups").innerHTML = list.map(([name,school,ids,topic,advice,refs])=>`<article>
      <small>${esc(school)}</small><h3>${esc(name)}</h3>
      <div class="tags">${ids.map(k=>`<a href="#track-${k}" data-topic="${k}">${esc(fields[k].name)}</a>`).join("")}</div>
      <p>${esc(topic)}</p><p class="question">${esc(advice)}</p>${cite(refs)}</article>`).join("") || "本期尚无对应课题组。";
  }
  labFilter.onchange = drawLabs;
  rows.addEventListener("click",e=>{
    const jump=e.target.closest("[data-field]");
    if(jump){labFilter.value=jump.dataset.field;drawLabs()}
  });
  drawLabs();
  function reveal(id){
    if(!fields[id]) return;
    if($("#query").value){$("#query").value="";drawTracks()}
    const detail=$("#track-"+id);
    detail.open=true;
    detail.scrollIntoView();
  }
  $("#groups").onclick=e=>{
    const link=e.target.closest("[data-topic]");
    if(link) reveal(link.dataset.topic);
  };
  $("#insights").innerHTML = insights.map(([name,body,ids])=>`<article><h3>${esc(name)}</h3><p>${esc(body)}</p>${cite(ids)}</article>`).join("");
  $("#timeline").innerHTML = reports.filter(r=>day(r)===day(report)).map(r=>`<div><time datetime="${esc(r.recorded)}">${stamp(r)}</time>
    <span>${esc(r.changes)}</span><a href="${issueURL(r)}"${r===report?' aria-current="page"':''}>${r===report?"本期固定链接":"打开本期"} ↗</a></div>`).join("");
  $("#refCount").textContent = Object.keys(sources).length + " 条";
  $("#sources ol").innerHTML = Object.entries(sources).map(([id,[name,title,period]])=>
    `<li>${ref(id,name+" · "+title)} <small>${esc(period)}</small></li>`).join("");
  function locate(){
    if(location.hash.startsWith("#track-"))reveal(location.hash.slice(7));
    else document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
  window.addEventListener("hashchange",locate);
  locate();
})();
