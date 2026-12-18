/* ---------- teams, levels, season ---------- */
const TEAMS=[
['Buffalo','Blizzard','BUF','#1E4FA8','#9FC3E7','A'],['Baltimore','Ironclads','BAL','#3B2A6B','#9A8BD0','A'],['Kansas City','Plainsmen','KC','#B3261E','#E3A33B','A'],['Miami','Riptide','MIA','#0E8C8C','#F08A4B','A'],
['Pittsburgh','Forge','PIT','#2B2B2B','#E8B923','A'],['New York','Skyline','NY','#1F3A68','#8AA4C8','A'],['Boston','Minutemen','BOS','#7A1F2B','#C9B37E','A'],
['San Francisco','Fog','SF','#5F6F80','#E0A84B','P'],['Detroit','Motors','DET','#1572B6','#B0B7BC','P'],['Philadelphia','Liberty','PHI','#4A1942','#A5ACAF','P'],['Green Bay','Lumberjacks','GB','#6E3B1F','#F2C14E','P'],
['Seattle','Orcas','SEA','#12263A','#5AA0A8','P'],['Dallas','Wranglers','DAL','#8C6D46','#1D3557','P'],['Los Angeles','Stars','LA','#C9970F','#4B2E83','P']
].map((t,i)=>({c:t[0],n:t[1],a:t[2],col:t[3],alt:t[4],conf:t[5],seed:i%7+1,r:[93,90,88,87,85,83,81][i%7]}));
const CONF={A:'Atlantic Conference',P:'Pacific Conference'};
const STAD={BUF:['Lakeshore Field',0,'snow',.55],BAL:['Harbor Point Stadium',0,'rain',.2],KC:['Prairie Park',0,'snow',.25],MIA:['Coral Bay Stadium',0,'rain',.15],PIT:['Ironworks Field',0,'snow',.45],NY:['Skyline Stadium',0,'snow',.3],BOS:['Harborview Field',0,'snow',.45],
SF:['Bayfront Stadium',0,'rain',.2],DET:['Motor City Dome',1,'',0],PHI:['Independence Field',0,'snow',.3],GB:['Northwoods Field',0,'snow',.6],SEA:['Sound Stadium',0,'rain',.55],DAL:['Lone Star Dome',1,'',0],LA:['Starlight Stadium',0,'',0]};
function makeStadium(home){if(home<0)return{name:'Championship Stadium',city:'a neutral site',home:-1,dome:false,night:true,wx:''};
const t=TEAMS[home],s=STAD[t.a];const wx=!s[1]&&Math.random()<s[3]?s[2]:'';return{name:s[0],city:t.c,home,dome:!!s[1],night:t.a==='LA'||(!s[1]&&Math.random()<.4),wx}}
function r3Stadium(st){if(!R3.ok)return;const h=st&&st.home>=0?TEAMS[st.home]:null;
R3.setStadium({col:h?h.col:'#1d2f4f',alt:h?h.alt:'#c9a227',ez:h?h.n:'Championship',abbr:h?h.a:'',dome:st?st.dome:false,night:st?st.night:false,wx:st?st.wx:''})}
const FN=['Marcus','Tavon','Darnell','Keegan','Rhett','Malik','Quincy','Dorian','Elias','Jaylen','Bryce','Cole','Desmond','Isaiah','Kendrick','Luca','Mateo','Nolan','Omar','Pierce','Reggie','Silas','Trey','Ulysses','Victor','Wes','Xavier','Zeke','Andre','Bennett','Cyrus','Damon','Emeka','Felix','Grady','Hollis','Ivan','Jonah','Kai','Leon'];
const LN=['Okafor','Delgado','Whitfield','Barnes','Cortez','Lindqvist','Mercer','Adebayo','Holloway','Pruitt','Vance','Castellano','Abernathy','Nwosu','Fairbanks','Kowalski','Ridley','Santos','Thibodeaux','Underwood','Varga','Westbrook','Yates','Zamora','Beaumont','Calloway','Dunleavy','Esposito','Fontaine','Garvey','Haddad','Iverson','Jessup','Kincaid','Larkin','Marchetti','Navarro','Oduya','Pendleton','Quarles','Rasmussen','Stroud','Tolliver','Ashby','Brannigan','Coulter','Driscoll','Ellery','Faulk','Gentry'];
const hsh=(a,b)=>{let h=(a*2654435761+b*40503)>>>0;h^=h>>>13;h=Math.imul(h,1274126177)>>>0;return(h^(h>>>16))>>>0};
const slot=k=>({QB:1,RB:2,FB:3,TE:4,X:5,Z:6,H:7,Y:8,OL0:9,OL1:10,OL2:11,OL3:12,OL4:13})[k]||14;
const ROS={};function roster(ti){if(ROS[ti])return ROS[ti];const used=new Set(),r={};for(let s=1;s<45;s++){const h=hsh(ti+3,s+11);let k=0,f,l;do{f=FN[(h+k*7)%FN.length];l=LN[((h>>>8)+k*13)%LN.length];k++}while(used.has(l)&&k<80);used.add(l);r[s]=f+' '+l}return ROS[ti]=r}
const pname=(ti,s)=>roster(ti)[s];
const oName=(ti,k)=>pname(ti,slot(k)),dName=(ti,j)=>pname(ti,30+j);
const pk=a=>a[Math.floor(Math.random()*a.length)];
function commentary(P,c){const r=P.r,ot=c.ot,dt=c.dt,O=TEAMS[ot],D=TEAMS[dt],q=oName(ot,'QB'),pass=P.cat==='pass';
const last=P.b[P.b.length-1],rec=pass&&last.w!==undefined?oName(ot,P.o[last.w].k):null;const car=r.ci>=0?oName(ot,P.o[r.ci].k):null,caught=pass&&r.ci>=0&&r.ci!==P.qb;
const tk=r.tj>=0?dName(dt,r.tj):null,dj=r.dj>=0?dName(dt,r.dj):null,y=r.y,ya=Math.abs(y);let a='',b='';
if(r.type==='td')a=caught?pk([q+' fires to '+car+'... touchdown! '+y+' yards.',car+' hauls it in and takes it the distance. Touchdown, '+O.n+'!']):pk([car+' takes it in! A '+y+'-yard touchdown run.',car+' finds the seam and he is gone. Touchdown!']);
else if(r.type==='sack')a=pk([tk+' gets home! '+q+' goes down for a loss of '+ya+'.',q+' has nowhere to go and '+tk+' drops him. Sack.']);
else if(r.type==='int')a=pk(['Picked off! '+dj+' jumps the route and the '+D.n+' take over.','Intercepted by '+dj+'! '+q+' never saw him.']);
else if(P.throwAway)a=q+' has nothing open and throws it away.';
else if(P.scr!==undefined&&r.ci===P.qb&&r.type!=='sack')a=y>0?pk([q+' scrambles for '+y+'!',q+' escapes the pocket and picks up '+y+'.']):q+' tries to scramble but '+(tk||'the defense')+' runs him down.';else if(r.type==='inc')a=/drop/.test(P.res)?q+' puts it right on '+rec+' and he drops it.':pk([q+' looks for '+rec+'... broken up by '+dj+'.',dj+' gets a hand in there. Incomplete.']);
else if(r.type==='safety')a=car+' is dragged down in the end zone. That is a safety.';
else if(r.type==='oob')a=car+' picks up '+y+' and gets out of bounds.';
else if(caught)a=y>=15?pk([q+' connects with '+car+'! '+y+' yards before '+tk+' brings him down.',car+' makes the grab and turns it upfield for '+y+'.']):q+' hits '+car+' for '+y+'. '+(tk?tk+' makes the tackle.':'');
else if(r.ci===P.qb&&!pass)a=q+' keeps it'+(y>0?' and picks up '+y+'.':'. '+tk+' is right there.');
else a=y>=15?car+' breaks into the open! '+y+' yards before '+tk+' drags him down.':y>0?car+' carries for '+y+'. '+tk+' makes the stop.':y===0?car+' is stuffed at the line by '+tk+'.':tk+' meets '+car+' in the backfield. A loss of '+ya+'.';
const BL=[3,6,7,9],RD=[8,10,11],gain=['tackle','oob','td'].includes(r.type);
if(r.broke&&gain&&y>3)b='He shook off a tackle there. That is effort.';
else if(r.type==='sack'&&BL.includes(c.di))b='They brought the pressure and nobody picked it up.';
else if(P.throwAway)b='Smart decision. Live to play another down.';else if(P.scr!==undefined&&r.ci===P.qb&&gain&&y>=5)b='Nothing open downfield, so he used his legs. That is a weapon.';else if(P.scr!==undefined&&r.type==='sack')b='He tried to escape, but the pressure got there first.';else if(r.type==='int')b='You cannot throw into that coverage. Big momentum swing.';
else if(r.type==='td')b=pk(['What a call. The '+O.n+' had them right where they wanted them.','The crowd here at '+c.st.name+' is on its feet.']);
else if(gain&&c.down===3&&y>=c.togo)b='Huge conversion on third down. That keeps the drive alive.';
else if(gain&&y>=20)b='That is a chunk play, and it flips the field.';
else if(!pass&&RD.includes(c.di)&&y<=1)b='The '+D.n+' sold out to stop the run, and it worked.';
else if(pass&&gain&&RD.includes(c.di)&&y>=8)b='The '+D.n+' were loaded up for the run. That play-action caught them.';
else if(gain&&BL.includes(c.di)&&y>=8)b='They blitzed and the ball got out quick. That beats pressure every time.';
else if(c.st.wx==='snow'&&Math.random()<.35)b='Footing is tricky out here in the snow.';
else if(c.st.wx==='rain'&&Math.random()<.35)b='Wet ball tonight. Ball security is everything.';
else if(gain&&c.ball+y>=80&&c.ball<80)b='And now the '+O.n+' are in the red zone.';
else if(!gain||y<=0)b=pk(['Credit the defense on that one.','That one goes to the '+D.n+'.','They will need a better call next down.']);
else b=pk(['Good execution up front.','Nothing fancy, just sound football.','The '+D.n+' will want that one back.','They are moving the chains with that kind of play.','You can see the plan taking shape.']);
return[a,b]}
let voiceOn=false;
function say(t,pitch){if(!voiceOn)return;try{const u=new SpeechSynthesisUtterance(t);u.rate=1.08;u.pitch=pitch||1;speechSynthesis.speak(u)}catch(e){}}
function booth(a,b,speak){$('pbp').textContent=a||'';$('clr').textContent=b||'';if(speak){try{speechSynthesis.cancel()}catch(e){}say(a,1);if(b)say(b,.82)}}
$('voice').onclick=e=>{voiceOn=!voiceOn;e.currentTarget.setAttribute('aria-pressed',voiceOn);e.currentTarget.textContent=voiceOn?'Voice on':'Voice off';if(!voiceOn){try{speechSynthesis.cancel()}catch(err){}}else say('Announcers are live.',1)};
if(!('speechSynthesis' in window))$('voice').hidden=true;

const LVL=[['Rookie','Defenders are slow, tackles break easily and the computer calls plays at random.'],['Pro','A fair fight. The computer sometimes reads your tendencies.'],['All-Pro','Faster defenders, tighter coverage and a computer that often guesses your call.'],['Legend','Elite speed everywhere. The computer reads your call half the time.']];
const RND=['Wild Card','Divisional','Conference','Championship'];
const L3=(a,s)=>{const i=Math.min(2,Math.floor(s)),f=s-i;return a[i]+(a[i+1]-a[i])*f};
const cfgO=s=>({spd:L3([.88,.97,1.03,1.08],s),pick:L3([.65,.55,.45,.35],s),intM:L3([.5,.9,1.2,1.5],s),brk:L3([.24,.17,.12,.08],s)});
const cfgD=s=>({spd:L3([1.08,1.02,.97,.92],s),pick:L3([.3,.4,.5,.6],s),intM:L3([1.6,1.2,.95,.75],s),brk:L3([.08,.12,.16,.22],s)});
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),cdist=(a,b)=>{const x=hx(a),y=hx(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let SET={mode:'po',team:-1,opp:-1,lvl:1},SZ=null;
/* ---------- game state ---------- */
const NOFF=OFF.length;let GM,gFilter='run',busy=false;
const ord=n=>n>4?'4th':['1st','2nd','3rd','4th'][n-1];
const clk=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const TY=()=>TEAMS[GM.ty],TC=()=>TEAMS[GM.tc],tm=p=>p==='you'?TY():TC(),nm=p=>tm(p).n,other=p=>p==='you'?'cpu':'you';
function startGame(ty,tc,lvl,po){const a=TEAMS[ty],b=TEAMS[tc];const s=Math.max(0,Math.min(3,lvl+(b.r-87)/10));
const home=po&&SZ&&SZ.round===3?-1:po&&SZ?(umatch()?umatch().a:ty):ty;const std=makeStadium(home);
GM={std,you:0,cpu:0,q:1,qlen:+$('qlen').value,clock:+$('qlen').value,poss:'you',ball:25,down:1,togo:10,over:false,recv2:'cpu',ty,tc,s,lvl,po,
cy:a.col,cc:cdist(a.col,b.col)<110?b.alt:b.col};
$('log').innerHTML='';busy=false;GM.log=[];teamLook();
$('gRes').textContent=(po?SZ.title+': ':'')+a.c+' '+a.n+' vs '+b.c+' '+b.n+'. You receive the opening kickoff.';
logL('Kickoff','The '+a.n+' start at their 25.');r3Stadium(std);const wx=std.dome?'Perfect conditions under the dome.':std.wx==='snow'?'Snow is coming down.':std.wx==='rain'?'Rain is falling.':std.night?'A clear night under the lights.':'A clear afternoon.';
booth('Welcome to '+std.name+(std.home>=0?' in '+std.city:'')+'. '+wx,(po?SZ.title+'. ':'')+'The '+b.c+' '+b.n+' visit the '+a.c+' '+a.n.replace(/^/,'')+'.',true);view('play');render();showIdle()}
function spot(){const b=GM.ball,side=b<50?GM.poss:other(GM.poss);if(b===50)return'midfield';return tm(side).a+' '+(b<50?b:100-b)}
function render(){if(!GM)return;save();{const mb=$('manualBtn');mb.setAttribute('aria-pressed',manualOn());mb.textContent=manualOn()?'You throw: on':'You throw: off'}if(R3.ok)R3.setBoard([TY().a+' '+GM.you+'   '+TC().a+' '+GM.cpu,GM.over?'Final':(GM.q>4?'OT':'Q'+GM.q)+'  '+clk(GM.clock),GM.over?'':ord(GM.down)+' & '+(GM.ball+GM.togo>=100?'goal':GM.togo)]);$('sYou').textContent=GM.you;$('sCpu').textContent=GM.cpu;$('pYou').classList.toggle('on',GM.poss==='you'&&!GM.over);$('pCpu').classList.toggle('on',GM.poss==='cpu'&&!GM.over);
$('sQ').textContent=GM.over?'Final'+(GM.q>4?' · OT':''):(GM.q>4?'OT':'Q'+GM.q)+' · '+clk(GM.clock);$('sDD').textContent=GM.over?'':ord(GM.down)+' & '+(GM.ball+GM.togo>=100?'goal':GM.togo);$('sBall').textContent=GM.over?'':'Ball on '+spot();
const off=GM.poss==='you';$('callH').textContent=GM.over?'Game over':off?'Call your play':'Call your defense';
$('gSeg').hidden=!off||GM.over;const sp=$('special');sp.innerHTML='';
if(off&&GM.down===4&&!GM.over){const fd=100-GM.ball+17;sp.innerHTML='<button id="bPunt">Punt</button>'+(fd<=62?'<button id="bFG">Field goal · '+fd+' yards ('+Math.round(fgP(fd)*100)+'%)</button>':'')+'<span style="align-self:center;color:var(--mute);font-size:14px">or pick a play to go for it</span>';
$('bPunt').onclick=()=>!busy&&punt('you');if($('bFG'))$('bFG').onclick=()=>!busy&&fieldGoal('you')}
let h='';if(!GM.over){if(off){OFF.forEach((r,i)=>{if(PLAYS[i].cat!==gFilter)return;h+='<button class="card" data-o="'+i+'">'+THUMB[i]+'<b>'+r.n+'</b><small>'+r.f+'</small></button>'})}
else DEFS.forEach((d,k)=>{h+='<button class="card" data-d="'+k+'">'+THUMB[NOFF+k]+'<b>'+d.n+'</b><small>'+TAGS[k]+'</small></button>'})}
$('callGrid').innerHTML=h;$('callGrid').classList.toggle('busy',busy);
$('overBox').hidden=!GM.over;if(GM.over)overScreen()}
function overScreen(){const won=GM.you>GM.cpu,a=TY(),b=TC();const hi=Math.max(GM.you,GM.cpu),lo=Math.min(GM.you,GM.cpu);
$('overH').textContent=(won?'The '+a.n+' win ':GM.you<GM.cpu?'The '+b.n+' win ':'Tie game, ')+hi+'–'+lo;let p='',btn='';
if(GM.po){if(won){p=SZ.round===3?'Champions. The '+a.c+' '+a.n+' win the title.':'You advance past the '+RND[SZ.round]+' round.';btn=SZ.round===3?'<button id="ovB">View bracket</button>':'<button id="ovB" class="primary">Continue to bracket</button>'}
else{p='Your season ends in the '+RND[SZ.round]+' round.';btn='<button id="ovB" class="primary">See how it ends</button>'}}
else{p='Exhibition finished.';btn='<button id="ovB" class="primary">Play again</button><button id="ovS">Change teams</button>'}
$('overP').textContent=p;$('overBtns').innerHTML=btn;
$('ovB').onclick=()=>{if(GM.po){recordUser();view('bracket')}else startGame(GM.ty,GM.tc,GM.lvl,false)};if($('ovS'))$('ovS').onclick=()=>view('setup')}
const TAGS=['Zone coverage','Zone coverage','Man coverage','All-out blitz','Zone coverage','Zone coverage','Zone blitz','Blitz','Run blitz','Line stunt','Run defense','Run defense'];
function fgP(d){return d<=33?.95:d<=43?.86:d<=50?.72:d<=55?.52:d<=62?.28:0}
function logL(a,b,nosave){if(GM&&!nosave){GM.log=GM.log||[];GM.log.push([a,b]);if(GM.log.length>80)GM.log.shift()}const li=document.createElement('li');const bb=document.createElement('b');bb.textContent=a;li.append(bb,' · '+b);$('log').prepend(li)}
function showIdle(){idleNow=true;$('ban3').classList.remove('show');drawTurf(GM.ball,GM.ball+GM.togo>=100?100-GM.ball:GM.togo);if(R3.ok)R3.idle(GM.ball,GM.ball+GM.togo>=100?100-GM.ball:GM.togo);$('routes').innerHTML='';$('def').innerHTML='';$('off').innerHTML='';$('ball').setAttribute('opacity',0);$('shadow').setAttribute('opacity',0);$('burst').setAttribute('opacity',0);$('ban').setAttribute('opacity',0);$('world').setAttribute('transform','');
if(!GM.over&&GM.poss==='cpu'&&GM.down===4)cpuFourth()}
function suddenDeath(){if(GM.q===5&&GM.you!==GM.cpu){GM.over=true;return true}return false}
function tickClock(s){if(GM.over)return;GM.clock-=s;if(GM.clock>0)return;GM.q++;
if(GM.q===3){GM.clock=GM.qlen;kick(GM.recv2,'Halftime. ');return}
if(GM.q===5){if(GM.po&&GM.you===GM.cpu){GM.clock=180;const r=Math.random()<.5?'you':'cpu';kick(r,'Overtime, sudden death. ');return}GM.over=true;GM.clock=0;GM.q=4;return}
if(GM.q>5){GM.over=true;GM.clock=0;if(GM.you===GM.cpu){const w=Math.random()<.5?'you':'cpu';GM[w]+=3;logL('Overtime','Still tied, so a final field goal decides it for the '+nm(w)+'.')}return}
GM.clock=GM.qlen;logL('End of Q'+(GM.q-1),'Teams switch ends.')}
function kick(to,pre){GM.poss=to;GM.ball=25;GM.down=1;GM.togo=10;logL('Kickoff',(pre||'')+'The '+nm(to)+' start at their 25.')}
function turnover(nb){GM.poss=other(GM.poss);GM.ball=Math.max(1,Math.min(99,nb));GM.down=1;GM.togo=Math.min(10,100-GM.ball)}
function punt(who){const b=GM.ball,net=Math.round(34+Math.random()*14),land=b+net;let msg;
if(land>=100){turnover(20);msg='The '+nm(who)+' punt into the end zone. Touchback.'}else{turnover(100-land);msg='The '+nm(who)+' punt '+net+' yards.'}
logL('Punt',msg);$('gRes').textContent=msg;tickClock(8);render();showIdle()}
function fieldGoal(who){const d=100-GM.ball+17,ok=Math.random()<fgP(d);let msg;
if(ok){GM[who]+=3;msg='The '+nm(who)+' make a '+d+'-yard field goal.';if(!suddenDeath()){kick(other(who));tickClock(6)}}else{msg='The '+nm(who)+' miss from '+d+' yards.';turnover(Math.max(20,100-(GM.ball-7)));tickClock(6)}
logL('Field goal',msg);$('gRes').textContent=msg;render();showIdle()}
function cpuFourth(){const d=100-GM.ball+17;setTimeout(()=>{if(GM.over||GM.poss!=='cpu'||GM.down!==4)return;
const behind=GM.cpu<GM.you&&GM.q>=4&&GM.clock<90;
if(d<=50&&!(behind&&GM.you-GM.cpu>3))fieldGoal('cpu');else if(behind||(GM.togo<=2&&GM.ball>=40)||(GM.togo<=4&&GM.ball>=62)){$('gRes').textContent='4th and '+GM.togo+': the '+nm('cpu')+' are going for it.'}else punt('cpu')},600)}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const smart=()=>[0,.2,.35,.5][GM.lvl];
const RUNS=OFF.map((r,i)=>i).filter(i=>PLAYS[i].cat==='run'),PASSES=OFF.map((r,i)=>i).filter(i=>PLAYS[i].cat==='pass');
const byName=n=>OFF.findIndex(r=>r.n===n);
const QUICK=['Slant-flat','Stick','Quick hitch','Quick out','Bubble screen','RB screen'].map(byName),DEEP=['Smash','Play-action post','Four verticals','Dagger','Play-action boot'].map(byName);
const COVER=[0,1,2,4,5],BLITZ=[3,6,7,9],RUND=[8,10,11];
function cpuOffense(di){if(Math.random()<smart()){if(BLITZ.includes(di))return pick(QUICK);if(RUND.includes(di))return pick(DEEP);return pick(RUNS)}
const sneak=byName('QB sneak'),short=GM.togo<=2,long=GM.togo>=8;let i=Math.random()<(short?.3:long?.75:.5)?pick(PASSES):pick(RUNS);if(i===sneak&&GM.togo>2)i=pick(RUNS.filter(x=>x!==sneak));return i}
function cpuDefense(oi){if(Math.random()<smart())return PLAYS[oi].cat==='run'?pick(RUND):(Math.random()<.6?pick(COVER):pick(BLITZ));
const r=Math.random();if(GM.togo<=3)return r<.5?pick(RUND):r<.8?pick(BLITZ):pick(COVER);if(GM.down===3&&GM.togo>=7)return r<.55?pick(COVER):pick(BLITZ);return r<.5?pick(COVER):r<.75?pick(BLITZ):pick(RUND)}
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let READ=null;const manualOn=()=>GM&&GM.manual!==false;
function curFrame(){return VP.frames[Math.min(NF(),Math.round(T*NF()))]}
function openness(f){if(!READ||READ.done)return null;const m={};READ.elig.forEach(i=>{const q=f.o[i];let d=1e9;f.d.forEach(p=>{const x=Math.hypot(p[0]-q[0],p[1]-q[1]);if(x<d)d=x});m[i]=d>26?'open':d>14?'tight':'covered'});READ.last=m;return m}
const PLBL={X:'WR',Z:'WR',H:'Slot',Y:'Slot',TE:'TE',RB:'RB',FB:'FB'};
function showThrow(P){const h='<button data-i="-2" class="scr" id="scrBtn">Scramble <kbd>S</kbd></button>'+READ.elig.map((i,n)=>{const k=P.o[i].k,nm=oName(GM.ty,k).split(' ').pop();return'<button data-i="'+i+'"><i class="od"></i>'+(PLBL[k]||P.o[i].l)+' '+esc(nm)+(n<9?' <kbd>'+(n+1)+'</kbd>':'')+'</button>'}).join('')+'<button data-i="-1" class="away">Throw it away <kbd>A</kbd></button>';
$('tbBtns').innerHTML=h;$('throwBar').hidden=false;$('skip').hidden=true}
function hideThrow(){$('throwBar').hidden=true;$('skip').hidden=VIEW!=='play'?true:false;openFn=null;rateF=()=>1;tickHook=null;if(use3D)R3.setOpen(null)}
function readTick(){if(!READ||READ.done)return;const f=curFrame();if(f.tk||f.h!==READ.qb){READ.done=true;hideThrow();return}
if(READ.scr!==undefined&&f.o[READ.qb][1]<209){READ.done=true;hideThrow();booth(oName(GM.ty,'QB')+' is past the line. He has to keep running.','',false);return}
const m=READ.last||{};document.querySelectorAll('#tbBtns button[data-i]').forEach(b=>{const i=+b.dataset.i;if(i<0)return;b.dataset.o=m[i]||''});
if(simT>=1.25&&READ.scr===undefined)throwAway()}
function doScramble(){if(!READ||READ.done||READ.scr!==undefined)return;const f=curFrame();if(f.tk||f.h!==READ.qb)return;const t=Math.max(.06,simT);READ.scr=t;
const P2=makeSnap(READ.oi,READ.di,READ.ball,READ.togo0,mulberry(READ.seed),READ.cfg,{rel:9,scr:t});P2.diIdx=READ.di;VP=P2;simT=t;T=simT/endT();
$('bantx').textContent=P2.res;$('ban3').textContent=P2.res;const sb=$('scrBtn');if(sb){sb.disabled=true;sb.textContent='Scrambling…'}
booth(oName(GM.ty,'QB')+' tucks it and takes off! You can still throw until he crosses the line.','',false)}
function doThrow(i){if(!READ||READ.done)return;if(i===-2)return doScramble();if(i<0)return throwAway();const f=curFrame();if(f.tk||f.h!==READ.qb)return;const t=Math.max(.12,simT);READ.done=true;hideThrow();
const P2=makeSnap(READ.oi,READ.di,READ.ball,READ.togo0,mulberry(READ.seed),READ.cfg,{rel:t,tgt:VP.o[i].k,scr:READ.scr});P2.diIdx=READ.di;VP=P2;simT=t;T=simT/endT();
$('bantx').textContent=P2.res;$('ban3').textContent=P2.res;booth(oName(GM.ty,'QB')+(READ.scr!==undefined?' throws on the run for ':' lets it fly for ')+oName(GM.ty,P2.o[i].k)+'…','',false)}
document.addEventListener('keydown',e=>{if(!READ||READ.done||e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;const k=e.key.toLowerCase();
if(k==='s'){e.preventDefault();doScramble()}else if(k==='a'){e.preventDefault();throwAway()}else if(/^[1-9]$/.test(k)){const i=READ.elig[+k-1];if(i!==undefined){e.preventDefault();doThrow(i)}}});
function throwAway(){if(!READ||READ.done)return;READ.done=true;hideThrow();stop();VP.r={type:'inc',y:0,dj:-1,broke:0,tj:-1,ci:-1};VP.res='Incomplete · thrown away';VP.throwAway=1;
$('bantx').textContent=VP.res;$('ban3').textContent=VP.res;$('ban').setAttribute('opacity',1);$('ban3').classList.add('show');const f=onDone;onDone=null;if(f)setTimeout(f,900)}
$('tbBtns').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)doThrow(+b.dataset.i)});
$('stage').addEventListener('pointerdown',e=>{if(!READ||READ.done)return;let i=-1;
if(use3D)i=R3.pickNear(e.clientX,e.clientY,READ.elig);else{let bd=40;READ.elig.forEach(j=>{const r=offT[j].g.getBoundingClientRect();const d=Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY);if(d<bd){bd=d;i=j}})}
if(i>=0){e.preventDefault();doThrow(i)}});
$('manualBtn').onclick=e=>{if(!GM)return;GM.manual=!manualOn();e.currentTarget.setAttribute('aria-pressed',manualOn());e.currentTarget.textContent=manualOn()?'You throw: on':'You throw: off';save()};
function snap(oi,di){if(busy||GM.over)return;busy=true;render();const youOff=GM.poss==='you';
const manual=youOff&&PLAYS[oi].cat==='pass'&&manualOn()&&!RM,seed=(Math.random()*2147483647)|0,cfg=youOff?cfgO(GM.s):cfgD(GM.s);
const P=manual?makeSnap(oi,di,GM.ball,GM.togo,mulberry(seed),cfg,{rel:9}):makeSnap(oi,di,GM.ball,GM.togo,Math.random,cfg);P.diIdx=di;
READ=manual?{oi,di,seed,cfg,ball:GM.ball,togo0:GM.togo,qb:P.qb,elig:P.o.map((o,i)=>o.r==='route'?i:-1).filter(i=>i>=0),done:false}:null;const ball=GM.ball,togo=GM.ball+GM.togo>=100?100-GM.ball:GM.togo;
const a=TY().a,b=TC().a,call=youOff?a+': '+OFF[oi].n+' · '+b+': '+DEFS[di].n:b+': '+OFF[oi].n+' · '+a+': '+DEFS[di].n;
booth(ord(GM.down)+' and '+(GM.ball+GM.togo>=100?'goal':GM.togo)+' from the '+spot()+'. The '+tm(GM.poss).n+' come out in '+OFF[oi].f.toLowerCase()+'.','',false);
$('gRes').innerHTML='';const s1=document.createElement('span');s1.textContent='Snap…';const sm=document.createElement('small');sm.textContent=call;$('gRes').append(s1,sm);
show(P,{ball,togo,oc:youOff?GM.cy:GM.cc,dc:youOff?GM.cc:GM.cy,hideRoutes:!youOff,seed:youOff?0:5,banner:P.res,done:()=>{const fp=VP;if(READ){READ.done=true;hideThrow();READ=null}finish(fp,call)}});
if(manual){showThrow(P);openFn=openness;rateF=()=>READ&&!READ.done?.6:1;tickHook=readTick;booth(oName(GM.ty,'QB')+' takes the snap and looks downfield. Pick your receiver.','',false)}
if(RM){T=1;draw(1);setBtn();const f=onDone;onDone=null;f()}else start()}
function finish(P,call){const r=P.r,pos=GM.poss,dn=GM.down,tg=GM.togo;let msg=P.res;
{const ot=pos==='you'?GM.ty:GM.tc,dt=pos==='you'?GM.tc:GM.ty;const cm=commentary(P,{ot,dt,down:dn,togo:tg,ball:GM.ball,di:P.diIdx,st:GM.std});booth(cm[0],cm[1],true)}
if(r.type==='td'){GM[pos]+=7;msg='Touchdown, '+nm(pos)+'. Extra point is good.';if(!suddenDeath()){kick(other(pos));tickClock(6)}}
else if(r.type==='safety'){GM[other(pos)]+=2;msg='Safety. 2 points for the '+nm(other(pos))+'.';if(!suddenDeath()){turnover(65);tickClock(8)}}
else if(r.type==='int'){const sp=GM.ball+r.y;if(sp<=0){GM[other(pos)]+=7;msg='Pick six by the '+nm(other(pos))+'.';if(!suddenDeath()){kick(pos);tickClock(10)}}
else{msg='Interception. The '+nm(other(pos))+' take over.';turnover(sp>=100?20:100-sp);tickClock(10)}}
else if(r.type==='inc'){GM.down++;if(GM.down>4){msg+=' · turnover on downs';turnover(100-GM.ball)}tickClock(5)}
else{GM.ball=Math.min(99,GM.ball+r.y);if(GM.ball<=0){GM[other(pos)]+=2;msg='Safety. 2 points for the '+nm(other(pos))+'.';if(!suddenDeath()){turnover(65);tickClock(8)}}
else{if(r.y>=GM.togo){GM.down=1;GM.togo=Math.min(10,100-GM.ball);msg+=' · first down'}else{GM.down++;GM.togo-=r.y}if(GM.down>4){msg+=' · turnover on downs';turnover(100-GM.ball)}tickClock(r.type==='oob'?5:18)}}
logL(ord(dn)+' & '+tg,call+' → '+msg);
$('gRes').innerHTML='';const s1=document.createElement('span');s1.textContent=msg;const sm=document.createElement('small');sm.textContent=call;$('gRes').append(s1,sm);
busy=false;render();setTimeout(()=>{if(!run&&!busy&&GM&&!GM.over)showIdle()},1600)}
$('callGrid').addEventListener('click',e=>{const c=e.target.closest('.card');if(!c||busy)return;if(c.dataset.o!==undefined)snap(+c.dataset.o,cpuDefense(+c.dataset.o));else{const d=+c.dataset.d;snap(cpuOffense(d),d)}
if(window.innerWidth<900)$('viewer').scrollIntoView({behavior:'smooth',block:'start'})});
document.querySelectorAll('#gSeg button').forEach(b=>b.onclick=()=>{gFilter=b.dataset.f;document.querySelectorAll('#gSeg button').forEach(x=>x.classList.toggle('on',x===b));render()});
$('saveExit').onclick=()=>{if(busy)return;stop();save();view('setup')};
$('quit').onclick=()=>{if(busy)return;stop();if(GM&&GM.po){GM.cpu=Math.max(GM.cpu,GM.you+1);GM.over=true;recordUser();view('bracket')}else{if(GM)GM.over=true;save();view('setup')}};
/* ---------- playoffs ---------- */
function newSeason(team,lvl){const pairs=c=>{const t=TEAMS.map((x,i)=>i).filter(i=>TEAMS[i].conf===c);return[[t[1],t[6]],[t[2],t[5]],[t[3],t[4]]].map(([a,b])=>({a,b,conf:c}))};
SZ={user:team,lvl,round:0,alive:true,rounds:[[...pairs('A'),...pairs('P')]],byes:[0,7],title:''};seedTitle()}
function seedTitle(){SZ.title=RND[SZ.round]+(SZ.round<3?' round':'')}
const umatch=()=>SZ.rounds[SZ.round].find(m=>m.a===SZ.user||m.b===SZ.user);
function simGame(m){const A=TEAMS[m.a],B=TEAMS[m.b],p=1/(1+Math.pow(10,(B.r-A.r+(Math.random()*8-4))/14));const aw=Math.random()<p;
const w=10+Math.floor(Math.random()*25),l=Math.max(0,w-1-Math.floor(Math.random()*17));m.sa=aw?w:l;m.sb=aw?l:w;m.w=aw?m.a:m.b}
function recordUser(){const m=umatch();if(!m||m.w!==undefined)return;const ua=m.a===SZ.user;m.sa=ua?GM.you:GM.cpu;m.sb=ua?GM.cpu:GM.you;m.w=GM.you>GM.cpu?SZ.user:(ua?m.b:m.a);
if(m.w!==SZ.user)SZ.alive=false;finishRound()}
function finishRound(){SZ.rounds[SZ.round].forEach(m=>{if(m.w===undefined&&m.a!==SZ.user&&m.b!==SZ.user)simGame(m)});if(SZ.rounds[SZ.round].some(m=>m.w===undefined))return;
if(SZ.round===3){SZ.champ=SZ.rounds[3][0].w;return}
const W=SZ.rounds[SZ.round].map(m=>m.w);let next=[];
if(SZ.round===0){for(const c of['A','P']){const by=TEAMS.findIndex(t=>t.conf===c&&t.seed===1);const ws=W.filter(i=>TEAMS[i].conf===c).sort((x,y)=>TEAMS[x].seed-TEAMS[y].seed);next.push({a:by,b:ws[2],conf:c},{a:ws[0],b:ws[1],conf:c})}}
else if(SZ.round===1){for(const c of['A','P']){const ws=W.filter(i=>TEAMS[i].conf===c).sort((x,y)=>TEAMS[x].seed-TEAMS[y].seed);next.push({a:ws[0],b:ws[1],conf:c})}}
else{const ws=W.slice().sort((x,y)=>TEAMS[x].r-TEAMS[y].r||TEAMS[x].seed-TEAMS[y].seed).reverse();next.push({a:ws[0],b:ws[1],conf:'F'})}
SZ.rounds.push(next);SZ.round++;seedTitle();if(!SZ.alive||!umatch())finishRound()}
function teamTag(i,sc,win){const t=TEAMS[i];return'<span class="tm'+(i===SZ.user?' me':'')+(win?' w':'')+'"><i style="background:'+t.col+'"></i><span class="sd">'+t.seed+'</span>'+esc(t.c)+' '+esc(t.n)+(sc!==undefined?'<b>'+sc+'</b>':'')+'</span>'}
function renderBracket(){save();let h='';SZ.rounds.forEach((r,k)=>{h+='<div class="rnd"><h3>'+RND[k]+'</h3>';
if(k===0)SZ.byes.forEach(i=>{h+='<div class="mt">'+teamTag(i)+'<span class="bye">First-round bye</span></div>'});
r.forEach(m=>{const done=m.w!==undefined;h+='<div class="mt'+(m.a===SZ.user||m.b===SZ.user?' um':'')+'">'+teamTag(m.a,done?m.sa:undefined,m.w===m.a)+teamTag(m.b,done?m.sb:undefined,m.w===m.b)+(m.conf!=='F'?'<span class="cf">'+CONF[m.conf]+'</span>':'')+'</div>'});h+='</div>'});
$('bracket').innerHTML=h;const u=TEAMS[SZ.user];let head,btn='';
if(SZ.champ!==undefined){const c=TEAMS[SZ.champ];head=SZ.champ===SZ.user?'Champions! The '+u.n+' win it all':'The '+c.c+' '+c.n+' are champions';btn='<button id="bkNew" class="primary">New season</button>'}
else if(!SZ.alive){head='The '+u.n+' are out';btn='<button id="bkSim" class="primary">Simulate the rest</button><button id="bkNew">New season</button>'}
else{const m=umatch();if(m){const o=TEAMS[m.a===SZ.user?m.b:m.a];head=SZ.title+': '+u.n+' vs '+o.n;btn='<button id="bkPlay" class="primary">Play the '+esc(o.n)+'</button><button id="bkNew">New season</button>'}
else{head='The '+u.n+' have a bye';btn='<button id="bkBye" class="primary">Sim the Wild Card round</button>'}}
$('bkH').textContent=head;$('bkBtns').innerHTML=btn;
if($('bkPlay'))$('bkPlay').onclick=()=>{const m=umatch();startGame(SZ.user,m.a===SZ.user?m.b:m.a,SZ.lvl,true)};
if($('bkBye'))$('bkBye').onclick=()=>{finishRound();renderBracket()};
if($('bkSim'))$('bkSim').onclick=()=>{let g=0;while(SZ.champ===undefined&&g++<6)finishRound();renderBracket()};
if($('bkNew'))$('bkNew').onclick=()=>view('setup')}
/* ---------- save / continue ---------- */
const SKEY='call-the-play-save-v1';
function teamLook(){const a=TEAMS[GM.ty],b=TEAMS[GM.tc];$('sbY').style.setProperty('--c',GM.cy);$('sbC').style.setProperty('--c',GM.cc);$('lgY').style.background=GM.cy;$('lgC').style.background=GM.cc;$('nY').textContent=a.a;$('nC').textContent=b.a}
function save(){try{localStorage.setItem(SKEY,JSON.stringify({GM,SZ,VIEW:VIEW==='setup'?(GM&&!GM.over?'play':SZ?'bracket':'setup'):VIEW,at:Date.now()}))}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SKEY)||'null');if(s&&(s.GM||s.SZ))return s}catch(e){}return null}
function contText(s){const gm=s.GM,sz=s.SZ;if(s.VIEW==='play'&&gm&&!gm.over){const a=TEAMS[gm.ty],b=TEAMS[gm.tc];return(gm.po?RND[sz.round]+' round, ':'Exhibition, ')+a.n+' '+gm.you+', '+b.n+' '+gm.cpu+' · '+(gm.q>4?'OT':'Q'+gm.q)+' '+clk(gm.clock)}
if(sz){const u=TEAMS[sz.user];if(sz.champ!==undefined)return'Finished playoff run with the '+u.n+'.';return(sz.alive?'Playoffs with the '+u.n+' · next: '+RND[sz.round]+' round':'Playoffs with the '+u.n+' (eliminated)')}
return'Saved game'}
function renderCont(){const s=loadSave();const show=!!s&&!(s.SZ&&s.SZ.champ!==undefined&&s.VIEW!=='play')&&!(!s.SZ&&s.GM&&s.GM.over);$('contBox').hidden=!show;if(show)$('contP').textContent=contText(s)}
function resume(){const s=loadSave();if(!s)return;GM=s.GM;SZ=s.SZ;if(SZ)SET.lvl=SZ.lvl;
if(s.VIEW==='play'&&GM&&!GM.over){teamLook();if(!GM.std)GM.std=makeStadium(GM.ty);r3Stadium(GM.std);booth('Welcome back to '+GM.std.name+'.','',false);$('log').innerHTML='';(GM.log||[]).forEach(([a,b])=>logL(a,b,1));$('gRes').textContent='Welcome back. '+ord(GM.down)+' & '+(GM.ball+GM.togo>=100?'goal':GM.togo)+', ball on '+spot()+'.';busy=false;view('play');showIdle()}
else if(SZ){if(GM&&GM.po&&GM.over)recordUser();view('bracket')}else view('setup')}
$('contBtn').onclick=resume;
$('contDel').onclick=()=>{try{localStorage.removeItem(SKEY)}catch(e){}GM=null;SZ=null;renderCont()};
/* ---------- setup ---------- */
function teamBtns(sel,dis){return['A','P'].map(c=>'<h3 class="sec">'+CONF[c]+'</h3>'+TEAMS.map((t,i)=>t.conf!==c?'':'<button class="tbtn'+(i===sel?' on':'')+'" data-t="'+i+'"'+(i===dis?' disabled':'')+'><i style="background:'+t.col+'"></i><span><b>'+esc(t.c)+' '+esc(t.n)+'</b><small>#'+t.seed+' seed · '+t.a+'</small></span></button>').join('')).join('')}
function renderSetup(){$('teamGrid').innerHTML=teamBtns(SET.team,-1);$('oppWrap').hidden=SET.mode!=='ex';if(SET.mode==='ex')$('oppGrid').innerHTML=teamBtns(SET.opp,SET.team);
document.querySelectorAll('#modeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.m===SET.mode));document.querySelectorAll('#lvlSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.l===SET.lvl));
$('lvlDesc').textContent=LVL[SET.lvl][1];const ok=SET.team>=0&&(SET.mode==='po'||(SET.opp>=0&&SET.opp!==SET.team));$('startBtn').disabled=!ok;
$('startBtn').textContent=!ok?(SET.team<0?'Pick your team':'Pick an opponent'):SET.mode==='po'?'Start the playoffs':'Kick off'}
$('teamGrid').addEventListener('click',e=>{const b=e.target.closest('.tbtn');if(!b)return;SET.team=+b.dataset.t;if(SET.opp===SET.team)SET.opp=-1;renderSetup()});
$('oppGrid').addEventListener('click',e=>{const b=e.target.closest('.tbtn');if(!b||b.disabled)return;SET.opp=+b.dataset.t;renderSetup()});
document.querySelectorAll('#modeSeg button').forEach(b=>b.onclick=()=>{SET.mode=b.dataset.m;renderSetup()});
document.querySelectorAll('#lvlSeg button').forEach(b=>b.onclick=()=>{SET.lvl=+b.dataset.l;renderSetup()});
$('startBtn').onclick=()=>{if(SET.mode==='po'){newSeason(SET.team,SET.lvl);view('bracket')}else startGame(SET.team,SET.opp,SET.lvl,false)};
let VIEW='setup';
function view(v){VIEW=v;if(v!=='setup')save();$('setup').hidden=v!=='setup';$('bracketBox').hidden=v!=='bracket';$('playArea').hidden=v!=='play';$('gHead').style.visibility=v==='play'?'':'hidden';
if(v==='setup'){renderSetup();renderCont();idleField()}if(v==='bracket'){renderBracket();idleField()}if(v==='play'){render()}
if(v!=='play'){$('gRes').textContent=v==='setup'?'Pick a team, a level and a mode to start.':'';}}
function idleField(){stop();onDone=null;idleNow=true;$('ban3').classList.remove('show');drawTurf(50,10);if(R3.ok)R3.idle(50,10);['routes','def','off'].forEach(id=>$(id).innerHTML='');$('ball').setAttribute('opacity',0);$('shadow').setAttribute('opacity',0);$('burst').setAttribute('opacity',0);$('ban').setAttribute('opacity',0);$('world').setAttribute('transform','')}
/* ---------- tabs ---------- */
function mode(m){const g=m==='game';$('tGame').classList.toggle('on',g);$('tBook').classList.toggle('on',!g);$('tGame').setAttribute('aria-selected',g);$('tBook').setAttribute('aria-selected',!g);
$('gHead').hidden=!g;$('gPane').hidden=!g;$('gRes').hidden=!g;$('booth').hidden=!g;$('pHead').hidden=g;$('pbPane').hidden=g;$('prev').hidden=g;$('next').hidden=g;$('scrub').hidden=g;$('skip').hidden=!g;$('playBtn').hidden=g;
$('lgY').style.background=g&&GM?GM.cy:BLUE;$('lgC').style.background=g&&GM?GM.cc:RED;
stop();onDone=null;if(!g)r3Stadium(null);else if(GM&&GM.std)r3Stadium(GM.std);if(g){view(VIEW);if(VIEW==='play'&&GM){render();showIdle()}}else pbSelect(cur)}
$('tGame').onclick=()=>{if(!busy)mode('game')};$('tBook').onclick=()=>{if(!busy)mode('book')};
if(R3.ok){$('v3d').onclick=()=>{use3D=!use3D;applyView();if(!idleNow&&VP)draw(1);else R3.render()};applyView()}else $('v3d').hidden=true;
const m=/^#play-(\d+)$/.exec(location.hash);if(m&&+m[1]>=1&&+m[1]<=TOT)cur=+m[1]-1;
list();mode(m?'book':'game');
