const DEF=[['DE',145,196,'d'],['DT',180,196,'d'],['DT',205,196,'d'],['DE',240,196,'d'],['LB',140,165,'l'],['LB',190,158,'l'],['LB',245,165,'l'],['CB',45,182,'c'],['CB',335,182,'c'],['S',110,100,'s'],['S',275,100,'s']];
const DMIR=[3,2,1,0,6,5,4,8,7,10,9];
const dz=(j,x,y,t=.35)=>[[DEF[j][1],DEF[j][2],0],[x,y,t]];
const DEFS=[
{n:'Cover 2',vs:'Quick hitch',d:'Corners sit low in the flats while two safeties split the deep field in halves. The corner reads the hitch and drives on it.',
dk:{7:dz(7,52,176,.2),8:dz(8,330,174,.2),9:dz(9,110,40,.4),10:dz(10,270,40,.4),4:dz(4,112,150,.35),5:dz(5,190,135,.35),6:dz(6,268,150,.35)},pbu:8},
{n:'Cover 3',vs:'Slant-flat',d:'Three deep, four underneath. The weak-side linebacker drops straight into the slant’s path and jumps the throw.',
dk:{7:dz(7,50,60,.45),8:dz(8,330,60,.45),9:dz(9,85,172,.3),10:dz(10,190,50,.4),4:dz(4,100,168,.2),5:dz(5,190,140,.3),6:dz(6,268,150,.3)},int:4},
{n:'Cover 1 man',vs:'Mesh',d:'Every defender locks onto a receiver, with one safety deep and one robbing the middle. The crosser makes the catch but goes down fast.',
dk:{10:dz(10,190,40,.4),9:dz(9,175,150,.3)},dm:{7:'X',8:'Z',4:'H',6:'Y',5:'RB'}},
{n:'Cover 0 blitz',vs:'Four verticals',rel:.55,d:'No deep safety: man coverage everywhere and six rushers. The middle linebacker comes through the A gap untouched.',
dk:{5:[[190,158,0],[199,205,.12],['QB',.32]],4:[[140,165,0],[128,215,.15],[150,262,.36]]},dm:{7:'X',8:'Z',9:'H',10:'Y',6:'RB'}},
{n:'Tampa 2',vs:'Four verticals',d:'A Cover 2 look, but the middle linebacker sprints down the seam. That squeezes the throw so the safety can steal it.',
dk:{5:dz(5,200,70,.45),7:dz(7,50,170,.25),8:dz(8,330,170,.25),9:dz(9,105,30,.42),10:dz(10,285,40,.42),4:dz(4,120,150,.3),6:dz(6,262,150,.3)},int:10},
{n:'Cover 4',vs:'Dagger',d:'Four deep defenders each take a quarter. The safety reads the slot clearing out and drives on the dig.',
dk:{7:dz(7,45,80,.4),9:dz(9,140,70,.4),10:dz(10,250,85,.35),8:dz(8,335,80,.4),4:dz(4,110,155,.3),5:dz(5,190,145,.3),6:dz(6,270,150,.3)},pbu:10},
{n:'Fire zone blitz',vs:'Stick',rel:.55,d:'Five rush, six drop. The end drops into the flat while the linebacker blitzes off the edge behind him.',
dk:{3:dz(3,300,180,.3),6:[[245,165,0],[262,212,.15],['QB',.36]],7:dz(7,50,70,.4),9:dz(9,190,50,.4),8:dz(8,335,70,.4),4:dz(4,110,165,.3),5:dz(5,215,150,.3),10:dz(10,290,160,.3)}},
{n:'Corner blitz',vs:'Curl-flat',rel:.55,d:'The corner disguises, then blitzes off the blind side at the snap. The safety rotates over to take his receiver.',
dk:{7:[[45,182,0],[100,206,.12],[140,242,.22],['QB',.34]],4:dz(4,110,160,.3),5:dz(5,190,145,.3),6:dz(6,265,155,.3),8:dz(8,330,90,.4),10:dz(10,220,60,.4)},dm:{9:'X'}},
{n:'Safety blitz',vs:'Inside zone',d:'The safety walks down late and shoots the gap at the snap. Nobody blocks him and he meets the back in the backfield.',
dk:{9:[[110,100,0],[150,150,.1],[194,200,.2],['RB',.27]]}},
{n:'Line stunt',vs:'Dagger',rel:.6,d:'The tackle slants outside to drag the guard and tackle with him. The end loops inside through the gap they left.',
dk:{2:[[205,196,0],[228,212,.15],[240,222,.3]],3:[[240,196,0],[232,200,.1],[208,214,.2],[200,238,.28],['QB',.4]],4:dz(4,110,155,.3),5:dz(5,190,145,.3),6:dz(6,268,150,.3)}},
{n:'Run fit',vs:'Power right',d:'The end squeezes the pulling guard, and the linebackers scrape over the top to meet the back at the line.',
dk:{3:[[240,196,0],[228,212,.2]],6:[[245,165,0],[262,182,.2],['RB',.43]],5:[[190,158,0],[214,176,.25]]}},
{n:'QB spy',vs:'Zone read keep',d:'The middle linebacker mirrors the quarterback. When the end crashes and the QB pulls the ball, the spy is waiting.',
dk:{5:[[190,158,0],[182,178,.15],[150,205,.3],['QB',.42]]}}];
function mir(src,o){const c=JSON.parse(JSON.stringify(src));Object.assign(c,o);delete c.mir;
const fx=p=>p.map(q=>q.length===3?[380-q[0],q[1],q[2]]:[380-q[0],q[1]]);
c.o.forEach(x=>x.p=fx(x.p));if(c.dk){const d={};for(const k in c.dk)d[DMIR[k]]=fx(c.dk[k]);c.dk=d}
if(c.yac)c.yac=Array.isArray(c.yac[0])?c.yac.map(v=>[-v[0],v[1]]):[-c.yac[0],c.yac[1]];
const ol=c.o.filter(x=>x.ol).sort((a,b)=>a.p[0][0]-b.p[0][0]);ol.forEach((x,i)=>x.l=OLN[i]);return c}
function kf(k,T){if(T<=k[0][2])return[k[0][0],k[0][1]];for(let i=0;i<k.length-1;i++){if(T<=k[i+1][2]){const span=k[i+1][2]-k[i][2]||1e-9,f=(T-k[i][2])/span;return[k[i][0]+(k[i+1][0]-k[i][0])*f,k[i][1]+(k[i+1][1]-k[i][1])*f]}}const l=k[k.length-1];return[l[0],l[1]]}
const lastT=p=>p[p.length-1][2];
function finalize(src){const P=JSON.parse(JSON.stringify(src));P.dk=P.dk||{};P.dm=P.dm||{};
const idx=k=>{const i=P.o.findIndex(o=>o.k===k);if(i<0)throw new Error(P.n+': missing '+k);return i};
P.o.forEach(o=>{if(o.p[0].length===3)return;const s=o.s||0;const L=[0];for(let i=1;i<o.p.length;i++)L.push(L[i-1]+Math.hypot(o.p[i][0]-o.p[i-1][0],o.p[i][1]-o.p[i-1][1]));
const len=L[L.length-1],e=o.e??(s+len/SPD);o.p=o.p.map((q,i)=>[q[0],q[1],len?s+(e-s)*L[i]/len:s])});
for(const j in P.dk)P.dk[j]=P.dk[j].map(q=>typeof q[0]==='string'?[...kf(P.o[idx(q[0])].p,q[1]),q[1]]:q);
{const ALT={H:['H','TE','FB','Y'],Y:['Y','TE','FB','H'],X:['X'],Z:['Z'],RB:['RB','FB']},used=new Set(),dm={};for(const j in P.dm){const k=(ALT[P.dm[j]]||[P.dm[j]]).find(a=>!used.has(a)&&P.o.some(o=>o.k===a));if(k){used.add(k);dm[j]=idx(k)}}P.dm=dm}
P.qb=idx('QB');
if(P.cat==='pass'){const qi=P.qb,ti=idx(P.tgt);let c=P.rel+.15;
for(let it=0;it<4;it++){const A=kf(P.o[qi].p,P.rel),B=kf(P.o[ti].p,c);c=P.rel+Math.max(.05,Math.min(.2,Math.hypot(B[0]-A[0],B[1]-A[1])/1100))}
const A=kf(P.o[qi].p,P.rel),R=kf(P.o[ti].p,c);
if(P.int!==undefined){const j=P.int,ip=[A[0]+(R[0]-A[0])*.82,A[1]+(R[1]-A[1])*.82];const k=P.dk[j]||[[DEF[j][1],DEF[j][2],0]];
const pre=k.filter(q=>q[2]<c-.12);pre.push([ip[0],ip[1],c]);pre.push([ip[0]+(ip[0]<190?-25:25),ip[1]+70,c+.25],[ip[0]+(ip[0]<190?-40:40),ip[1]+150,c+.5]);P.dk[j]=pre;
P.b=[{w:qi,a:0,z:P.rel},{dw:j,a:c,z:c+.5}];P.fin='int'}
else if(P.pbu!==undefined){const j=P.pbu,k=P.dk[j]||[[DEF[j][1],DEF[j][2],0]];const pre=k.filter(q=>q[2]<c-.1);pre.push([R[0]+(R[0]<190?6:-6),R[1]-9,c],[R[0]+(R[0]<190?8:-8),R[1]-4,c+.15]);P.dk[j]=pre;
P.b=[{w:qi,a:0,z:P.rel},{pbu:ti,a:c,z:c+.3}];P.fin='pbu'}
else{if(P.yac){const t=P.o[ti].p,last=t[t.length-1];let tt=last[2];if(c>last[2]){t.push([last[0],last[1],c]);tt=c}let cur=[last[0],last[1]];
for(const d of(Array.isArray(P.yac[0])?P.yac:[P.yac])){const nx=[cur[0]+d[0],cur[1]+d[1]];tt+=Math.hypot(d[0],d[1])/SPD;t.push([nx[0],nx[1],tt]);cur=nx}}
P.b=[{w:qi,a:0,z:P.rel},{w:ti,a:c,z:9}]}}else P.b=P.b.map(([k,a,z])=>({w:idx(k),a,z:z??9}));
P.b[P.b.length-1].z=P.b[P.b.length-1].z??9;return P}
function simulate(P,opt={}){const game=!!opt.game,rng=opt.rng||Math.random,dt=1/240,TMAX=game?4:2.4,qb=P.qb,pass=P.cat==='pass',rel=pass?P.b[0].z:0;
const goalY=opt.goalY??-41,ownY=opt.ownY??1e9,cf=opt.cfg||{spd:1,intM:1,brk:.16};
const D=DEF.map(d=>[d[1],d[2]]),mult=DEF.map(()=>game?(.9+rng()*.2)*cf.spd:1),stun={},broke={};const bS={};
let scrSide=0,relPos=null,cj=-1,hot=0,prevO=null,dyn=null,cv=[0,-1],tk=null,fin=null,endT=null,ov=null,decided=!game||!pass||!!P.fin,cq='';const fr=[];const LE=P.b[P.b.length-1];
const offPos=(i,T)=>{const o=P.o[i],p=o.p,lt=lastT(p);if(T<=lt||o.r!=='route'||p.length<2)return kf(p,T);
const a=p[p.length-2],b=p[p.length-1];let dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const ex=Math.min(90,(T-lt)*SPD*.55);
return[Math.max(10,Math.min(370,b[0]+dx*ex)),Math.max(-1e4,b[1]+dy*ex)]};
for(let k=0;;k++){const T=k*dt;
if(!decided&&!tk&&T>=LE.a){decided=true;const R=offPos(LE.w,LE.a);let bd=1e9,bj=-1;D.forEach((q,j)=>{if(stun[j]>T)return;const d=Math.hypot(q[0]-R[0],q[1]-R[1]);if(d<bd){bd=d;bj=j}});cj=bj;const r=rng();let o='catch';
if(bd<7)o=r<.08*cf.intM?'int':r<.5?'inc':'catch';else if(bd<14)o=r<.02*cf.intM?'int':r<.27?'inc':'catch';else if(bd<22)o=r<.12?'inc':'catch';else if(r<.05)o='inc';
if(o==='int')ov={type:'int',j:bj,t:T,dur:.12+rng()*.35};else if(o==='inc'){ov={type:'inc',t:T,R};cq=bd<20?'broken up':'dropped'}}
let hold=null;const b=P.b;
if(tk)hold=tk.h;else if(ov&&T>=ov.t)hold=ov.type==='int'?{s:'d',i:ov.j}:null;
else{for(let i=0;i<b.length;i++){const e=b[i];if(T>=e.a&&T<=e.z){hold=e.pbu!==undefined?null:e.dw!==undefined?{s:'d',i:e.dw}:{s:'o',i:e.w};break}
if(i<b.length-1&&T>e.z&&T<b[i+1].a){hold=null;break}}if(T<b[0].a)hold={s:'o',i:b[0].w}}
const O=P.o.map((o,i)=>offPos(i,T));
if(game&&pass&&!P.manual&&!tk&&!hot&&T>.16&&T<P.b[0].z&&hold&&hold.i===qb&&hold.s==='o'){const q=O[qb];if(D.some((p,j)=>!(stun[j]>T)&&Math.hypot(p[0]-q[0],p[1]-q[1])<34)){hot=1;if(rng()<.6){const A=q,f0=T+.1,B=offPos(LE.w,f0);
const f=Math.max(.05,Math.min(.2,Math.hypot(B[0]-A[0],B[1]-A[1])/1100));P.b[0].z=T;LE.a=T+f;P.hotT=T}}}
if(hold&&hold.s==='o'&&!tk){const i=hold.i,lt=lastT(P.o[i].p);const qbWait=i===qb&&pass&&T<P.b[0].z;
const ca=P.b.length>1?LE.a:0,cur=O[i],threat=P.side!=='def'&&!(P.b.length>1&&i===qb)&&!qbWait&&T>ca+(P.b.length>1?.08:.3)&&DEF.some((d,j)=>{const ex=cur[0]-D[j][0],ey=cur[1]-D[j][1];return Math.hypot(ex,ey)<38&&ey>-4});
if(dyn||threat||(i===qb&&P.scr!==undefined&&T>=P.scr)||(!qbWait&&T>lt&&!(P.b.length>1&&i===qb))){if(!dyn)dyn=prevO?prevO[i].slice():O[i].slice();
let dx=0,dy=-1;if(i===qb&&P.scr!==undefined&&dyn[1]>214&&pass){if(scrSide===0){let l=0,r=0;D.forEach((p,j)=>{if(Math.hypot(p[0]-dyn[0],p[1]-dyn[1])<90){if(p[0]<dyn[0])l++;else r++}});scrSide=l<r?-1:l>r?1:(dyn[0]<190?-1:1)}
dx=scrSide;dy=-.4;DEF.forEach((d,j)=>{if(stun[j]>T)return;const ex=dyn[0]-D[j][0],ey=dyn[1]-D[j][1],dd=Math.hypot(ex,ey)||1;if(dd<55){const w=(55-dd)/55*1.7;dx+=ex/dd*w;dy+=ey/dd*w}});dy=Math.min(dy,.15);if(Math.abs(dyn[0]-190)>95)dy=-1}
else DEF.forEach((d,j)=>{if(stun[j]>T)return;const ex=dyn[0]-D[j][0],ey=dyn[1]-D[j][1],dd=Math.hypot(ex,ey);if(dd<70&&ey>-25){const w=(70-dd)/70;dx+=Math.sign(ex||1)*w*1.3}});
if(dyn[0]<30)dx+=.6;if(dyn[0]>350)dx-=.6;const L=Math.hypot(dx,dy);dx/=L;dy/=L;dyn[0]+=dx*300*dt;dyn[1]+=dy*300*dt;cv=[dx*300,dy*300];O[i]=dyn.slice()}
else if(prevO){cv=[(O[i][0]-prevO[i][0])/dt,(O[i][1]-prevO[i][1])/dt]}}
if(tk){P.o.forEach((o,i)=>{O[i]=prevO[i].slice()});O[tk.h.i]=tk.h.s==='o'?tk.pos.slice():O[tk.h.i]}
else if(fin&&prevO){P.o.forEach((o,i)=>{O[i]=prevO[i].slice()})}
let C=null;if(hold)C=hold.s==='o'?O[hold.i]:D[hold.i];
let tg=C,fl=null;
if(!hold&&!tk){if(ov&&ov.type==='inc'&&T>=ov.t){const A=kf(P.o[qb].p,rel),B=ov.R,ux=B[0]-A[0],uy=B[1]-A[1],L=Math.hypot(ux,uy)||1,f=Math.min(1,(T-ov.t)/.25);fl={g:[B[0]+ux/L*34*f,B[1]+uy/L*34*f],el:(1-f)*10+Math.sin(f*Math.PI)*8};tg=B}
else{for(let i=0;i<b.length-1;i++){if(T>b[i].z&&T<b[i+1].a){const A=b[i].w===qb&&relPos?relPos:offPos(b[i].w,b[i].z),nx=b[i+1];const B=nx.dw!==undefined?kf(P.dk[nx.dw],nx.a):offPos(nx.w??nx.pbu,nx.a);
const f=(T-b[i].z)/(nx.a-b[i].z),d=Math.hypot(B[0]-A[0],B[1]-A[1]);fl={g:[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f],el:Math.sin(f*Math.PI)*Math.min(45,d*.18)};tg=B}}
const pe=b.find(e=>e.pbu!==undefined);if(pe&&T>=pe.a){const A=kf(P.o[qb].p,rel),B=offPos(pe.pbu,pe.a);const ux=(B[0]-A[0]),uy=(B[1]-A[1]),L=Math.hypot(ux,uy);const f=Math.min(1,(T-pe.a)/.25);
fl={g:[B[0]+ux/L*34*f,B[1]+uy/L*34*f],el:(1-f)*10+Math.sin(f*Math.PI)*8};tg=fl.g}}}
const held=new Set();if(!tk&&!fin)P.o.forEach((o,i)=>{if(o.r!=='blk'||(T<=lastT(o.p)&&!(o.ol&&o.p.length===2&&T>.03)))return;if(!bS[i]){const taken=new Set(Object.values(bS).map(v=>v.j));let bj=-1,bd=75;
DEF.forEach((d,j)=>{if(o.ol&&d[3]!=='d'&&d[3]!=='l')return;const dd=Math.hypot(D[j][0]-O[i][0],D[j][1]-O[i][1])+(taken.has(j)?40:0);if(dd<(o.ol?60:75)&&dd<bd&&!(P.dk[j]&&lastT(P.dk[j])>T+.3)){bd=dd;bj=j}});bS[i]={pos:O[i].slice(),j:bj}}
const st=bS[i];if(st.j>=0){const q=D[st.j],vx=q[0]-st.pos[0],vy=q[1]-st.pos[1],dd=Math.hypot(vx,vy);if(dd>17&&dd<70){const m=Math.min(dd-17,240*dt);st.pos[0]+=vx/dd*m;st.pos[1]+=vy/dd*m}if(o.ol)st.pos[1]=Math.max(st.pos[1],pass?214:165);if(dd<23)held.add(st.j)}O[i]=st.pos.slice()});
if(tk||fin)Object.keys(bS).forEach(i=>O[i]=prevO[i].slice());
const blk=P.o.map((o,i)=>o.r==='blk'&&T<=lastT(o.p)?O[i]:null).filter(Boolean),rec=P.o.map((o,i)=>o.r==='route'?O[i]:null).filter(Boolean);
const released=!(hold&&hold.s==='o'&&hold.i===qb)||T>=(P.sc??9);const scrOn=P.scr!==undefined&&T>=P.scr&&hold&&hold.s==='o'&&hold.i===qb,qbPast=scrOn&&O[qb][1]<209;
DEF.forEach((d,j)=>{const c=D[j];if(tk||fin){if(tk&&j===tk.j){const q=tk.pos;c[0]+=(q[0]+6-c[0])*.2;c[1]+=(q[1]-4-c[1])*.2}return}
const kk=P.dk[j];if(kk&&T<=lastT(kk)){const q=kf(kk,T);c[0]=q[0];c[1]=q[1]}
else if(hold&&hold.s==='d'&&hold.i===j){if(ov){let dx=0,dy=1;O.forEach(q=>{const ex=c[0]-q[0],ey=c[1]-q[1],dd=Math.hypot(ex,ey);if(dd<60&&ey<25)dx+=Math.sign(ex||1)*(60-dd)/60*1.2});if(c[0]<30)dx+=.6;if(c[0]>350)dx-=.6;const L=Math.hypot(dx,dy);c[0]+=dx/L*270*dt;c[1]+=dy/L*270*dt}}
else if(T>=.05&&!(stun[j]>T)){const t=d[3],s=[d[1],d[2]];let to,sp;
const relJ=released||(scrOn&&(t==='d'||t==='l'||qbPast));if(!relJ){if(kk){let best=null,bd=55;rec.forEach(r=>{const dd=Math.hypot(r[0]-c[0],r[1]-c[1]);if(dd<bd){bd=dd;best=r}});to=best?[c[0]+(best[0]-c[0])*.3,c[1]+(best[1]-c[1])*.3]:c.slice();sp=60}
else if(P.dm[j]!==undefined){const m=O[P.dm[j]];to=[m[0]+(m[0]<190?9:-9),m[1]-6];sp=310}
else if(t==='d'||(P.rush&&P.rush.includes(j))){to=O[qb];sp=t==='d'?110:150}else if(t==='l'){to=pass?[s[0],s[1]-26]:[s[0]+((C||O[qb])[0]-s[0])*.35,s[1]+8];sp=120}
else{let best=null,bd=110;rec.forEach(r=>{const dd=Math.hypot(r[0]-c[0],r[1]-c[1]);if(dd<bd){bd=dd;best=r}});to=best?[best[0],best[1]-(t==='c'?22:45)]:[s[0],s[1]-(pass?20:-6)];sp=pass?300:90}}
else if(tg&&!(!pass&&t==='s'&&T<(P.b[1]?P.b[1].a:0)+.1)){const dd=Math.hypot(tg[0]-c[0],tg[1]-c[1]),lead=hold?Math.min(.22,dd/700):0;to=[tg[0]+cv[0]*lead,tg[1]+cv[1]*lead];sp={d:185,l:265,c:290,s:285}[t]}
if(to){sp*=mult[j];if(held.has(j))sp*=.07;else if(blk.some(q=>Math.hypot(q[0]-c[0],q[1]-c[1])<22))sp*=.15;const vx=to[0]-c[0],vy=to[1]-c[1],dd=Math.hypot(vx,vy);if(dd>.01){const st=Math.min(dd,sp*dt);c[0]+=vx/dd*st;c[1]+=vy/dd*st}}}
if(!tk&&!(kk&&T<=lastT(kk)))P.o.forEach((o,i)=>{if(o.r!=='blk'||(hold&&hold.s==='o'&&hold.i===i))return;const q=O[i],ex=c[0]-q[0],ey=c[1]-q[1],e=Math.hypot(ex,ey)||1;if(e<20){c[0]=q[0]+ex/e*20;c[1]=q[1]+ey/e*20}});
if(!tk&&!fin&&hold&&hold.s==='o'&&C&&!(stun[j]>T)){const caught=P.b.length>1?LE.a:0;if(Math.hypot(c[0]-C[0],c[1]-C[1])<15&&(hold.i===qb||T>caught+.03)){
if(game&&!broke[j]&&rng()<cf.brk){broke[j]=1;stun[j]=T+.3}else tk={j,h:hold,pos:C.slice(),T}}}});
if(tk&&!endT)endT=tk.T+.14;
let bp,bel=0,bsh=0;if(fl){bp=fl.g;bel=fl.el;bsh=1}else if(hold){const q=hold.s==='o'?O[hold.i]:D[hold.i];bp=[q[0]+9,q[1]-8]}else bp=[0,0];
fr.push({o:O.map(q=>[+q[0].toFixed(1),+q[1].toFixed(1)]),d:D.map(q=>[+q[0].toFixed(1),+q[1].toFixed(1)]),b:[+bp[0].toFixed(1),+(bp[1]-bel).toFixed(1),+bp[0].toFixed(1),+bp[1].toFixed(1),bsh],
h:hold?(hold.s==='o'?hold.i:-2-hold.i):-1,tk:tk?{i:tk.h.i,s:tk.h.s,j:tk.j,age:T-tk.T}:null,st:Object.keys(stun).filter(j=>stun[j]>T).map(Number)});
if(!relPos&&pass&&P.b.length>1&&T>=P.b[0].z&&prevO)relPos=prevO[qb].slice();prevO=O;
if(!fin&&!tk&&hold&&hold.s==='o'&&C){if(C[1]<goalY-7){fin='td';endT=T}else if(C[0]<5||C[0]>375){fin='oob';endT=T}}
if(!fin&&ov&&ov.type==='int'&&T>=ov.t+ov.dur){fin='int';endT=T}
if(!fin&&ov&&ov.type==='inc'&&T>=ov.t+.32){fin='inc';endT=T}
if(!fin&&P.fin==='int'&&T>=P.b[1].z){fin='int';endT=T}
if(!fin&&P.fin==='pbu'&&T>=P.b[1].z){fin='pbu';endT=T}
if(endT!==null&&T>=endT)break;if(T>=TMAX){fin=fin||'time';break}}
const lf=fr[fr.length-1],yd=n=>Math.abs(n)+' yard'+(Math.abs(n)===1?'':'s');let res='',r={};
if(tk){const q=tk.pos;const y=Math.round((209-q[1])/10);const sack=tk.h.i===qb&&pass&&tk.T<P.b[0].z+.01&&q[1]>=208;
if(q[1]>ownY){r={type:'safety',y};res='Safety'}else{r={type:sack?'sack':'tackle',y};
res=sack?'Sack · loss of '+yd(y):(y>0?(pass?'Catch, tackled · ':'Tackled · gain of ')+yd(y):y===0?'Tackled · no gain':'Tackled for a loss of '+yd(y));}}
else if(fin==='td'){r={type:'td',y:Math.round((209-goalY)/10)};res='Touchdown'}
else if(fin==='int'){const q=lf.d[ov?ov.j:P.int];r={type:'int',y:Math.round((209-q[1])/10)};res='Interception'}
else if(fin==='inc'||fin==='pbu'){r={type:'inc',y:0};res='Incomplete · '+(fin==='pbu'?'pass broken up':cq)}
else{const h=lf.h;const q=h>=0?lf.o[h]:[0,209];const y=Math.round((209-q[1])/10);r={type:fin==='oob'?'oob':'tackle',y};res=(fin==='oob'?'Out of bounds · ':'Gain of ')+yd(y)}
if((r.type==='tackle'||r.type==='oob'||r.type==='sack')&&r.y>=10&&opt.togo===undefined)res+=' · first down';
r.dj=ov?(ov.j??cj):cj;r.broke=Object.keys(broke).length;r.tj=tk?tk.j:-1;r.ci=tk?tk.h.i:(lf.h>=0?lf.h:-1);P.frames=fr;P.res=res;P.r=r;P.tackle=tk?{T:tk.T}:null;return P}
function makeSnap(oi,di,ball,togo,rng,cfg,mo){cfg=cfg||{spd:1,intM:1,brk:.16,pick:.6};const base=JSON.parse(JSON.stringify(OFF[oi])),dc=DEFS[di];
const dk=JSON.parse(JSON.stringify(dc.dk||{})),rush=[];rng=rng||Math.random;
for(const j in dk){const k=dk[j],e=k[k.length-1];if(typeof e[0]==='string'&&e[0]==='QB'&&rng()<cfg.pick){dk[j]=k.slice(0,2);rush.push(+j)}}
const P={...base,dk:{...(base.dk||{}),...dk},dm:{...(dc.dm||{})},dcall:dc.n,rush};if(mo){delete P.yac;P.rel=mo.rel;if(mo.tgt)P.tgt=mo.tgt;if(mo.scr!==undefined)P.scr=mo.scr;P.manual=1}
return simulate(finalize(P),{game:1,rng,cfg,goalY:209-(100-ball)*10,ownY:209+ball*10,togo})}
const OFF=RAW.map(r=>r.mir!==undefined?mir(RAW[r.mir],r):r);
const PLAYS=[...OFF.map(r=>simulate(finalize(r))),...DEFS.map(dp=>{const base=OFF.find(r=>r.n===dp.vs);const c=JSON.parse(JSON.stringify(base));
const P={...c,n:dp.n,d:dp.d,vs:dp.vs,side:'def',dk:{...(c.dk||{}),...dp.dk},dm:dp.dm||{},int:dp.int,pbu:dp.pbu};if(dp.rel)P.rel=dp.rel;return simulate(finalize(P))})];
if(typeof module!=='undefined')module.exports={PLAYS,DEF,DEFS,OFF,finalize,simulate,makeSnap};
