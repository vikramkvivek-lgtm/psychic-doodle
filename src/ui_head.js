const NS='http://www.w3.org/2000/svg',TOT=PLAYS.length,BLUE='#185FA5',RED='#A32D2D';
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const $=id=>document.getElementById(id);
const SKIN=['#f2cba8','#c98e64','#8d5a3b','#e3b08a','#5e3b26','#a86b45','#f6d5b8','#704530','#d9a47c','#b97a50','#4a2e1e'];
const OCOL={open:'#5DCAA5',tight:'#FAC775',covered:'#F09595'};
const STY={blk:['#ffffff',1.4,'','url(#bk)',.4],route:['#ffffff',1.6,'','url(#ar)',.42],carry:['#FAC775',2.4,'','url(#ar)',.9],qb:['#ffffff',1.2,'3 3','',.45],fake:['#ffffff',1.4,'4 3','url(#ar)',.45]};
const pts=p=>p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
const isTgt=(P,i)=>P.cat==='pass'&&!P.fin&&!P.manual&&P.b.length>1&&P.b[1].w===i;
const carryStyle=(P,i)=>P.side==='def'?(P.o[i].r==='carry'?'route':P.o[i].r):(isTgt(P,i)?'carry':P.o[i].r);
function drawTurf(ball,togo){const g=$('turf');g.innerHTML='';const yy=Y=>209-(Y-ball)*10;
el('rect',{x:0,y:yy(112),width:380,height:1240,fill:'#2E6B3A'},g);
for(let k=0;k<20;k++)if(k%2)el('rect',{x:0,y:yy(5*k+5),width:380,height:50,fill:'#2A6236'},g);
for(const[a,b]of[[100,110],[-10,0]]){el('rect',{x:0,y:yy(b),width:380,height:100,fill:'#0C447C'},g);el('text',{x:190,y:yy((a+b)/2),'text-anchor':'middle','dominant-baseline':'central',fill:'#B5D4F4','font-size':15,'font-weight':600,'font-family':'Barlow Condensed,sans-serif','letter-spacing':3},g).textContent='End zone'}
for(let Y=1;Y<100;Y++)for(const x of[2,146,226,370])el('line',{x1:x,y1:yy(Y),x2:x+8,y2:yy(Y),stroke:'#fff','stroke-opacity':.4},g);
for(let Y=5;Y<100;Y+=5)el('line',{x1:0,y1:yy(Y),x2:380,y2:yy(Y),stroke:'#fff','stroke-opacity':.45},g);
for(let Y=10;Y<100;Y+=10)for(const x of[30,350])el('text',{x,y:yy(Y),'text-anchor':'middle','dominant-baseline':'central',fill:'#fff','fill-opacity':.6,'font-size':18,'font-weight':600,'font-family':'Barlow Condensed,sans-serif'},g).textContent=Y>50?100-Y:Y;
for(const Y of[0,100])el('line',{x1:0,y1:yy(Y),x2:380,y2:yy(Y),stroke:'#fff','stroke-width':3},g);
if(ball+togo<100)el('line',{x1:0,y1:yy(ball+togo),x2:380,y2:yy(ball+togo),stroke:'#FAC775','stroke-width':2.5,opacity:.9},g);
el('line',{x1:0,y1:209,x2:380,y2:209,stroke:'#85B7EB','stroke-width':2.5,opacity:.9},g)}
let labels=true;
function token(par,l,team,skin,def){const g=el('g',{},par);const b=el('g',{},g);
el('circle',{r:10.5,fill:team,stroke:'#fff','stroke-width':1.3},b);
if(!def)el('path',{d:'M0 -10.5V-4',stroke:'#fff','stroke-width':2.2},b);else el('path',{d:'M-3 -9.5L3 -9.5',stroke:'#fff','stroke-width':1.6},b);
el('ellipse',{cx:0,cy:2,rx:6,ry:5.6,fill:skin},b);
const e1=el('circle',{cx:-2.2,cy:1.2,r:1.2,fill:'#1d1d1d'},b),e2=el('circle',{cx:2.2,cy:1.2,r:1.2,fill:'#1d1d1d'},b);
el('path',{d:'M-5.8 4.6H5.8M0 2.6V7.6',stroke:'#d9dde0','stroke-width':1.2,fill:'none'},b);
const t=el('text',{y:20,'text-anchor':'middle','dominant-baseline':'central',fill:'#fff',stroke:'rgba(0,0,0,.6)','stroke-width':2.6,'paint-order':'stroke','font-size':10.5,'font-weight':600,'font-family':'Barlow,sans-serif'},g);t.textContent=l;t.style.display=labels?'':'none';
return{g,b,e1,e2,t,ring:b.firstChild}}
let idleNow=true,VP=null,T=0,run=false,t0=0,raf,BASE=4200,offT=[],defT=[],cam=0,onDone=null;
const NF=()=>VP.frames.length-1,dur=()=>BASE*VP.frames.length/240,endT=()=>Math.max(1e-6,(VP.frames.length-1)/240);
let simT=0,lastNow=0,rateF=()=>1,tickHook=null,openFn=null;
function show(P,o={}){stop();VP=P;T=0;simT=0;cam=0;drawTurf(o.ball??75,o.togo??10);const oc=o.oc||BLUE,dc=o.dc||RED;
const R=$('routes'),D=$('def'),O=$('off');R.innerHTML='';D.innerHTML='';O.innerHTML='';
if(!o.hideRoutes){P.o.forEach((x,i)=>{const s=STY[carryStyle(P,i)];const a={points:pts(x.p),fill:'none',stroke:s[0],'stroke-width':s[1],'stroke-opacity':P.side==='def'?s[4]*.7:s[4],'stroke-linecap':'round','stroke-linejoin':'round'};if(s[2])a['stroke-dasharray']=s[2];if(s[3])a['marker-end']=s[3];el('polyline',a,R)});
Object.values(P.dk).forEach(k=>{const rush=k[k.length-1][1]>k[0][1];el('polyline',{points:pts(k),fill:'none',stroke:'#F09595','stroke-width':P.side==='def'?2.4:2,'stroke-dasharray':rush?'6 4':'2 4','stroke-opacity':.9,'stroke-linecap':'round','marker-end':'url(#ar)'},R)})}
defT=DEF.map((d,j)=>token(D,d[0],dc,SKIN[(j*5+3+(o.seed||0))%11],1));offT=P.o.map((x,i)=>token(O,x.l,oc,SKIN[(i*7+1+(o.seed||0))%11],0));
$('bantx').textContent=o.banner||P.res;$('ban3').textContent=o.banner||P.res;onDone=o.done||null;idleNow=false;if(R3.ok)R3.setPlay(P,{ball:o.ball,togo:o.togo,oc,dc,seed:o.seed,hideRoutes:o.hideRoutes});draw(1)}
function look(tk,dx,dy,dflt){let L=Math.hypot(dx,dy);if(L<.3){dx=0;dy=dflt;L=1}const ex=dx/L*1.5,ey=dy/L*1.2;tk.e1.setAttribute('cx',(-2.2+ex).toFixed(2));tk.e1.setAttribute('cy',(1.2+ey).toFixed(2));tk.e2.setAttribute('cx',(2.2+ex).toFixed(2));tk.e2.setAttribute('cy',(1.2+ey).toFixed(2))}
function draw(jump){const P=VP,n=NF(),k=Math.min(n,Math.round(T*n)),f=P.frames[k],pf=P.frames[Math.max(0,k-4)];const tk=f.tk;
const om=openFn?openFn(f):null;
f.o.forEach((q,i)=>{const t=offT[i];t.g.setAttribute('transform','translate('+q[0]+','+q[1]+')');const has=f.h===i,oc=om&&om[i];t.ring.setAttribute('stroke',has?'#EF9F27':oc?OCOL[oc]:'#fff');t.ring.setAttribute('stroke-width',has||oc?3:1.3);
const down=tk&&tk.s==='o'&&tk.i===i&&tk.age>.03;t.b.setAttribute('transform',down?'rotate(80) translate(0,-3)':'');look(t,q[0]-pf.o[i][0],q[1]-pf.o[i][1],-1)});
f.d.forEach((q,j)=>{const t=defT[j];t.g.setAttribute('transform','translate('+q[0]+','+q[1]+')');const has=f.h===-2-j;t.ring.setAttribute('stroke',has?'#EF9F27':'#fff');t.ring.setAttribute('stroke-width',has?3:1.3);
const dive=(tk&&tk.j===j&&tk.age>.05)||(f.st&&f.st.includes(j));t.b.setAttribute('transform',dive?'rotate(-60)':'');look(t,q[0]-pf.d[j][0],q[1]-pf.d[j][1],1)});
const bu=$('burst');if(tk&&tk.age<.3){const c=tk.s==='o'?f.o[tk.i]:f.d[tk.i];const sc=.6+tk.age*2.2;bu.setAttribute('transform','translate('+c[0]+','+(c[1]-4)+') scale('+sc.toFixed(2)+')');bu.setAttribute('opacity',(1-tk.age/.3).toFixed(2))}else bu.setAttribute('opacity',0);
const bl=$('ball'),sh=$('shadow');let gy=null;if(f.h===-1&&f.b[0]===0&&f.b[1]===0){bl.setAttribute('opacity',0);sh.setAttribute('opacity',0)}else{bl.setAttribute('opacity',1);bl.setAttribute('cx',f.b[0]);bl.setAttribute('cy',f.b[1]);sh.setAttribute('opacity',f.b[4]?.3:0);sh.setAttribute('cx',f.b[2]);sh.setAttribute('cy',f.b[3]);gy=f.b[3]}
if(gy!==null){const tgt=gy<-60?-60-gy:gy>250?250-gy:0;cam=jump?tgt:cam+(tgt-cam)*.12}
$('world').setAttribute('transform','translate(0,'+cam.toFixed(1)+')');
$('ban').setAttribute('opacity',T>=1?1:0);$('ban3').classList.toggle('show',T>=1);$('scrub').value=Math.round(T*100);if(use3D){R3.setOpen(om);R3.draw(f,pf,k,T>=1,0,jump)}}
function setBtn(){$('playBtn').textContent=run?'Pause':(T>=1?'Replay':'Play')}
function tick(now){if(!run)return;const d=Math.min(64,Math.max(0,now-lastNow));lastNow=now;simT=Math.min(endT(),simT+d/BASE*rateF());T=simT/endT();draw();if(tickHook)tickHook();if(!run)return;if(T>=1){run=false;setBtn();if(onDone){const f=onDone;onDone=null;setTimeout(f,350)}return}raf=requestAnimationFrame(tick)}
function start(){if(T>=1)T=0;simT=T*endT();run=true;lastNow=performance.now();setBtn();raf=requestAnimationFrame(tick)}
function stop(){run=false;cancelAnimationFrame(raf);setBtn()}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('playBtn').onclick=()=>run?stop():start();
$('skip').onclick=()=>{stop();T=1;draw(1);setBtn();if(onDone){const f=onDone;onDone=null;f()}};
$('spd').onclick=e=>{const was=run;stop();BASE=BASE===4200?8400:4200;e.currentTarget.textContent=BASE===4200?'1x':'0.5x';if(was)start()};
$('lbl').onclick=e=>{labels=!labels;e.currentTarget.setAttribute('aria-pressed',labels);[...defT,...offT].forEach(t=>t.t.style.display=labels?'':'none');if(R3.ok){R3.setLabels(labels);if(use3D)R3.render()}};
$('scrub').oninput=e=>{stop();T=+e.target.value/100;draw(1);setBtn()};
function thumb(P){const D=P.side==='def';let s='<svg viewBox="0 -95 380 390" aria-hidden="true"><rect x="0" y="-95" width="380" height="390" fill="#2E6B3A"/><rect x="0" y="-95" width="380" height="54" fill="#0C447C"/>'+
'<line x1="0" y1="109" x2="380" y2="109" stroke="#FAC775" stroke-width="3" opacity=".7"/><line x1="0" y1="209" x2="380" y2="209" stroke="#85B7EB" stroke-width="4"/>';
P.o.forEach((o,i)=>{const st=carryStyle(P,i);const c=st==='carry'?'#FAC775':'#fff';const w=st==='carry'?6:st==='blk'?3:4;const op=D?.35:st==='carry'?1:st==='blk'?.6:.85;
s+='<polyline points="'+pts(o.p)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-opacity="'+op+'" stroke-linecap="round" stroke-linejoin="round"'+(st==='qb'||st==='fake'?' stroke-dasharray="8 6"':'')+'/>'});
Object.values(P.dk).forEach(k=>{const rush=k[k.length-1][1]>k[0][1];s+='<polyline points="'+pts(k)+'" fill="none" stroke="#F09595" stroke-width="'+(D?6:4)+'" stroke-linecap="round" stroke-dasharray="'+(rush?'10 7':'3 7')+'"/>'});
DEF.forEach(d=>s+='<circle cx="'+d[1]+'" cy="'+d[2]+'" r="'+(D?10:8)+'" fill="#A32D2D" stroke="#fff" stroke-width="'+(D?2:0)+'" opacity="'+(D?1:.75)+'"/>');
P.o.forEach(o=>s+='<circle cx="'+o.p[0][0]+'" cy="'+o.p[0][1]+'" r="10" fill="#185FA5" stroke="#fff" stroke-width="2" opacity="'+(D?.75:1)+'"/>');return s+'</svg>'}
const THUMB=PLAYS.map(thumb);
/* ---------- playbook mode ---------- */
let cur=0,filter='all';const SECT={run:'Runs',pass:'Passes',def:'Defense'},cat=P=>P.side==='def'?'def':P.cat;
function pbSelect(i,scroll){cur=(i+TOT)%TOT;const P=PLAYS[cur];show(P);
$('pname').textContent=P.n;$('pcat').textContent=P.side==='def'?'Defense':P.cat==='run'?'Run':'Pass';$('pform').textContent=P.side==='def'?'vs '+P.vs:P.f;$('pnum').textContent=(cur+1)+' of '+TOT;$('pdesc').textContent=P.d;
document.querySelectorAll('#grid .card').forEach(c=>c.classList.toggle('on',+c.dataset.i===cur));
try{history.replaceState(null,'','#play-'+(cur+1))}catch(e){}
if(scroll&&window.innerWidth<900)$('viewer').scrollIntoView({behavior:'smooth',block:'start'});if(!RM)start()}
function list(){let h='',last='';PLAYS.forEach((P,i)=>{const c=cat(P);if(filter!=='all'&&c!==filter)return;
if(c!==last){h+='<h3 class="sec">'+SECT[c]+'</h3>';last=c}
h+='<button class="card'+(i===cur?' on':'')+'" data-i="'+i+'">'+THUMB[i]+'<b>'+P.n+'</b><small>'+(P.side==='def'?'vs '+P.vs:P.f)+'</small></button>'});$('grid').innerHTML=h}
$('grid').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)pbSelect(+c.dataset.i,true)});
document.querySelectorAll('#pSeg button').forEach(b=>b.onclick=()=>{filter=b.dataset.f;document.querySelectorAll('#pSeg button').forEach(x=>x.classList.toggle('on',x===b));list()});
$('prev').onclick=()=>pbSelect(cur-1);$('next').onclick=()=>pbSelect(cur+1);
