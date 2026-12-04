/* ---------- 3D renderer ---------- */
const R3=(()=>{let ok=false;try{ok=!!(window.THREE&&document.createElement('canvas').getContext('webgl'))}catch(e){}
if(!ok)return{ok:false};
const TH=THREE,W=px=>(px-190)/10,Z=py=>py/10;
const stage=$('stage');const renderer=new TH.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=TH.PCFSoftShadowMap;
const cv=renderer.domElement;cv.id='cv3';stage.insertBefore(cv,stage.firstChild);
const scene=new TH.Scene();scene.background=new TH.Color('#86afd0');scene.fog=new TH.Fog('#86afd0',70,135);
const cam=new TH.PerspectiveCamera(60,1,.5,220);
scene.add(new TH.HemisphereLight(0xeef4ff,0x34502f,.62));
const sun=new TH.DirectionalLight(0xfff4e2,.95);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-28,right:28,top:30,bottom:-30,near:5,far:120});sun.shadow.bias=-.0006;scene.add(sun,sun.target);
const fc=document.createElement('canvas');fc.width=960;fc.height=2400;const fx=fc.getContext('2d');const ftex=new TH.CanvasTexture(fc);ftex.anisotropy=renderer.capabilities.getMaxAnisotropy();
const field=new TH.Mesh(new TH.PlaneGeometry(48,120),new TH.MeshLambertMaterial({map:ftex}));field.rotation.x=-Math.PI/2;field.receiveShadow=true;scene.add(field);
const hemi=scene.children.find(o=>o.isHemisphereLight);
let STD={col:'#0C447C',alt:'#c9a227',ez:'End zone',abbr:'',dome:false,night:false,wx:''};
const stad=new TH.Group();scene.add(stad);
function crowdTex(cols){const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle='#2b3138';x.fillRect(0,0,512,64);
const pal=[...cols,...cols,'#d8d2c4','#3a3f46','#e6e6e6','#8a6a4a','#c9a27e'];for(let i=0;i<900;i++){x.fillStyle=pal[Math.floor(Math.random()*pal.length)];const px=Math.random()*512,py=Math.random()*64;x.fillRect(px,py,5,6);x.fillStyle='rgba(240,205,170,.9)';x.fillRect(px+1,py-3,3,3)}
const t=new TH.CanvasTexture(c);t.wrapS=TH.RepeatWrapping;return t}
const bc=document.createElement('canvas');bc.width=512;bc.height=192;const bx=bc.getContext('2d');const btex=new TH.CanvasTexture(bc);
function setBoard(lines){bx.fillStyle='#0b0f14';bx.fillRect(0,0,512,192);bx.strokeStyle=STD.col;bx.lineWidth=10;bx.strokeRect(5,5,502,182);bx.fillStyle='#FAC775';bx.textAlign='center';bx.textBaseline='middle';
bx.font='700 54px Barlow Condensed, Arial Narrow, sans-serif';bx.fillText(lines[0]||'',256,58);bx.fillStyle='#e8eef2';bx.font='600 36px Barlow Condensed, Arial Narrow, sans-serif';bx.fillText(lines[1]||'',256,112);bx.fillText(lines[2]||'',256,155);btex.needsUpdate=true;render()}
const board=new TH.Mesh(new TH.PlaneGeometry(16,6),new TH.MeshBasicMaterial({map:btex}));
let wxPts=null;
function setStadium(s){STD=Object.assign({col:'#0C447C',alt:'#c9a227',ez:'End zone',abbr:'',dome:false,night:false,wx:''},s||{});if(!s){STD.ez='End zone';STD.col='#0C447C'}
while(stad.children.length)stad.remove(stad.children[0]);
const tex=crowdTex([STD.col,STD.alt]),wall=new TH.MeshLambertMaterial({color:STD.dome?'#59616b':'#4a525c'});
const step=(len,h,x,z,rot,i)=>{const t=tex.clone();t.needsUpdate=true;t.repeat.set(len/9,1);const m=new TH.Mesh(new TH.BoxGeometry(len,h,2.9),[wall,wall,new TH.MeshLambertMaterial({map:t}),wall,new TH.MeshLambertMaterial({map:t}),wall]);m.position.set(x,h/2,z);m.rotation.y=rot;stad.add(m)};
for(let i=0;i<8;i++){const h=1.2+i*1.7;step(140,h,-(27+i*2.9),0,Math.PI/2,i);step(140,h,27+i*2.9,0,-Math.PI/2,i);step(58+i*5.8,h,0,-(64+i*2.9),0,i);step(58+i*5.8,h,0,64+i*2.9,Math.PI,i)}
const rim=new TH.MeshLambertMaterial({color:STD.col});for(const sx of[-1,1]){const b=new TH.Mesh(new TH.BoxGeometry(1,1.2,140),rim);b.position.set(sx*25.6,.6,0);stad.add(b)}
board.position.set(0,15,-68);stad.add(board);const post=new TH.Mesh(new TH.BoxGeometry(17,1,1),new TH.MeshLambertMaterial({color:'#20262d'}));post.position.set(0,11.6,-68.2);stad.add(post);
if(STD.dome){const roof=new TH.Mesh(new TH.BoxGeometry(110,1,190),new TH.MeshLambertMaterial({color:'#8d959e'}));roof.position.y=40;stad.add(roof);
for(let i=-4;i<=4;i++){const l=new TH.Mesh(new TH.BoxGeometry(90,.3,.6),new TH.MeshBasicMaterial({color:'#fff8e0'}));l.position.set(0,39.3,i*18);stad.add(l)}}
if(STD.night&&!STD.dome){const pm=new TH.MeshLambertMaterial({color:'#2a2f36'}),lm=new TH.MeshBasicMaterial({color:'#fffbe8'});
for(const sx of[-1,1])for(const sz of[-1,0,1]){const p=new TH.Mesh(new TH.CylinderGeometry(.35,.5,34,8),pm);p.position.set(sx*52,17,sz*55);stad.add(p);const panel=new TH.Mesh(new TH.BoxGeometry(5,3,.5),lm);panel.position.set(sx*51,34.5,sz*55);panel.rotation.y=sx*Math.PI/2;stad.add(panel)}}
const sky=STD.dome?'#3f464e':STD.night?'#0e1826':STD.wx?'#9aa6b2':'#86afd0';scene.background=new TH.Color(sky);scene.fog=new TH.Fog(sky,STD.wx?55:75,STD.wx?120:140);
hemi.intensity=STD.night?.48:STD.dome?.6:STD.wx?.55:.62;sun.intensity=STD.night?.85:STD.wx?.6:.95;sun.color.set(STD.night?'#eef3ff':'#fff4e2');
if(wxPts){scene.remove(wxPts);wxPts=null}
if(STD.wx&&!STD.dome){const n=1800,g=new TH.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*70;a[i*3+1]=Math.random()*26;a[i*3+2]=-50+Math.random()*58}
g.setAttribute('position',new TH.BufferAttribute(a,3));const snow=STD.wx==='snow';
const dc=document.createElement('canvas');dc.width=dc.height=32;const dx=dc.getContext('2d');if(snow){dx.fillStyle='#fff';dx.beginPath();dx.arc(16,16,12,0,7);dx.fill()}else{dx.strokeStyle='#e6eef7';dx.lineWidth=3;dx.beginPath();dx.moveTo(16,2);dx.lineTo(14,30);dx.stroke()}
wxPts=new TH.Points(g,new TH.PointsMaterial({map:new TH.CanvasTexture(dc),color:'#ffffff',size:snow?.3:.45,transparent:true,opacity:snow?.9:.55,depthWrite:false,alphaTest:.05}));wxPts.userData={snow};scene.add(wxPts)}}
function stepWx(){if(!wxPts)return;const a=wxPts.geometry.attributes.position,sn=wxPts.userData.snow;for(let i=0;i<a.count;i++){let y=a.getY(i)-(sn?.06:.55);if(y<0)y+=26;a.setY(i,y);if(sn)a.setX(i,a.getX(i)+Math.sin(y+i)*.01)}a.needsUpdate=true;wxPts.position.set(fxp,0,fz)}
const yel=new TH.MeshStandardMaterial({color:'#f2c230',roughness:.45});
function goalpost(){const g=new TH.Group();const cyl=(r,h,x,y,z,rz)=>{const m=new TH.Mesh(new TH.CylinderGeometry(r,r,h,10),yel);m.position.set(x,y,z);if(rz)m.rotation.z=rz;m.castShadow=true;g.add(m)};
cyl(.18,3.3,0,1.65,0);cyl(.12,6.2,0,3.3,0,Math.PI/2);cyl(.09,9,-3.05,7.8,0);cyl(.09,9,3.05,7.8,0);scene.add(g);return g}
const gpFar=goalpost(),gpNear=goalpost();
function setField(ball,togo){const ppu=20,zTop=Z(209)-(110-ball);const zc=v=>(v-zTop)*ppu,Yz=Y=>Z(209)-(Y-ball);
fx.fillStyle='#2f5f36';fx.fillRect(0,0,960,2400);
for(let k=0;k<20;k++){fx.fillStyle=k%2?'#2A6236':'#2E6B3A';fx.fillRect(100,zc(Yz(5*k+5)),760,100)}
fx.globalAlpha=.05;for(let i=0;i<2400;i+=3){fx.fillStyle=i%6?'#000':'#fff';fx.fillRect(100,i,760,1)}fx.globalAlpha=1;
fx.fillStyle=STD.col;fx.fillRect(100,zc(Yz(110)),760,200);fx.fillRect(100,zc(Yz(0)),760,200);
fx.fillStyle='rgba(181,212,244,.9)';fx.font='600 92px Barlow Condensed, Arial Narrow, sans-serif';fx.textAlign='center';fx.textBaseline='middle';
fx.fillStyle='rgba(255,255,255,.92)';fx.fillText(STD.ez,480,zc(Yz(105)));fx.save();fx.translate(480,zc(Yz(-5)));fx.rotate(Math.PI);fx.fillText(STD.ez,0,0);fx.restore();
fx.strokeStyle='rgba(255,255,255,.88)';for(let Y=0;Y<=100;Y+=5){fx.lineWidth=Y%100===0?10:4;fx.beginPath();fx.moveTo(100,zc(Yz(Y)));fx.lineTo(860,zc(Yz(Y)));fx.stroke()}
fx.lineWidth=3;for(let Y=1;Y<100;Y++){for(const x of[100,392,552,844]){fx.beginPath();fx.moveTo(x,zc(Yz(Y)));fx.lineTo(x+16,zc(Yz(Y)));fx.stroke()}}
fx.lineWidth=6;fx.strokeRect(100,zc(Yz(110)),760,2400);
fx.fillStyle='rgba(255,255,255,.82)';fx.font='600 64px Barlow Condensed, Arial Narrow, sans-serif';
for(let Y=10;Y<100;Y+=10){const n=String(Y>50?100-Y:Y);fx.fillText(n,190,zc(Yz(Y)));fx.fillText(n,770,zc(Yz(Y)))}
if(STD.abbr){fx.fillStyle=STD.col;fx.beginPath();fx.arc(480,zc(Yz(50)),64,0,7);fx.fill();fx.lineWidth=8;fx.strokeStyle=STD.alt;fx.stroke();fx.fillStyle='#fff';fx.font='700 56px Barlow Condensed, Arial Narrow, sans-serif';fx.fillText(STD.abbr,480,zc(Yz(50))+3)}
if(STD.wx==='snow'&&!STD.dome){fx.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<5000;i++)fx.fillRect(100+Math.random()*760,Math.random()*2400,3,3)}
const line=(z,c,w)=>{fx.strokeStyle=c;fx.lineWidth=w;fx.beginPath();fx.moveTo(100,zc(z));fx.lineTo(860,zc(z));fx.stroke()};
if(ball+togo<100)line(Yz(ball+togo),'#FAC775',7);line(Z(209),'#85B7EB',7);
ftex.needsUpdate=true;field.position.set(0,0,zTop+60);stad.position.set(0,0,zTop+60);gpFar.position.set(0,0,Yz(110));gpNear.position.set(0,0,Yz(-10));gpNear.rotation.y=Math.PI}
const M={};const mat=(c,r=.75,m=0)=>{const k=c+r+m;return M[k]||(M[k]=new TH.MeshStandardMaterial({color:c,roughness:r,metalness:m}))};
const cyl=(rt,rb,h,s=10)=>new TH.CylinderGeometry(rt,rb,h,s);
const G={thigh:cyl(.13,.105,.5),shin:cyl(.1,.075,.48),cleat:new TH.BoxGeometry(.17,.1,.32),hips:new TH.BoxGeometry(.5,.26,.32),
torso:cyl(.37,.27,.72,14),pads:new TH.SphereGeometry(.46,16,10),neck:cyl(.1,.11,.16),upper:cyl(.105,.09,.38),fore:cyl(.085,.07,.34),glove:new TH.SphereGeometry(.085,10,8),
helm:new TH.SphereGeometry(.29,20,16),face:new TH.SphereGeometry(.17,14,10),eye:new TH.SphereGeometry(.03,6,6),bar:cyl(.018,.018,.34,6),vbar:cyl(.018,.018,.2,6),
stripe:new TH.BoxGeometry(.07,.04,.52),num:new TH.PlaneGeometry(.4,.4),ring:new TH.TorusGeometry(.62,.07,8,28)};
const ringMat=new TH.MeshBasicMaterial({color:'#EF9F27'});const OM={open:new TH.MeshBasicMaterial({color:'#3fd19a'}),tight:new TH.MeshBasicMaterial({color:'#FAC775'}),covered:new TH.MeshBasicMaterial({color:'#F07070'})};
function lblTex(t){const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.font='600 40px Barlow, Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=8;x.strokeStyle='rgba(0,0,0,.65)';x.strokeText(t,64,32);x.fillStyle='#fff';x.fillText(t,64,32);return new TH.CanvasTexture(c)}
const LT={};const lbl=t=>LT[t]||(LT[t]=new TH.SpriteMaterial({map:lblTex(t),depthTest:false}));
const NT={};const numMat=n=>{if(NT[n])return NT[n];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='700 92px Barlow Condensed, Arial Narrow, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=8;x.strokeStyle='rgba(0,0,0,.35)';x.strokeText(n,64,68);x.fillStyle='#fff';x.fillText(n,64,68);
return NT[n]=new TH.MeshStandardMaterial({map:new TH.CanvasTexture(c),transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2})};
const NUMS={QB:[3,7,9,12,16],RB:[22,26,28,33],FB:[44,45],WR:[11,13,17,81,84,88],TE:[85,87,89],LT:[71,76],LG:[64,66],C:[55,60],RG:[65,68],RT:[72,78],DE:[91,94,97],DT:[93,95,98],LB:[50,52,54,56,58],CB:[21,24,29,31],S:[20,32,38,42]};
const LINE=new Set(['LT','LG','C','RG','RT','DE','DT']);
function player(team,skin,l,def,seed){const g=new TH.Group(),b=new TH.Group();g.add(b);b.rotation.order='YXZ';
const add=(geo,m,x,y,z,p,sh=true)=>{const o=new TH.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=sh;(p||b).add(o);return o};
const pants=mat(def?'#ece6d6':'#f4f4f4'),jer=mat(team,.8),helmM=mat(team,.28,.15),skinM=mat(skin,.7),blk=mat('#1b1b1b',.6),fm=mat('#d6dadd',.35,.4),glove=mat(def?'#1b1b1b':'#f4f4f4',.6);
const legs=[],arms=[];
for(const s of[-1,1]){const hip=new TH.Group();hip.position.set(s*.14,1,0);b.add(hip);add(G.thigh,pants,0,-.25,0,hip);const knee=new TH.Group();knee.position.y=-.5;hip.add(knee);
add(G.shin,jer,0,-.24,0,knee);add(G.cleat,blk,0,-.5,.07,knee);legs.push({hip,knee});
const sh=new TH.Group();sh.position.set(s*.47,1.7,0);b.add(sh);add(G.upper,jer,0,-.19,0,sh);const el=new TH.Group();el.position.y=-.38;sh.add(el);add(G.fore,skinM,0,-.17,0,el);add(G.glove,glove,0,-.36,0,el);arms.push({sh,el})}
add(G.hips,pants,0,1.03,0);const t=add(G.torso,jer,0,1.4,0);t.scale.z=.72;
const p=add(G.pads,jer,0,1.72,0);p.scale.set(1.18,.42,.78);add(G.neck,skinM,0,1.9,0);
const n=String(NUMS[l]?NUMS[l][seed%NUMS[l].length]:seed%90+10);add(G.num,numMat(n),0,1.42,.235,b,false);const nb=add(G.num,numMat(n),0,1.42,-.235,b,false);nb.rotation.y=Math.PI;
const hm=add(G.helm,helmM,0,2.13,-.02);hm.scale.set(1,1.04,1.12);add(G.face,skinM,0,2.07,.14).scale.set(1,1.05,.8);
add(G.eye,mat('#141414'),-.07,2.11,.3,b,false);add(G.eye,mat('#141414'),.07,2.11,.3,b,false);
for(const y of[2.03,1.96]){const r=add(G.bar,fm,0,y,.31,b,false);r.rotation.z=Math.PI/2}for(const x of[-.08,.08]){add(G.vbar,fm,x,1.99,.315,b,false)}
if(!def)add(G.stripe,mat('#ffffff',.3),0,2.43,-.02,b,false);
const ring=new TH.Mesh(G.ring,ringMat);ring.rotation.x=-Math.PI/2;ring.position.y=.04;ring.visible=false;g.add(ring);const oring=new TH.Mesh(G.ring,OM.open);oring.rotation.x=-Math.PI/2;oring.position.y=.05;oring.scale.set(1.25,1.25,1.25);oring.visible=false;g.add(oring);
const sp=new TH.Sprite(lbl(l));sp.scale.set(1.3,.65,1);sp.position.y=3;sp.renderOrder=5;g.add(sp);
scene.add(g);return{g,b,legs,arms,ring,oring,sp,yaw:def?0:Math.PI,line:LINE.has(l),qb:l==='QB',ph:(seed*1.7)%6.3}}
let offP=[],defP=[],lines=[],fz=Z(209),fxp=0;
const ballM=new TH.Mesh(new TH.SphereGeometry(.2,16,12),mat('#7A4A1F',.55));ballM.scale.set(1,1,1.65);ballM.castShadow=true;scene.add(ballM);
const sc=document.createElement('canvas');sc.width=sc.height=128;{const x=sc.getContext('2d');x.translate(64,64);x.beginPath();for(let i=0;i<20;i++){const r=i%2?22:60,a=i*Math.PI/10;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fillStyle='#FAC775';x.fill();x.lineWidth=6;x.strokeStyle='#fff';x.stroke()}
const burst=new TH.Sprite(new TH.SpriteMaterial({map:new TH.CanvasTexture(sc),transparent:true,depthTest:false}));burst.visible=false;scene.add(burst);
function clear(){[...offP,...defP].forEach(p=>scene.remove(p.g));offP=[];defP=[];lines.forEach(l=>{scene.remove(l);l.geometry.dispose()});lines=[]}
function path(pts,color,op,dash){const g=new TH.BufferGeometry().setFromPoints(pts.map(q=>new TH.Vector3(W(q[0]),.05,Z(q[1]))));
const m=dash?new TH.LineDashedMaterial({color,transparent:true,opacity:op,dashSize:.5,gapSize:.35}):new TH.LineBasicMaterial({color,transparent:true,opacity:op});
const l=new TH.Line(g,m);if(dash)l.computeLineDistances();scene.add(l);lines.push(l)}
function setPlay(P,o){clear();setField(o.ball??75,o.togo??10);
if(!o.hideRoutes){P.o.forEach((x,i)=>{const st=carryStyle(P,i);path(x.p,st==='carry'?'#FAC775':'#ffffff',st==='carry'?.95:st==='blk'?.35:.55,st==='qb'||st==='fake')});
Object.values(P.dk).forEach(k=>path(k,'#F09595',.95,true))}
const sd=o.seed||0;defP=DEF.map((d,j)=>player(o.dc,SKIN[(j*5+3+sd)%11],d[0],1,j*3+sd));offP=P.o.map((x,i)=>player(o.oc,SKIN[(i*7+1+sd)%11],x.l,0,i*5+sd));setLabels(labels);fz=Z(209);fxp=0}
function idle(ball,togo){clear();setField(ball,togo);ballM.visible=false;burst.visible=false;fz=Z(209);fxp=0;place();render()}
function setOpen(m){offP.forEach((p,i)=>{const c=m&&m[i];p.oring.visible=!!c;if(c)p.oring.material=OM[c]})}
function pickNear(cx,cy,elig){const r=cv.getBoundingClientRect();let best=-1,bd=48;elig.forEach(i=>{const p=offP[i];if(!p)return;const v=p.g.position.clone();v.y=1.1;v.project(cam);const sx=(v.x+1)/2*r.width+r.left,sy=(1-v.y)/2*r.height+r.top;const d=Math.hypot(sx-cx,sy-cy);if(d<bd){bd=d;best=i}});return best}
function setLabels(v){[...offP,...defP].forEach(p=>p.sp.visible=v)}
function pose(p,q,pq,k,defl,down,dive){p.g.position.set(W(q[0]),0,Z(q[1]));const dx=q[0]-pq[0],dz=q[1]-pq[1],sp=Math.hypot(dx,dz);
if(sp>.6)p.yaw=Math.atan2(dx,dz);else if(k<3)p.yaw=defl;p.b.rotation.y=p.yaw;
const a=Math.min(1,sp/5.5),ph=k*.42+p.ph,s=Math.sin(ph),c=Math.cos(ph);
const cr=k<14&&!p.qb?Math.max(0,1-k/14)*(p.line?1:.45):0;
p.legs.forEach((L,i)=>{const sg=i?-1:1;L.hip.rotation.x=-sg*s*a*.95-cr*1.05;L.knee.rotation.x=(.15+Math.max(0,sg*c))*a*1.25+cr*1.5});
p.arms.forEach((A,i)=>{const sg=i?-1:1;A.sh.rotation.x=sg*s*a*.9-(dive?2.4:0)-(p.line&&i?cr*1.25:0);A.el.rotation.x=-(.35+a*1.05)*(dive?.2:1);A.sh.rotation.z=(i?-1:1)*.08});
let lean=a*.26+cr*.75,y=-cr*.38;if(down){lean=Math.min(1.5,down*9);y=-Math.min(.62,down*4.2)}else if(dive){lean=1.15;y=-.4}
p.b.rotation.x=lean;p.b.position.y=y+(a>.2?Math.abs(c)*.05:0)}
function draw(f,pf,k,end,hasBall,camJump){f.o.forEach((q,i)=>{const p=offP[i];if(!p)return;const tk=f.tk,down=tk&&tk.s==='o'&&tk.i===i?Math.max(0,tk.age-.02):0;pose(p,q,pf.o[i],k,Math.PI,down,0);p.ring.visible=f.h===i});
f.d.forEach((q,j)=>{const p=defP[j];if(!p)return;const tk=f.tk,dive=(tk&&tk.j===j&&tk.age>.04)||(f.st&&f.st.includes(j));pose(p,q,pf.d[j],k,0,0,dive);p.ring.visible=f.h===-2-j});
let gx=null,gz=null;const b=f.b;if(f.h===-1&&b[0]===0&&b[1]===0){ballM.visible=false}else{ballM.visible=true;
if(f.h>=0||f.h<=-2){const c=f.h>=0?f.o[f.h]:f.d[-2-f.h],p=f.h>=0?offP[f.h]:defP[-2-f.h];const yw=p?p.yaw:0;gx=W(c[0])+Math.sin(yw)*.32+Math.cos(yw)*.3;gz=Z(c[1])+Math.cos(yw)*.32-Math.sin(yw)*.3;
const lying=f.tk&&f.tk.s==='o'&&f.tk.i===f.h&&f.tk.age>.05;ballM.position.set(gx,lying?.35:1.2,gz);ballM.rotation.set(0,yw,0)}
else{gx=W(b[2]);gz=Z(b[3]);const el=(b[3]-b[1])/10;ballM.position.set(gx,1.6+el*.9,gz);ballM.rotation.set(-.3,0,0)}}
const tk=f.tk;if(tk&&tk.age<.3){const c=tk.s==='o'?f.o[tk.i]:f.d[tk.i];burst.visible=true;burst.position.set(W(c[0]),1.5,Z(c[1]));const s=1+tk.age*7;burst.scale.set(s,s,1);burst.material.opacity=1-tk.age/.3}else burst.visible=false;
if(gz!==null){const tz=Math.min(gz,Z(209)+2),tx=gx*.35;fz=camJump?tz:fz+(tz-fz)*.08;fxp=camJump?tx:fxp+(tx-fxp)*.08}place();render()}
function place(){cam.position.set(fxp,18,fz+21.5);cam.lookAt(fxp,0,fz-10);sun.position.set(fxp-18,42,fz+14);sun.target.position.set(fxp,0,fz-6)}
function resize(){const w=stage.clientWidth||380,h=Math.round(w*1.05);renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();render()}
function render(){stepWx();renderer.render(scene,cam)}
new ResizeObserver(resize).observe(stage);resize();
setStadium(null);setBoard(['Call the play','','']);
return{ok:true,setPlay,draw,idle,setLabels,render,setStadium,setBoard,setOpen,pickNear}})();
let use3D=R3.ok;
function applyView(){const s=$('stage');s.classList.toggle('d3',use3D);$('v3d').textContent=use3D?'2D':'3D';$('v3d').setAttribute('aria-label',use3D?'Switch to flat 2D view':'Switch to 3D view')}
