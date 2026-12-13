"use strict";
const byId = id => document.getElementById(id);
const chart = byId("chart");
const context = chart.getContext("2d");
const colors = {TT:"#69f3c8", SS:"#ffb564", FF:"#68bffa", FS:"#db9aff", SF:"#fb859f"};
const corners = Object.keys(colors);
const visible = new Set(corners);
const modes = {
  step: {y:"V", x:"µs", min:0.16, max:0.48, lo:-0.06, hi:1.08,
         xs:[0.16,0.24,0.32,0.40,0.48], ys:[0,0.25,0.5,0.75,1], label:"差分阶跃响应"},
  ac: {y:"dB", x:"Hz", min:0, max:9, lo:-50, hi:100,
       xs:[0,2,4,6,8,9], ys:[-40,0,40,80], label:"开环增益"},
  icmr: {y:"dB", x:"V", min:0, max:1.8, lo:-220, hi:110,
         xs:[0,0.45,0.9,1.35,1.8], ys:[-200,-100,0,100], label:"共模扫描"}
};
let mode = "step";
let cursor = null;
let area;
function choose(group, button) {
  group.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(button===b)));
}
function closest(points,x) {
  let low=0, high=points.length-1;
  while (low<high) {
    const mid=(low+high)>>1;
    if (points[mid][0]<x) low=mid+1;
    else high=mid;
  }
  if (low && Math.abs(points[low-1][0]-x)<Math.abs(points[low][0]-x)) return low-1;
  return low;
}
function axisLabel(v) {
  if (mode==="ac") return ({0:"1",2:"100",4:"10k",6:"1M",8:"100M",9:"1G"})[v];
  return v.toFixed(2);
}
function draw() {
  const m=modes[mode], data=measurements[mode];
  const w=chart.clientWidth, h=chart.clientHeight;
  const ratio=window.devicePixelRatio||1;
  chart.width=Math.round(w*ratio);
  chart.height=Math.round(h*ratio);
  context.scale(ratio,ratio);
  const left=40, right=w-19, top=19, bottom=h-32;
  area={left,right};
  const X=v=>left+(v-m.min)/(m.max-m.min)*(right-left);
  const Y=v=>bottom-(v-m.lo)/(m.hi-m.lo)*(bottom-top);
  const line=(x1,y1,x2,y2,color)=>{
    context.strokeStyle=color;
    context.beginPath();
    context.moveTo(x1,y1);
    context.lineTo(x2,y2);
    context.stroke();
  };
  context.fillStyle="#a7c0ca";
  context.font=(w<370?"10":"11")+"px Consolas,monospace";
  context.textAlign="right";
  context.fillText(m.y,left-10,12);
  m.ys.forEach(y=>{
    line(left,Y(y),right,Y(y),y===0?"#3f6570":"#24454f");
    context.fillText(String(y),left-10,Y(y)+4);
  });
  context.textAlign="center";
  m.xs.forEach(x=>{
    line(X(x),top,X(x),bottom,"#24454f");
    context.fillText(axisLabel(x),X(x),bottom+16);
  });
  context.fillText(m.x,(right+left)/2,h-1);
  if(mode==="step"){
    context.setLineDash([5,4]);
    line(X(.2),Y(0),X(.2),Y(1),"#93abb3");
    line(X(.2),Y(1),right,Y(1),"#93abb3");
    context.setLineDash([]);
  }
  for(const key of ["FS","SF","SS","FF","TT"]){
    if(!visible.has(key))continue;
    context.beginPath();
    data[key].forEach(([x,y],i)=>{
      if(i===0)context.moveTo(X(x),Y(y));
      else context.lineTo(X(x),Y(y));
    });
    context.lineWidth=key==="TT"?2.6:1.8;
    context.strokeStyle=colors[key];
    context.lineJoin="round";
    context.stroke();
  }
  const tip=byId("readout");
  tip.hidden=cursor===null;
  if(cursor===null)return;
  const reference=data.TT[cursor][0];
  const xx=X(reference);
  context.lineWidth=1;
  line(xx,top,xx,bottom,"#b1d7d6");
  const details=[(mode==="ac"?(10**reference).toPrecision(4):reference.toFixed(4))+" "+m.x];
  for(const key of visible){
    const [px,py]=data[key][closest(data[key],reference)];
    context.fillStyle=colors[key];
    context.beginPath();
    context.arc(X(px),Y(py),3.1,0,Math.PI*2);
    context.fill();
    details.push(key+"  "+py.toFixed(3)+" "+m.y);
  }
  tip.textContent=details.join("\n");
  tip.style.left=Math.max(0,Math.min(w-tip.offsetWidth,xx>w/2?xx-tip.offsetWidth-10:xx+10))+"px";
}
for(const key of corners){
  const button=document.createElement("button");
  button.innerHTML='<i style="background:'+colors[key]+'"></i>'+key;
  button.setAttribute("aria-pressed","true");
  button.onclick=()=>{
    if(visible.has(key)){
      if(visible.size===1)return;
      visible.delete(key);
    }else visible.add(key);
    button.setAttribute("aria-pressed",String(visible.has(key)));
    draw();
  };
  byId("legend").append(button);
}
byId("modes").querySelectorAll("button").forEach(b=>{
  b.onclick=()=>{
    mode=b.dataset.mode;
    cursor=null;
    choose(byId("modes"),b);
    chart.setAttribute("aria-label",modes[mode].label+"，左右方向键可逐点查看。");
    draw();
  };
});
chart.onpointermove=e=>{
  const m=modes[mode];
  const x=m.min+(e.offsetX-area.left)/(area.right-area.left)*(m.max-m.min);
  cursor=closest(measurements[mode].TT,x);
  draw();
};
chart.onpointerleave=chart.onblur=()=>{cursor=null;draw();};
chart.onkeydown=e=>{
  if(e.key==="Escape"){cursor=null;draw();return;}
  if(!["ArrowLeft","ArrowRight"].includes(e.key))return;
  e.preventDefault();
  const n=measurements[mode].TT.length;
  cursor=Math.max(0, Math.min(n-1,(cursor??Math.floor(n/2))+(e.key==="ArrowLeft"?-1:1)));
  draw();
};
new ResizeObserver(draw).observe(chart);
draw();

const railButtons=byId("rails").querySelectorAll("button");
let selectedCorner="TT", selectedTemperature=27;
function chooseCase(button,record) {
  choose(byId("grid"),button);
  const [corner,temp,vdd,status,icmr,gain,gbw,pm,settle,power]=record;
  selectedCorner=corner;
  selectedTemperature=temp;
  const metrics=[
    ["共模范围",icmr.toFixed(2)+" V"],["开环增益",gain.toFixed(2)+" dB"],
    ["单位增益带宽",gbw.toFixed(2)+" MHz"],["相位裕度",pm.toFixed(2)+"°"],
    ["建立时间",(1000*settle).toFixed(1)+" ns"],["静态功耗",power.toFixed(2)+" mW"]
  ];
  const verdict=status==="PASS"?"<small>通过</small>":'<small class="fail">ICMR 未达标</small>';
  byId("case").innerHTML="<h3>"+corner+" · "+temp+" °C · "+vdd.toFixed(2)+" V"+verdict+"</h3><dl>"+
    metrics.map(([label,value])=>"<div><dt>"+label+"</dt><dd>"+value+"</dd></div>").join("")+"</dl>";
}
function buildMatrix(button){
  choose(byId("rails"),button);
  const rows=measurements.pvt.filter(row=>row[2]===Number(button.dataset.rail));
  const passed=rows.filter(row=>row[3]==="PASS").length;
  byId("score").textContent=passed+" / 15 组通过全部表列条件";
  const grid=byId("grid");
  grid.innerHTML="<span></span>"+corners.map(c=>"<span>"+c+"</span>").join("");
  let current;
  for(const temp of [0,27,80]){
    const label=document.createElement("span");
    label.textContent=temp+"°C";
    grid.append(label);
    for(const corner of corners){
      const row=rows.find(r=>r[0]===corner&&r[1]===temp);
      const cell=document.createElement("button");
      cell.textContent=row[4].toFixed(2);
      cell.setAttribute("aria-label",corner+" "+temp+" 摄氏度，输入共模范围 "+cell.textContent+" 伏，"+(row[3]==="PASS"?"通过":"未达标"));
      if(row[3]==="FAIL")cell.className="fail";
      cell.onclick=()=>chooseCase(cell,row);
      grid.append(cell);
      if(corner===selectedCorner&&temp===selectedTemperature)current=cell;
    }
  }
  current.click();
}
railButtons.forEach(b=>b.onclick=()=>buildMatrix(b));
buildMatrix(railButtons[1]);
