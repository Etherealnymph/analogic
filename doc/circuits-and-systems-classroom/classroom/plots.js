// Small visual indexes, not measurements. Coordinates use a 156 × 90 plotting area.
window.coursePlot = (() => {
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(' ');
  const dot=(x,y,r=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const draw=(d,c='a')=>'<path class="'+c+'" d="'+d+'"/>';
  const wave=(fn,c='a')=>draw('M'+seq(121,i=>(12+i*1.1).toFixed(1)+','+fn(i/120).toFixed(1)),c);
  const axis=draw('M12 12V76H146','axis');
  const graph=(fn,ref)=>axis+(ref?wave(ref,'b'):'')+wave(fn);
  const sin=t=>Math.sin(2*Math.PI*t);
  const amp='M36 24V66L76 45ZM15 36H36M15 54H36M76 45H141M42 36h8m-4-4v8M42 54h8';
  const gate='M62 30v30M68 30v30M68 34h16M68 56h16M35 45h27M84 34h37';
  const resistor='M-5 0h10M0 0v3l-4 2 8 4-8 4 8 4-4 2v3';
  const res=(x,y)=>'<g transform="translate('+x+' '+y+')">'+draw(resistor,'b')+'</g>';
  const tri=x=>draw('M'+x+' 33v24l21-12z')+dot(x+24,45,2.7);
  const book=draw('M78 25Q50 11 26 21V66Q50 56 78 70Q106 56 130 66V21Q106 11 78 25V70')+
    draw('M37 31q17-4 29 2M37 41q17-4 29 2M37 51q17-4 29 2M90 35h28M90 53l8-10 9 5 11-9','b');
  const drawings={
    mos:()=>draw(gate+'M84 56v19m-8 0h16m-13 4h10M22 45h13')+res(84,12)+dot(84,34)+dot(121,34),
    pair:()=>draw('M21 44h18m0-12v24m5-24v24m0-19h8V25m-8 26h8v11h52V51h8m0-19v24m5-24v24m0-12h18m-23-7h-8V25M78 62v6m0 12v3M104 30h30')+
      draw('M52 8H104M52 8v5h8m0-3v18m0-3h-8M104 8v5h-8m0-3v18m0-3h8M65 12v14m26-14v14M65 19h26M78 19v11H52M72 74a6 6 0 1 0 12 0a6 6 0 1 0-12 0M78 71v6','b')+dot(52,30)+dot(104,30)+dot(78,62),
    miller:()=>draw('M12 48h16m0-16v32l28-16zM56 48H96M96 32v32l28-16zM124 48h20')+
      draw('M65 48V19h27m0-8v16m6-16v16m0-8h36v29','b')+dot(65,48)+dot(134,48),
    bode:()=>graph(t=>19+10*Math.log10(1+10**(8*t-2.4)),t=>36+10*Math.log10(1+10**(8*t-4.1))),
    ring:()=>tri(24)+tri(66)+tri(108)+draw('M15 45h9m27 0h15m27 0h15m27 0h8M140 45v24H15V45','b'),
    fia:()=>draw('M28 40V16h88V34l-15 11 15 11v18H28V50M18 40h20M18 50h20')+
      draw('M54 45h22m0-15v30l25-15zM105 45h31','b')+dot(101,45,3),
    fct:()=>draw('M10 45h22m0-12v24m6-24v24m0-12h24m32 0h24m0-12v24m6-24v24m0-12h22M78 45v21m-8 0h16m-16 6h16')+
      draw('M62 45h32M58 27q19-23 40 0l-9-2m9 2-1-9','b')+dot(78,45),
    step:()=>graph(t=>t<.12?71:t<.52?37+34*Math.exp(-19*(t-.12)):16+21*Math.exp(-18*(t-.52)),t=>t<.12?71:37+34*Math.exp(-19*(t-.12))),
    noise:()=>graph(t=>34+10*sin(20*t)+8*sin(43*t)+5*sin(29*t),t=>61+4*sin(20*t)+2*sin(43*t)),
    cds:()=>draw('M12 68h10V29h31V68h36V41h30V68h24')+draw('M38 16v60M104 16v60M38 29H104','b')+dot(38,29)+dot(104,41),
    ramp:()=>graph(t=>72-55*((t*3.001)%1),t=>72-32*((t*3.001)%1)),
    gauss:()=>graph(t=>74-58*Math.exp(-((t-.5)**2)/.025),t=>74-33*Math.exp(-((t-.5)**2)/.088)),
    phase:()=>graph(t=>72-54/(1+Math.abs(t-.5)*28),t=>72-54/(1+Math.abs(t-.5)*7)),
    cap:()=>draw('M29 32V16H118V41m-15 0h30m-30 7h30m-15 0v26H29V58M16 45a13 13 0 1 0 26 0a13 13 0 1 0-26 0')+draw('M20 45q4-12 9 0t9 0M55 16h26l-7-5m7 5-7 5','b'),
    source:()=>draw(gate+'M84 56v2M84 34V11M76 80h16')+res(84,58)+dot(84,34),
    fall:()=>graph(t=>69-49*Math.exp(-4*t),t=>69-49*Math.exp(-1.4*t)),
    charge:()=>graph(t=>73-58*(1-Math.exp(-4*t)),t=>73-58*Math.min(1,t*1.5)),
    fold:()=>graph(t=>73-55*(1-Math.abs(t*6%2-1)),()=>48)+seq(6,i=>dot(22+i*22,48)),
    sar:()=>axis+draw('M12 71H28V19H43V59H59V33H74V49H90V38H105V44H120V41H144')+draw('M12 42h132','b'),
    pipe:()=>graph(t=>72-56*((t*4)%1),t=>72-56*t),
    curve:()=>graph(t=>71-54*(t+.12*sin(t)),t=>71-54*t),
    panel:()=>seq(6,i=>'<g transform="translate('+(10+i%3*47)+' '+(10+Math.floor(i/3)*38)+')">'+draw('M0 0h40v31H0Z','axis')+draw(['M3 17l9-11 12 19 10-9','M4 25h9V7v18h9V15v10h13','M4 26Q17 30 19 15T36 5'][i%3], i%2?'a':'b')+'</g>'),
    ti:()=>axis+draw('M12 73h132M36 73V16')+draw('M56 73V49M84 73V35M110 73V54M127 73V44','b'),
    lock:()=>graph(t=>39+32*Math.exp(-5*t)*Math.cos(18*t),()=>39),
    divider:()=>draw('M12 26h12V16h17v10h16V16h17v10h16V16h17v10h16V16h17v10')+draw('M12 63h12V45h33v18h33V45h33v18h18','b'),
    bang:()=>graph(t=>43+24*Math.exp(-4*t)+6*(Math.abs(t*14%2-1)*2-1),()=>43),
    feedback:()=>draw(amp)+draw('M104 45v32H24V54','b')+dot(104,45),
    eye:()=>seq(4,i=>seq(4,j=>wave(t=>14+20*(i+(j-i)*(.5+.5*Math.tanh((t-.5)*7))),i%2?'a':'b'))),
    echo:()=>graph(t=>71-49*Math.exp(-((t-.2)**2)/.0009)-21*Math.exp(-((t-.55)**2)/.0016)-9*Math.exp(-((t-.9)**2)/.0016),()=>71),
    clock:()=>draw('M10 40h15V16h36v24h17V16h18v24h33V16h17')+draw('M10 72'+seq(7,()=> 'v-17h9v17h9'),'b'),
    lane:()=>draw('M10 18h28v54H10ZM118 18h28v54h-28Z')+seq(4,i=>draw('M38 '+(29+i*11)+'h80m-22 0-6-4m6 4-6 4',i%2?'a':'b')),
    book:()=>book,screen:()=>draw('M29 15h98v52H29ZM78 67v10m-19 0h38')+draw('M41 45h13l8-17 13 29 9-20 8 8h23','b')
  };
  return key=>'<svg viewBox="0 0 156 90" aria-hidden="true">'+drawings[key]()+'</svg>';
})();
