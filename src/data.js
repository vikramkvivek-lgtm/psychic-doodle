const SPD=330,OLX=[150,170,190,210,230],OLN=['LT','LG','C','RG','RT'];
const LBL={QB:'QB',RB:'RB',FB:'FB',TE:'TE',X:'WR',Z:'WR',H:'WR',Y:'WR'};
const RT={go:[[0,-190]],fade:[[8,-60],[18,-190]],slant:[[0,-18],[-70,-60],[-100,-150]],qout:[[0,-50],[28,-50]],out:[[0,-110],[45,-110]],
hitch:[[0,-55],[-5,-48]],curl:[[0,-110],[-8,-98]],dig:[[0,-110],[-110,-110]],post:[[0,-100],[-80,-200]],corner:[[0,-90],[60,-170]],
seam:[[-5,-45],[-35,-185]],flat:[[20,-6],[70,-12]],drag:[[0,-14],[-200,-24]],drag2:[[0,-22],[-200,-32]],stick:[[0,-45],[-6,-45]],
in5:[[0,-45],[-80,-45]],bubble:[[25,12],[50,8]],swing:[[40,8],[80,0]]};
const rr=(s,offs,m)=>{m=m??(s[0]<190?-1:1);return[s,...offs.map(o=>[s[0]+o[0]*m,s[1]+o[1]])]};
const pl=(k,p,r,o={})=>({k,l:LBL[k]||k,p,r,...o});
const blk=(k,s,dx=0,dy=-28,e=.4)=>pl(k,[s,[s[0]+dx,s[1]+dy]],'blk',{e});
const rt=(k,s,n,o={})=>pl(k,rr(s,RT[n]),'route',o);
function OLs(kind,dir=1){return OLX.map((x,i)=>{let q;
if(kind==='pass')q=[x+(i-2)*2,229];else if(kind==='zone')q=[x+dir*14,206];else if(kind==='wedge')q=[x+(190-x)*.35,204];
else if(kind==='down')q=[x-dir*10,206];else q=[x-(i-2),205];
return{k:'OL'+i,l:OLN[i],p:[[x,218],q],r:'blk',e:kind==='pass'?.35:.32,ol:1}})}
function sw(arr,i,p,e){arr[i]={...arr[i],p,e};return arr}
const G={QB:[190,258],RB:[212,258],X:[40,218],H:[100,224],Y:[280,224],Z:[340,218]};
const TR={QB:[190,258],RB:[168,258],X:[40,218],H:[262,224],Y:[302,224],Z:[345,218]};
const I={QB:[190,236],FB:[190,256],RB:[190,280],TE:[252,218],X:[40,218],Z:[340,218]};
const SB={QB:[190,236],RB:[190,272],TE:[252,218],X:[40,218],H:[100,224],Z:[340,218]};
const qbG=(e=.25,d=12)=>pl('QB',[G.QB,[190,258+d]],'qb',{e});
const pro=(s=G.RB)=>blk('RB',s,s[0]>190?-12:12,-18,.3);
const wrB=f=>['X','Z'].map(k=>blk(k,f[k]));

const RAW=[
{n:'Inside zone',cat:'run',f:'Singleback',d:'Line steps right as one unit. The back presses the A gap and cuts off the first open crease.',o:[...OLs('zone',1),blk('TE',SB.TE,8,-12,.3),
pl('QB',[SB.QB,[198,246],[182,258]],'qb',{e:.35}),pl('RB',[SB.RB,[198,258],[206,236],[204,212],[196,170],[192,150]],'carry',{s:.06}),...wrB(SB),blk('H',SB.H,10,-40)],b:[['QB',0,.18],['RB',.22]]},
{n:'Outside zone right',cat:'run',f:'Singleback',d:'Everyone reaches to the right. The back aims for the edge and turns up as soon as the end is sealed.',o:[...OLs('zone',1),blk('TE',SB.TE,14,-12,.3),
pl('QB',[SB.QB,[205,244],[182,256]],'qb',{e:.35}),pl('RB',[SB.RB,[215,262],[255,240],[285,215],[298,190],[304,140]],'carry',{s:.04}),...wrB(SB),blk('H',SB.H,10,-40)],b:[['QB',0,.17],['RB',.21]]},
{mir:1,n:'Outside zone left',d:'The same stretch run to the weak side. Line reaches left and the back bends it upfield outside the tackle.'},
{n:'Power right',cat:'run',f:'I-formation',d:'Backside guard pulls, the fullback kicks out the end, and the tailback hits the B gap behind both.',o:[...sw(OLs('down',1),1,[[170,218],[172,229],[214,227],[228,200],[236,176]],.6),blk('TE',I.TE,-8,-12,.3),
pl('QB',[I.QB,[195,248],[180,260]],'qb',{e:.4}),pl('FB',[I.FB,[226,224],[238,208]],'blk',{e:.42}),pl('RB',[I.RB,[196,266],[214,234],[222,200],[228,150],[232,120]],'carry',{s:.05}),...wrB(I)],b:[['QB',0,.2],['RB',.25]]},
{mir:3,n:'Power left',d:'Power to the left. The right guard pulls through the hole and the fullback kicks out the left end.'},
{n:'Counter',cat:'run',f:'Singleback',d:'The back jab-steps left to freeze linebackers, then follows two pulling linemen back to the right.',o:[...sw(sw(OLs('down',1),1,[[170,218],[172,230],[230,230],[245,206]],.5),0,[[150,218],[152,234],[222,234],[232,200],[238,176]],.62),blk('TE',SB.TE,-8,-12,.3),
pl('QB',[SB.QB,[182,246],[204,254]],'qb',{e:.38}),pl('RB',[SB.RB,[178,266],[196,262],[220,238],[226,206],[232,160],[236,120]],'carry',{s:.05}),...wrB(SB),blk('H',SB.H,10,-40)],b:[['QB',0,.22],['RB',.27]]},
{n:'Iso',cat:'run',f:'I-formation',d:'The fullback leads straight into the linebacker. The tailback follows him downhill through the A gap.',o:[...OLs('man'),blk('TE',I.TE,2,-14,.3),
pl('QB',[I.QB,[196,248],[180,258]],'qb',{e:.35}),pl('FB',[I.FB,[200,230],[218,186]],'blk',{e:.4}),pl('RB',[I.RB,[196,262],[201,232],[202,200],[198,160],[196,140]],'carry',{s:.05}),...wrB(I)],b:[['QB',0,.17],['RB',.22]]},
{n:'Toss right',cat:'run',f:'I-formation',d:'QB pitches to the tailback, who races for the corner behind the fullback’s lead block.',o:[...OLs('zone',1),blk('TE',I.TE,10,-12,.3),
pl('QB',[I.QB,[198,244],[204,248]],'qb',{e:.15}),pl('FB',[I.FB,[240,248],[285,222],[300,192]],'blk',{e:.55}),pl('RB',[I.RB,[230,278],[270,264],[300,236],[318,196],[326,150],[330,110]],'carry'),blk('X',I.X),blk('Z',I.Z,-4,-30)],b:[['QB',0,.1],['RB',.18]]},
{mir:7,n:'Toss left',d:'Toss to the left side. Pitch, follow the fullback, and get outside before the end can turn you in.'},
{n:'Trap',cat:'run',f:'Singleback',d:'Let the tackle in, then the left guard traps him from the side. The back hits the hole quickly.',o:[...sw(sw(OLs('man'),1,[[170,218],[176,226],[198,224],[212,200]],.2),3,[[210,218],[218,198],[212,172]],.45),blk('TE',SB.TE,2,-14,.3),
pl('QB',[SB.QB,[194,246],[178,256]],'qb',{e:.32}),pl('RB',[SB.RB,[194,256],[198,232],[199,204],[198,160],[196,140]],'carry',{s:.08}),...wrB(SB),blk('H',SB.H,10,-40)],b:[['QB',0,.13],['RB',.17]]},
{n:'Draw',cat:'run',f:'Shotgun',d:'Everyone sells pass. Once the rushers get upfield, the QB slips the ball to the back up the middle.',o:[...OLs('pass'),
pl('QB',[[190,258,0],[190,270,.22],[190,268,.32],[180,268,.4]],'qb'),pl('RB',[[212,258,0],[212,262,.15],[200,266,.3],[196,250,.38],[196,215,.48],[193,170,.6],[190,120,.78]],'carry'),
rt('X',G.X,'go'),rt('H',G.H,'seam'),rt('Y',G.Y,'seam'),rt('Z',G.Z,'go')],b:[['QB',0,.3],['RB',.32]]},
{n:'QB sneak',cat:'run',f:'I-formation',sc:.1,d:'Short yardage. The line wedges inward and the QB pushes straight ahead behind the center.',o:[...OLs('wedge'),blk('TE',I.TE,-4,-14,.3),
pl('QB',[I.QB,[191,222],[192,204],[192,192]],'carry',{s:.04,e:.5}),pl('FB',[I.FB,[190,240]],'blk',{e:.3}),pl('RB',[I.RB,[190,262]],'blk',{e:.35}),...wrB(I)],b:[['QB',0]]},
{n:'Zone read keep',cat:'run',f:'Shotgun',sc:.12,d:'Leave the backside end unblocked. He crashes on the back, so the QB pulls the ball and runs where the end left.',dk:{0:[[145,196,0],[178,222,.15],[212,242,.3]]},o:[...OLs('zone',1),
pl('QB',[G.QB,[198,260],[178,256],[142,238],[116,205],[104,160],[100,110]],'carry',{s:.06}),pl('RB',[G.RB,[222,250],[240,232],[252,212]],'fake',{e:.45}),
pl('H',[G.H,[152,182]],'blk',{e:.24}),blk('X',G.X),blk('Y',G.Y),blk('Z',G.Z)],b:[['QB',0]]},
{n:'Jet sweep',cat:'run',f:'Shotgun',d:'The slot sprints across at full speed, takes the handoff on the move, and outruns the defense to the edge.',o:[...OLs('zone',1),
pl('QB',[G.QB,[190,254]],'qb',{e:.15}),pl('H',[[100,224,0],[150,242,.12],[190,248,.2],[240,240,.3],[288,225,.4],[318,195,.5],[328,150,.62],[332,110,.75]],'carry'),
pl('RB',[G.RB,[250,240],[285,205]],'blk',{e:.45}),blk('Y',G.Y,20,-34),blk('Z',G.Z,-2,-30),blk('X',G.X)],b:[['QB',0,.17],['H',.21]]},
{n:'Fullback dive',cat:'run',f:'I-formation',d:'Quick handoff to the fullback straight ahead while the tailback fakes the toss to pull the defense outside.',o:[...OLs('man'),blk('TE',I.TE,2,-14,.3),
pl('QB',[I.QB,[194,244],[184,256]],'qb',{e:.3}),pl('FB',[I.FB,[196,240],[200,215],[201,190],[200,165]],'carry',{s:.04}),pl('RB',[I.RB,[230,276],[270,266]],'fake',{e:.5}),...wrB(I)],b:[['QB',0,.11],['FB',.14]]},

{n:'Slant-flat',cat:'pass',f:'Shotgun',d:'Slants inside, flats outside. Read the flat defender: if he widens with the flat, throw the slant.',o:[...OLs('pass'),qbG(.2,8),pro(),
rt('X',G.X,'slant'),rt('H',G.H,'flat'),rt('Y',G.Y,'flat'),rt('Z',G.Z,'slant')],tgt:'X',rel:.26},
{n:'Stick',cat:'pass',f:'Shotgun trips',d:'Three receivers to one side. The inside man sits at five yards in the open window between linebackers.',o:[...OLs('pass'),qbG(.2,8),pro(TR.RB),
rt('X',TR.X,'go'),rt('H',TR.H,'stick'),rt('Y',TR.Y,'flat'),rt('Z',TR.Z,'fade')],tgt:'H',rel:.26,yac:[-5,-40]},
{n:'Quick hitch',cat:'pass',f:'Shotgun',d:'Outside receivers sprint five yards and turn around. Against soft corners it’s free yards every time.',o:[...OLs('pass'),qbG(.22,10),pro(),
rt('X',G.X,'hitch'),rt('H',G.H,'seam'),rt('Y',G.Y,'seam'),rt('Z',G.Z,'hitch')],tgt:'Z',rel:.3,yac:[8,-35]},
{n:'Quick out',cat:'pass',f:'Shotgun',d:'Five steps upfield and snap it toward the sideline. Throw it before the receiver turns.',o:[...OLs('pass'),qbG(.2,8),pro(),
rt('X',G.X,'qout'),rt('H',G.H,'stick'),rt('Y',G.Y,'stick'),rt('Z',G.Z,'qout')],tgt:'Z',rel:.27,yac:[3,-45]},
{n:'Bubble screen',cat:'pass',f:'Shotgun trips',d:'The outside slot bubbles back and catches it right away while two receivers block in front of him.',o:[...OLs('pass'),qbG(.1,4),pro(TR.RB),
rt('X',TR.X,'go'),pl('H',[TR.H,[300,190]],'blk',{e:.4}),rt('Y',TR.Y,'bubble'),pl('Z',[TR.Z,[342,190]],'blk',{e:.35})],tgt:'Y',rel:.14,yac:[2,-90]},
{n:'Smash',cat:'pass',f:'Shotgun',d:'Outside hitch underneath, inside corner route over the top. The cornerback can only take one.',o:[...OLs('pass'),qbG(.3,16),pro(),
rt('X',G.X,'hitch'),rt('H',G.H,'corner'),rt('Y',G.Y,'corner'),rt('Z',G.Z,'hitch')],tgt:'Y',rel:.42,yac:[5,-25]},
{n:'Mesh',cat:'pass',f:'Shotgun',d:'Two receivers cross shallow, nearly brushing shoulders. Man defenders get picked off in the traffic.',o:[...OLs('pass'),qbG(.3,14),rt('RB',G.RB,'swing'),
rt('X',G.X,'go'),rt('H',G.H,'drag'),rt('Y',G.Y,'drag2'),rt('Z',G.Z,'go')],tgt:'H',rel:.38,yac:[40,-60]},
{n:'Curl-flat',cat:'pass',f:'Shotgun',d:'Outside receivers curl at ten yards while the slots run to the flat. A classic beater of zone coverage.',o:[...OLs('pass'),qbG(.3,14),pro(),
rt('X',G.X,'curl'),rt('H',G.H,'flat'),rt('Y',G.Y,'flat'),rt('Z',G.Z,'curl')],tgt:'Z',rel:.42,yac:[-15,-30]},
{n:'Dagger',cat:'pass',f:'Shotgun',d:'The slot runs a seam to clear the safety. The outside receiver breaks in underneath him on a deep dig.',o:[...OLs('pass'),qbG(.3,16),pro(),
rt('X',G.X,'go'),rt('H',G.H,'hitch'),rt('Y',G.Y,'seam'),rt('Z',G.Z,'dig')],tgt:'Z',rel:.48,yac:[-20,-30]},
{n:'Levels',cat:'pass',f:'Shotgun',d:'Two in-breaking routes at five and twelve yards stack the middle. Throw to whichever level the linebacker leaves.',o:[...OLs('pass'),qbG(.28,12),pro(),
rt('X',G.X,'go'),rt('H',G.H,'curl'),rt('Y',G.Y,'in5'),rt('Z',G.Z,'dig')],tgt:'Y',rel:.34,yac:[-15,-35]},
{n:'Four verticals',cat:'pass',f:'Shotgun',d:'Four receivers go deep and stretch the two safeties. The QB throws to the seam that opens.',o:[...OLs('pass'),qbG(.3,14),rt('RB',G.RB,'swing'),
rt('X',G.X,'go'),rt('H',G.H,'seam'),rt('Y',G.Y,'seam'),rt('Z',G.Z,'go')],tgt:'Y',rel:.42,yac:[-5,-130]},
{n:'Flood',cat:'pass',f:'Shotgun trips',d:'QB sprints right as three receivers fill three levels on that side: deep, intermediate out, and flat.',o:[...OLs('pass'),pl('QB',[TR.QB,[205,268],[230,266]],'qb',{e:.38}),pl('RB',[TR.RB,[215,262]],'blk',{e:.3}),
rt('X',TR.X,'post'),rt('H',TR.H,'flat'),rt('Y',TR.Y,'out'),rt('Z',TR.Z,'go')],tgt:'Y',rel:.46,yac:[3,-25]},
{n:'Play-action boot',cat:'pass',f:'I-formation',d:'Fake the zone run left, the QB boots right, and the tight end leaks to the corner behind the defense.',o:[...OLs('zone',-1),
pl('QB',[[190,236,0],[172,250,.18],[200,262,.32],[280,252,.5],[300,236,.6]],'qb'),pl('RB',[I.RB,[160,250],[140,215]],'fake',{e:.45}),pl('FB',[I.FB,[230,240],[290,215],[340,200]],'route'),
pl('TE',[I.TE,[258,140],[320,80]],'route'),pl('X',[I.X,[40,150],[220,90],[300,80]],'route'),rt('Z',I.Z,'go')],tgt:'TE',rel:.58,yac:[10,-40]},
{n:'Play-action post',cat:'pass',f:'I-formation',d:'Sell the run hard to pull the safety up, then take the deep shot to the post behind him.',o:[...OLs('zone',1),
pl('QB',[[190,236,0],[200,248,.16],[196,262,.3],[190,272,.42]],'qb'),pl('RB',[I.RB,[215,260],[235,235]],'fake',{e:.4}),pl('FB',[I.FB,[160,250]],'blk',{e:.35}),
pl('TE',[I.TE,[250,60]],'route'),rt('X',I.X,'post'),rt('Z',I.Z,'go')],tgt:'X',rel:.5,yac:[10,-100]},
{n:'RB screen',cat:'pass',f:'Shotgun',d:'Linemen let the rush through, then release right. The back catches behind a wall of blockers.',o:[
...sw(sw(sw(OLs('pass'),2,[[190,218],[192,230],[240,226],[268,186]],.8),3,[[210,218],[212,230],[262,226],[294,192]],.8),4,[[230,218],[234,230],[285,222],[320,196]],.8),
pl('QB',[G.QB,[190,286]],'qb',{e:.4}),pl('RB',[[212,258,0],[222,248,.15],[262,240,.35],[290,232,.5]],'route'),
rt('X',G.X,'go'),rt('H',G.H,'seam'),rt('Y',G.Y,'seam'),rt('Z',G.Z,'go')],tgt:'RB',rel:.45,yac:[[10,-50],[6,-90]]}
];
