/* ================= 딥 섹터 ================= */
/* 섹터(구역 6개가 이어진 맵)를 하나씩 생성해 내려가는 생존 모드. 구역을 확보하면 다음 구역의 문이 열리고, 보스를 잡으면 승강장에서 다음 섹터로 넘어간다.
   속도보다 버티기: 적은 깨어나기 전까지 대기, 탄약은 가방에서 탄종별로 공유, 회복은 구급상자로만. */
var SV=false,Z=null,INV=null,LOOT=[],USE=null,ZSP=0,svObjs=[],svGates=[],svTx=[],zNoise=0,zNoiseT=0,barkT=0,useT=0,svFc=new T.Color(0x8a6f72),LMAT={},
    AMN={p:'권총탄',r:'소총탄',s:'산탄',h:'대구경탄',b:'볼트',x:'폭발탄',e:'에너지'},AMQ={p:36,r:30,s:8,h:6,b:4,x:2,e:50,m:0},AMX={p:360,r:300,s:64,h:48,b:30,x:16,e:400,m:1}, /* m: 근접 무기(탄약 없음) */
    AMC={p:0xd9b25a,r:0xc98a5a,s:0xd9776c,h:0xe6e0d0,b:0x9fd07a,x:0xe08f84,e:0x8fd0e6},
    SLN=['주무기 1','주무기 2','보조무기 1','보조무기 2','특수 무기'],SLS=['주 1','주 2','보조 1','보조 2','특수'],SLK=[0,0,1,1,2],NSL=5,CATN=['주무기','보조무기','특수 무기'],
    ZKN={fight:'전투',elite:'정예',supply:'보급고',shop:'상점',perk:'증강실',boss:'보스',next:'다음 섹터',h_arm:'무기고',h_sup:'보급 은닉처',h_vault:'금고',h_lab:'연구실',h_smug:'밀수 상인',h_amb:'매복 방',h_med:'의무실',h_map:'관측실',h_cut:'지름길',event:'이벤트 방'},
    ZKC={fight:'#F0806C',elite:'#B98CF5',supply:'#52CDB6',shop:'#F0CC55',perk:'#6FA8F0',boss:'#FF6A5A',next:'#EEECE9',h_arm:'#C1BDC6',h_sup:'#C1BDC6',h_vault:'#C1BDC6',h_lab:'#C1BDC6',h_smug:'#C1BDC6',h_amb:'#C1BDC6',h_med:'#C1BDC6',h_map:'#C1BDC6',h_cut:'#C1BDC6',event:'#E8A0D0'},
    SVB=['bastion','warden','hive','mole','phantom','siren'],
    /* 섹터 주제마다 자주 나오는 구역 윤곽(같은 이름을 여러 번 적으면 그만큼 자주 나옴) */
    ZSH={depot:['rect','rect','ell','zed','tee','oct','uu'],mach:['ell','tee','uu','plus','rect','oct','zed'],hatch:['cave','cave','round','oct','cave','ell'],dark:['ell','uu','zed','cave','rect','tee'],yard:['round','oct','plus','rect','tee','round']},
    WTIER=[[0,1,6,9],[2,7,8,10,13,14,16,18,19,21,22,23,25],[3,4,5,11,12,15,17,20,24]],
    /* 구역 주제: 질감 · 모듈 형태 · 소품 밀도 · 기믹 · 병력 구성[종류, 등장 구역, 가중치, 구역당 상한] · 조명[안개색, 시작, 끝, 환경광, 주광, 손전등] */
    ZTH={
      depot:{n:'화물 창고',skin:'depot',roof:1,types:['hall','ring','cells'],dens:{crate:.2,barrel:.05,bar:.10},feat:{box:.6,mine:1},
        pool:[['rifle',1,30],['smg',1,14],['breach',2,10,2],['riot',2,9,2],['bomb',3,8,2],['k9',2,8,2],['lead',3,5,1],['mg',4,6,2],['tech',4,5,1]],L:[0x24242a,7,62,.62,.3,.5],lamp:0xffd9a0,lampN:6,step:0,tint:0x9a9aa2},
      mach:{n:'기계실',skin:'mach',roof:1,types:['hall','cells','pit','cross'],dens:{crate:.08,barrel:.07,bar:.12},feat:{vent:3,sentry:1,box:.3},
        pool:[['rifle',1,24],['smg',1,9],['mg',2,10,2],['riot',1,9,2],['tech',2,9,1],['corps',3,7,1],['bomb',2,8,2],['scout',2,6,2],['lead',3,5,1],['jugg',7,3,1]],L:[0x1e2228,6,56,.55,.22,.7],lamp:0xa8d0ff,lampN:6,step:1,tint:0x8a9098},
      hatch:{n:'배양실',skin:'hatch',roof:1,types:['hall','ring','cross'],dens:{crate:.06,barrel:.03,bar:.08},feat:{pod:3,box:.3},
        pool:[['rifle',1,14],['smg',1,10],['ghost',1,14,3],['k9',1,14,3],['pyro',3,10,2],['breach',2,8,2],['corps',3,5,1]],L:[0x18241f,5,48,.5,.18,.8],lamp:0x9fe8b0,lampN:7,step:0,tint:0x7f9a90},
      dark:{n:'정전 구역',skin:'dark',roof:1,types:['cells','ring','hall'],dens:{crate:.14,barrel:.06,bar:.10},feat:{box:.4,mine:3},
        pool:[['rifle',1,16],['smg',1,12],['ghost',1,18,4],['k9',2,9,2],['breach',2,8,2],['marks',4,6,1],['scout',2,6,2]],L:[0x0c0c10,2,26,.24,.06,1.6],lamp:0xff7a6a,lampN:16,step:0,tint:0x55555c},
      yard:{n:'중정',skin:'yard',roof:0,types:['bal','pit','hall'],dens:{crate:.14,barrel:.05,bar:.14},feat:{box:.3},
        pool:[['rifle',1,24],['smg',1,8],['marks',1,11,2],['scout',2,9,2],['bomb',2,9,2],['riot',2,8,2],['mg',3,8,2],['lead',3,5,1],['pyro',5,4,1]],L:[0x6a5a66,20,96,.68,.7,0],lamp:0xffc488,lampN:8,step:0},
      safe:{n:'안전 구역',skin:'safe',roof:1,types:['hall'],dens:{},feat:{},pool:[],L:[0x2a2622,8,60,.8,.3,.2],lamp:0xffe0a8,lampN:3,step:0,tint:0xb8b0a4},
      arena:{n:'격전장',skin:'yard',roof:0,types:['hall'],dens:{crate:.1,barrel:.06,bar:.10},feat:{},pool:[['rifle',1,20],['smg',1,14],['riot',2,8,1]],L:[0x5a4650,18,90,.62,.6,0],lamp:0xff9a78,lampN:6,step:0}},
    tDoor=wtex(function(g){g.fillStyle='#565c66';g.fillRect(0,0,128,128);grime(g,.3);var q;
      for(q=0;q<4;q++){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(8,16+q*22,112,3);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(8,15+q*22,112,1)}
      g.save();g.beginPath();g.rect(0,104,128,16);g.clip();g.fillStyle='#d9b340';g.fillRect(0,104,128,16);g.fillStyle='#1e1e22';for(q=-2;q<12;q++){g.beginPath();g.moveTo(q*14,120);g.lineTo(q*14+7,120);g.lineTo(q*14+23,104);g.lineTo(q*14+16,104);g.fill()}g.restore();
      g.fillStyle='#1b1d22';g.fillRect(82,30,28,36);g.fillStyle='#3d5a66';g.fillRect(85,33,22,30);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(85,33,8,30);
      g.strokeStyle='rgba(16,18,22,.85)';g.lineWidth=3;g.strokeRect(1.5,1.5,125,125);for(q=0;q<8;q++){rivet(g,7,10+q*15.5,1.8);rivet(g,121,10+q*15.5,1.8)}scratch(g,40,.3);streak(g,4,'rgba(20,18,18,.3)')});
/* ---------- 시작 · 구역 생성 ---------- */
function svRs(){var o={};WP.forEach(function(w,i){Object.defineProperty(o,i,{get:function(){return INV.bag[w.at]},set:function(v){INV.bag[w.at]=Math.max(0,v)},enumerable:true})});return o}
function svStart(){
  var q;SV=true;Z={d:0,kind:'',th:null};SEC=null;
  INV={sl:[0,-1,9,-1,-1],bag:{p:48,r:48,s:0,h:0,b:0,x:0,e:0,m:0},med:1,plate:0,key:0,scrap:0,mods:[],mslot:3};kitReset();
  secMake(1,(Math.random()*4294967296)>>>0,null);reset();
  for(q=0;q<WP.length;q++)P.am[q]=0;P.am[0]=WP[0].mag;P.am[9]=WP[9].mag;P.rs=svRs();P.gr=2;P.yaw=-Math.PI/2;modApply();
  secEnter(1,null);Z.inT=1.4;flow();svLight(9);
}
/* ---------- 섹터 ----------
   섹터 하나가 구역 6개(갈림길 포함 8개)와 곁방을 품은 한 장의 맵. 구역 사이는 통로로 이어지고 월드를 바꾸지 않음.
   구역 상태 st: 0 잠김 · 1 열 수 있음(앞 구역 확보) · 2 교전 중 · 3 확보. 다음 구역의 문은 통로 쪽에서 다가가면 열리고, 그 순간 그 구역의 적을 배치.
   교전 중에는 다른 구역의 문이 열리지 않음. 보스 구역은 들어서면 뒤쪽 문이 닫힘.
   섹터 사이만 승강장 안에서 월드를 교체(zoneSwap). 구역 번호 Z.d = (섹터-1)×6 + 열 + 1 */
var GTPL=null, /* 시험용: 배치 유형 고정 */
    SEC=null,SVU={box:1,lock:1,stall:1,perk:1,gen:1,term:1,evt:1},SVK='ss_save_inf',HIDE=['crack','vent','crate','elock','holo','sdoor'],HIDR=['h_arm','h_sup','h_vault','h_lab','h_smug','h_amb','h_med','h_map'],TRV=['화물 승강기','화물 열차','정비 수직갱'];
function svRng(a){a>>>=0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function svTheme(n,R,prev){var l=['depot','mach','hatch','yard'],k;if(n===1)return 'depot';if(n>=3)l.push('dark');do{k=l[R()*l.length|0]}while(k===prev);return k}
/* taken: 이어하기에서 이미 연 숨은 방(내용물을 다시 놓지 않음) */
function secMake(n,seed,thk,taken){
  var R=svRng(seed),Rt=svRng(seed+1),Rh=svRng(seed+2),k=thk&&ZTH[thk]&&thk!=='safe'&&thk!=='arena'?thk:svTheme(n,Rt,SEC?SEC.thk:null),th=ZTH[k],
      hid=[],nh=1+(Rh()<.6?1:0)+(n>=3&&Rh()<.4?1:0),rest=['supply','shop','perk'],q,def;
  for(q=0;q<nh;q++)hid.push([HIDE[Rh()*HIDE.length|0],HIDR[Rh()*HIDR.length|0]]);
  if(Rh()<.5)rest.push(rest[Rh()*3|0]);rest.push('event');
  def=genSector({types:th.types,shapes:ZSH[k],tpl:GTPL,roof:!!th.roof,dens:th.dens,feat:th.feat,rest:rest,hid:hid,cut:Rh()<.6,rnd:R});
  def.name='섹터 '+n+' · '+th.n;def.skin=th.skin;def.roof=!!th.roof;def.roofTint=th.tint;def.lamp=th.lamp;def.lampN=th.lampN;
  q=obPlan(n,def,Rh);hazPlan(n,def,svRng(seed+3),k);SEC={n:n,seed:seed,thk:k,def:def,s:[null],cur:0,hid:{},trv:(n-1)%3,vis:null,ch:[],vt:0,rm:{},ob:q,pw:0};
  for(q=0;q<def.stages.length;q++)SEC.s.push({st:0});for(q=0;q<def.rooms.length;q++)SEC.rm[def.rooms[q].id]=def.rooms[q];
  Z.th=th;Z.def=null;Z.sid=0;Z.kind='fight';Z.d=(n-1)*6;Z.clear=1;Z.out=-1;Z.sw=0;Z.t=0;Z.alive=0;Z.pk=0;Z.inT=.6;Z.swU=0;Z.slotG=0;Z.lk=0;Z.re=0;Z.mut='';
  loadMap(def);buildWorld();secChunk();svBuild(def);secStock(taken);secVis();
}
function secDepth(st){var s=st?SEC.def.stages[st-1]:null;return (SEC.n-1)*6+(s?s.col+1:3)}
/* 진열대와 숨은 방의 내용물. 섹터 시드로 뽑아 이어하기에서도 같은 물건이 놓임 */
function secStock(taken){
  var mr=Math.random,d0=Z.d,q,o;
  try{for(q=0;q<svObjs.length;q++){o=svObjs[q];if(o.k!=='stall'&&o.k!=='cache')continue;
    Math.random=svRng(SEC.seed+977*(q+1));Z.d=secDepth(o.st);
    if(o.k==='stall')svStock(o);else if(!(taken&&taken[o.room]))secCache(o)}}
  finally{Math.random=mr;Z.d=d0}
}
function secCache(o){
  var d=Z.d,x=o.x,z=o.z,t=o.t2,q;
  if(t==='h_sup'){svLoot('ammo',x,0,z);svLoot('ammo',x+.9,0,z+.5);svLoot('med',x-.9,0,z+.4);svLoot('plate',x+.2,0,z-.9)}
  else if(t==='h_vault'){svLoot('kitB',x+.2,0,z-1);svLoot('scrap',x,0,z,{n:40+d*5});svLoot('scrap',x+.8,0,z+.6,{n:20+d*2});svLoot('key',x-.8,0,z+.5)}
  else if(t==='h_lab'){svLoot('chip',x,0,z);svLoot('scrap',x+.9,0,z+.5,{n:16+d*2})}
  else if(t==='h_med'){svLoot('med',x,0,z);svLoot('med',x+.9,0,z+.5);svLoot('plate',x-.9,0,z+.4);svLoot('plate',x+.2,0,z-.9)}
  else if(t==='h_map'){svLoot('scrap',x,0,z,{n:20+d*2});svLoot('ammo',x+.9,0,z+.5)}
  else if(t==='h_amb'){svLoot('wp',x,0,z,{wi:svRollW(3)});svLoot('chip',x+1,0,z+.6);svLoot('med',x-.9,0,z+.6);svLoot('scrap',x,0,z-1,{n:30+d*3})}
  else{q=svRollW(Math.min(3,2+(d>5?1:0)));svLoot('wp',x,0,z,{wi:q,kit:kitRand(q,1)});svLoot('kitA',x-.2,0,z-1.1);svLoot('ammo',x+1,0,z+.6);svLoot('scrap',x-.9,0,z+.8,{n:24+d*3});if(Math.random()<.4)svLoot('key',x+.4,0,z-1)}
}
/* 벽처럼 수가 많은 인스턴싱 메시는 한 덩어리라 일부만 가릴 수 없음. 108m 격자로 쪼개 두고 먼 덩어리는 그리지 않음.
   덩어리가 늘면 그리기 호출도 늘므로 인스턴스가 많은 것(160개 이상)만 쪼갬 */
function secChunk(){
  var CW=36*CS,l=WOWN.slice(),q,o,i,k,bk,m4=new T.Matrix4(),v=new T.Vector3(),c3=new T.Color(),im,first,n;SEC.ch=[];
  for(q=0;q<l.length;q++){o=l[q];if(!o.isInstancedMesh||o.count<160)continue;bk={};n=0;
    for(i=0;i<o.count;i++){o.getMatrixAt(i,m4);v.setFromMatrixPosition(m4);k=Math.floor(v.x/CW)+'_'+Math.floor(v.z/CW);if(!bk[k]){bk[k]=[];n++}bk[k].push(i)}
    if(n<2)continue;first=1;
    for(k in bk){im=new T.InstancedMesh(o.geometry,o.material,bk[k].length);im.castShadow=o.castShadow;im.receiveShadow=o.receiveShadow;
      for(i=0;i<bk[k].length;i++){o.getMatrixAt(bk[k][i],m4);im.setMatrixAt(i,m4);if(o.instanceColor){o.getColorAt(bk[k][i],c3);im.setColorAt(i,c3)}}
      if(first&&o.userData.dm){im.userData.dm=o.userData.dm;first=0}
      WG.add(im);WOWN.push(im);i=k.split('_');SEC.ch.push({o:im,x0:i[0]*CW,z0:i[1]*CW,x1:i[0]*CW+CW,z1:i[1]*CW+CW,v:1})}
    WG.remove(o);WOWN.splice(WOWN.indexOf(o),1);if(o.dispose)o.dispose()}
}
/* 먼 구역의 소품(상자 · 문 · 기믹)도 그리지 않음 */
function secVis(){
  var b={},q,o,id,cx,cz,e,r;SEC.vis=b;
  for(q=0;q<WG.children.length;q++){o=WG.children[q];if(o.isInstancedMesh||o.isLight)continue;
    if(o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius>8)continue}
    cx=Math.floor(o.position.x/CS);cz=Math.floor(o.position.z/CS);if(cx<0||cz<0||cx>=MW||cz>=MH)continue;id=SEC.def.own[cz*MW+cx];if(!id)continue;
    e=b[id]||(b[id]={l:[],x0:1e9,z0:1e9,x1:-1e9,z1:-1e9,v:1});e.l.push(o);e.x0=Math.min(e.x0,o.position.x);e.x1=Math.max(e.x1,o.position.x);e.z0=Math.min(e.z0,o.position.z);e.z1=Math.max(e.z1,o.position.z)}
}
function secCull(){
  var b=SEC.vis,k,e,dx,dz,v,q,R=Math.min(126,Z.th.L[2]+14);
  for(k in b){e=b[k];dx=Math.max(e.x0-P.x,0,P.x-e.x1);dz=Math.max(e.z0-P.z,0,P.z-e.z1);v=dx*dx+dz*dz<R*R?1:0;if(v!==e.v){e.v=v;for(q=0;q<e.l.length;q++)e.l[q].visible=!!v}}
  for(q=0;q<SEC.ch.length;q++){e=SEC.ch[q];dx=Math.max(e.x0-P.x,0,P.x-e.x1);dz=Math.max(e.z0-P.z,0,P.z-e.z1);v=dx*dx+dz*dz<R*R?1:0;if(v!==e.v){e.v=v;e.o.visible=!!v}}
}
/* 구역 활성화: 적을 배치하고 문을 연다. g는 다가간 문(없으면 구역의 기본 입구), c는 문이 아닌 진입 칸(지름길) */
function secEnter(id,g,c){
  var s=SEC.def.stages[id-1];SEC.cur=id;SEC.s[id].st=2;
  Z.d=(SEC.n-1)*6+s.col+1;Z.kind=s.kind;Z.sid=id;Z.clear=0;Z.t=0;Z.alive=0;Z.pk=0;Z.swU=0;Z.slotG=0;Z.lk=0;Z.re=0;Z.mut=s.mut||'';
  Z.def={spawn:s.spawn,center:s.center,start:c||(g?[g.cx,g.cz]:s.start),nmod:s.nmod,st:s};Z.eg=g||secGateOf(id);
  zonePopulate();if(g){g.tg=1;sGate(g.x,g.z,1)}
  if(Z.d>(ST.zone||0))ST.zone=Z.d;hudC='';mmB=null;
}
/* 확보한 구역 표시: 이어하기와 시험용 건너뛰기에서 사용 */
function secMark(ids){
  var q,g;ids.forEach(function(id){if(SEC.s[id]){SEC.s[id].st=3;SEC.def.stages[id-1].nxt.forEach(function(n){if(SEC.s[n].st===0)SEC.s[n].st=1})}});
  for(q=0;q<svGates.length;q++){g=svGates[q];if(g.sealed)continue;
    if(g.id==='in'||g.id==='lnk'&&SEC.s[g.src].st===3&&SEC.s[g.st].st>=2||g.id==='out'&&SEC.s[g.st].st===3){g.tg=1;g.op=1;gatePose(g);g.cov.dead=1;g.lamp.material.color.setHex(0x7fe0a0)}}
}
/* 문짝 자세: 두 칸 문은 양옆으로 갈라지고, 넓은 셔터는 위로 말려 올라감 */
function gatePose(g){if(g.w>2)g.a.position.y=g.b.position.y=1.65+g.op*3.3;else{g.a.position.z=-g.hw/2-g.op*(g.hw-.05);g.b.position.z=g.hw/2+g.op*(g.hw-.05)}}
function secGateOf(id){for(var q=0;q<svGates.length;q++)if(svGates[q].st===id&&svGates[q].id==='lnk')return svGates[q];return null}
function secAt(id,x,z){ /* 확보한 구역 id 안의 칸 (x,z)에 선 상태로 만듦 */
  var s=SEC.def.stages[id-1];SEC.cur=id;Z.d=(SEC.n-1)*6+s.col+1;Z.kind=s.kind;Z.sid=id;Z.clear=1;Z.t=9;Z.alive=0;Z.def={spawn:s.spawn,center:s.center,start:s.start,nmod:s.nmod,st:s};
  P.x=(x+.5)*CS;P.z=(z+.5)*CS;P.y=0;P.vy=0;P.px=undefined;Z.inT=0;tacReset();
}
/* 시험용: 원하는 구역 번호로 건너뜀. 새 섹터를 만들고 그 열의 구역을 바로 활성화(갈림길은 북쪽 길) */
function secJump(d,kind){
  var n=Math.ceil(d/6),col=(d-1)%6,q,s,id=0,cl=[];svWipe();secMake(n,(Math.random()*4294967296)>>>0,null);
  for(q=0;q<SEC.def.stages.length;q++){s=SEC.def.stages[q];if(s.col<col&&s.lane!==2)cl.push(s.id);else if(s.col===col&&!id)id=s.id}
  secMark(cl);s=SEC.def.stages[id-1];if(kind)s.kind=kind;P.x=(s.start[0]+.5)*CS;P.z=(s.start[1]+.5)*CS;P.y=0;P.vy=0;P.px=undefined;P.yaw=Math.atan2(s.start[0]-s.center[0],s.start[1]-s.center[1]);
  secEnter(id,null);for(q=0;q<svGates.length;q++)if(svGates[q].st===id&&svGates[q].id!=='out'){svGates[q].tg=1}Z.inT=0;flow();
}
/* ---------- 이어하기: 구역 단위 저장 ----------
   구역을 확보할 때와 새 섹터에 도착할 때 저장. 섹터 배치는 시드로 다시 만들고, 확보한 구역 · 연 상자 · 찾은 숨은 방을 되살림.
   이어하면 마지막으로 확보한 구역(새 섹터에 막 도착했으면 승강장)에서 시작.
   저장은 그 판이 끝날 때(사망) 지움. 새 판을 시작해도 첫 구역을 확보하기 전까지는 이전 저장을 남겨 둠: 잘못 누른 새 판으로 긴 진행을 잃지 않게 함.
   bk는 이미 적립한 스프링클: 중단(메인 화면)으로 한 번 정산한 판을 이어서 끝내도 두 번 주지 않음 */
function svSaved(){var s=lsGet(SVK,null);if(!(s&&s.v===2&&s.sec>=1&&s.sec<2000&&s.seed===(s.seed>>>0)&&Array.isArray(s.cl)&&s.inv&&Array.isArray(s.inv.sl)&&s.inv.bag&&Array.isArray(s.am)&&s.st))return null;
  if(s.g!==GEN_V){s.cl=[];s.used=[];s.hid=[];s.cur=0;s.ob=0;s.d=(s.sec-1)*6+1;s.old=1} /* 이전 생성기로 만든 판: 같은 시드라도 배치가 달라 그 섹터의 처음부터 이어 감. 소지품과 기록은 그대로 */
  return s}
function svForget(){try{localStorage.removeItem(SVK)}catch(e){}}
function svSlotOk(sl,w){return SLK[sl]===WP[w].cat} /* 칸 종류: 주무기 2 · 보조 2 · 특수 */
function svSave(){
  if(!SV||NET.on||!SEC)return;var cl=[],used=[],q;
  for(q=1;q<SEC.s.length;q++)if(SEC.s[q].st===3)cl.push(q);if(SEC.n===1&&!cl.length)return;
  for(q=0;q<svObjs.length;q++)if(svObjs[q].used)used.push(q);ST.own=1;
  lsSet(SVK,{v:2,g:GEN_V,at:Date.now(),sec:SEC.n,seed:SEC.seed,th:SEC.thk,cl:cl,cur:SEC.s[SEC.cur]&&SEC.s[SEC.cur].st===3?SEC.cur:0,used:used,hid:Object.keys(SEC.hid),ob:SEC.ob.done?1:0,d:Math.max(1,Z.d),
    hp:Math.round(P.hp),mhp:P.mhp,sh:Math.round(P.sh),gr:P.gr,am:P.am.slice(),cw:swT>0?nextW:CUR,
    inv:{sl:INV.sl.slice(),kit:kitSave(),bag:INV.bag,med:INV.med,plate:INV.plate,key:INV.key,scrap:INV.scrap,mods:INV.mods,mslot:INV.mslot},
    kills:kills,st:{shots:ST.shots,hits:ST.hits,heads:ST.heads,kw:ST.kw,t:Math.round(ST.t),boss:ST.boss,bonus:ST.bonus,perks:ST.perks,zone:ST.zone||0},
    seen:Object.keys(seen),rs:ST.rs||0,bk:ST.bk||0});
}
function svResume(s){
  var q,w,o,taken={},cl,s0,n=function(v,lo,hi){v=+v;return v>=lo?Math.min(hi,v):lo}; /* 숫자가 아니거나 범위를 벗어난 값은 범위 안으로 */
  SV=true;Z={d:0,kind:'',th:null};SEC=null;
  INV={sl:[-1,-1,-1,-1,-1],bag:{},med:n(s.inv.med,0,99)|0,plate:n(s.inv.plate,0,99)|0,key:n(s.inv.key,0,99)|0,scrap:n(s.inv.scrap,0,1e6)|0,mods:[],mslot:n(s.inv.mslot,3,6)|0};
  w=s.inv.sl;if(Array.isArray(w)&&w.length===4)s.inv.sl=[w[0],w[1],w[2],-1,w[3]]; /* 0.9.0의 저장: 보조 칸이 하나 */
  kitReset();for(q=0;q<NSL;q++){w=s.inv.sl[q];if(w===(w|0)&&w>=0&&w<WP.length&&svSlotOk(q,w)&&INV.sl.indexOf(w)<0)INV.sl[q]=w}
  if(INV.sl.every(function(x){return x<0}))INV.sl[2]=9;kitLoad(s.inv.kit);
  for(q in AMQ)INV.bag[q]=n(s.inv.bag[q],0,AMX[q])|0;
  (s.inv.mods||[]).forEach(function(m){if(m&&MODX[m.id]&&!modOwn(m.id)&&INV.mods.length<INV.mslot)INV.mods.push({id:m.id,lv:n(m.lv,1,3)|0})});
  if(Array.isArray(s.hid))s.hid.forEach(function(k){taken[k]=1});
  secMake(n(s.sec,1,1999)|0,s.seed>>>0,typeof s.th==='string'?s.th:null,taken);reset();
  for(q=0;q<WP.length;q++)P.am[q]=INV.sl.indexOf(q)>=0?n(s.am[q],0,999)|0:0;
  P.rs=svRs();P.gr=n(s.gr,0,9)|0;P.mhp=n(s.mhp,P.mhp,P.mhp+200);P.hp=+s.hp>=1?Math.min(P.mhp,+s.hp):P.mhp;P.sh=n(s.sh,0,120);P.yaw=-Math.PI/2;modApply();
  kills=n(s.kills,0,1e6)|0;ST.shots=n(s.st.shots,0,1e9)|0;ST.hits=n(s.st.hits,0,ST.shots)|0;ST.heads=n(s.st.heads,0,ST.hits)|0;ST.t=n(s.st.t,3,1e7);ST.boss=n(s.st.boss,0,999)|0;ST.bonus=n(s.st.bonus,0,1e6)|0;
  if(s.st.kw&&typeof s.st.kw==='object')for(q in s.st.kw)ST.kw[q]=n(s.st.kw[q],0,1e6)|0;
  if(Array.isArray(s.st.perks))ST.perks=s.st.perks.filter(function(x){return typeof x==='string'}).slice(0,200);
  if(Array.isArray(s.seen))s.seen.forEach(function(k){if(BT[k])seen[k]=1});
  ST.zone=n(s.st.zone,0,1e5)|0;ST.rs=(n(s.rs,0,999)|0)+1;ST.bk=n(s.bk,0,1e7)|0;ST.own=1;
  w=INV.sl.indexOf(s.cw)>=0?s.cw:INV.sl.filter(function(x){return x>=0})[0];showGun(w);nextW=w;
  /* 섹터 상태 되살리기 */
  cl=s.cl.filter(function(id){return id===(id|0)&&id>=1&&id<SEC.s.length});secMark(cl);
  if(Array.isArray(s.used))s.used.forEach(function(i){o=svObjs[i];if(o&&(o.k==='trap'||o.k==='evt')){o.used=1;hazRestore(o)}else if(o&&SVU[o.k]){o.used=1;if(o.lid)o.lid.rotation.x=-1.9;if(o.cr){o.cr.visible=false;o.rg.visible=false}}});obRestore({d:s.ob===1});
  for(q=0;q<svObjs.length;q++){o=svObjs[q];if(o.k==='hid'&&taken[o.room])svReveal(o,1)}
  s0=cl.indexOf(s.cur)>=0?s.cur:cl.length?cl[cl.length-1]:0;
  if(s0){o=SEC.def.stages[s0-1];secAt(s0,o.center[0],o.center[1])}else{secEnter(1,null);Z.inT=1.4}
  flow();svLight(9);s.rs=ST.rs;if(s.old){delete s.old;s.g=GEN_V;note('섹터 구조가 새로워져 섹터 '+SEC.n+'의 처음부터 이어 갑니다')}lsSet(SVK,s);
}
function signTex(a,b,col){
  var c=document.createElement('canvas'),g;c.width=512;c.height=128;g=c.getContext('2d');g.fillStyle='#17181c';g.fillRect(0,0,512,128);g.strokeStyle=col;g.lineWidth=6;g.strokeRect(5,5,502,118);
  g.fillStyle=col;g.fillRect(5,5,22,118);g.textBaseline='middle';g.fillStyle='#C1BDC6';g.font='bold 30px sans-serif';g.fillText(a,48,40);g.fillStyle='#EEECE9';g.font='bold 52px sans-serif';g.fillText(b,46,88);
  var t=new T.CanvasTexture(c);svTx.push(t);return t;
}
/* 격벽문: 좌우로 갈라져 벽 속으로 들어감. sealed는 막힌 쪽 끝의 장식 */
/* 격벽문. (gx,gz): 문 안쪽 첫 칸, d: 지나가는 방향(0 동 · 1 남 · 3 북), w: 폭(칸). 문짝은 문면을 따라 양쪽으로 갈라짐.
   face: 표시등과 표지가 붙는 쪽(-1 출발 쪽, 1 도착 쪽) */
function mkGate(gx,gz,kind,n,sealed,face,d,w){
  d=d||0;w=w||2;
  var hz=d===0,hw=w*CS/2,px=hz?gx*CS:gx*CS+hw,pz=hz?gz*CS+hw:d===1?gz*CS:(gz+1)*CS,g=new T.Group(),mD=tDoor._dm||(tDoor._dm=WMT(tDoor,0x303038,34,.03)),a,b,o,cov=null,lamp,k=w/2;
  g.position.set(px,0,pz);g.rotation.y=hz?0:d===1?-Math.PI/2:Math.PI/2; /* 남 · 북 방향 문은 돌려 세움. 로컬 -x가 출발 쪽 */
  a=sh(box(.3,3.3,3,mD,0,1.65,-hw/2,g),true,true);b=sh(box(.3,3.3,3,mD,0,1.65,hw/2,g),true,true);a.scale.z=k;b.scale.z=-k;
  box(.46,.24,6.04,LM(0x2a2d33),0,3.42,0,g).scale.z=k;
  lamp=new T.Mesh(GEO['.5_.1_.2']||(GEO['.5_.1_.2']=new T.BoxGeometry(.5,.1,.2)),new T.MeshBasicMaterial({color:0xff5a4a}));svTx.push(lamp.material);lamp.rotation.y=Math.PI/2;lamp.position.set(face*.26,3.08,0);g.add(lamp);
  if(w>2){o=new T.Mesh(GEO['.5_.1_.2'],lamp.material);o.rotation.y=Math.PI/2;o.position.set(face*.26,3.08,-hw+1.2);g.add(o);o=new T.Mesh(GEO['.5_.1_.2'],lamp.material);o.rotation.y=Math.PI/2;o.position.set(face*.26,3.08,hw-1.2);g.add(o);
    for(o=-1;o<2;o+=2)box(.34,.5,.5,LM(0xc9a43a),0,.25,o*(hw-.25),g);
    box(.34,.16,3,LM(0xc9a43a),0,-1.5,0,a);box(.34,.16,3,LM(0xc9a43a),0,-1.5,0,b);for(o=0;o<3;o++){box(.33,.05,3,LM(0x1c1e22),0,-.7+o*.75,0,a);box(.33,.05,3,LM(0x1c1e22),0,-.7+o*.75,0,b)}} /* 넓은 셔터: 표시등 셋, 문설주 밑 경고색, 아랫단 경고 띠와 가로 살 */
  if(!sealed){cov=hz?addCov(px-.2,pz-hw,px+.2,pz+hw,0,3.3,3):addCov(px-hw,pz-.2,px+hw,pz+.2,0,3.3,3);if(hz)addCov(px-.2,pz-hw,px+.2,pz+hw,3.3,WH-3.3,5);else addCov(px-hw,pz-.2,px+hw,pz+.2,3.3,WH-3.3,5);
    box(.4,WH-3.54,6,wmat(tConn),0,3.54+(WH-3.54)/2,0,g).scale.z=k;
    if(kind){o=new T.Mesh(GEO.sgn||(GEO.sgn=new T.PlaneGeometry(4.6,1.15)),new T.MeshBasicMaterial({map:kind==='next'?signTex(TRV[SEC.trv],ZKN.next,ZKC.next):signTex('다음 구역',ZKN[kind],ZKC[kind])}));svTx.push(o.material);o.position.set(face*.215,4.55,0);o.rotation.y=face*Math.PI/2;g.add(o)}}
  WG.add(g);return {g:g,a:a,b:b,cov:cov,op:0,tg:0,x:px,z:pz,cx:gx,cz:gz,kind:kind,n:n,sealed:sealed,lamp:lamp,id:'',st:0,src:0,d:d,w:w,hw:hw,dx:hz?1:0,dz:hz?0:d===1?1:-1};
}
function svBuild(def){
  var q,o,e=def.entry,mdk=mDk||(mDk=PM(0x2b2930));for(q=0;q<svTx.length;q++)svTx[q].dispose();svTx=[];svGates=[];svObjs=[];LOOT=[];USE=null; /* 이전 구역의 표지 · 화면 질감 해제 */
  svGates.push(mkGate(e.x,e.z,null,-1,true,1));
  def.gates.forEach(function(gt){var g=mkGate(gt.x,gt.z,gt.id==='out'?'next':gt.id==='lnk'?def.stages[gt.st-1].kind:null,gt.id==='out'?gt.n:-1,false,gt.id==='in'?1:-1,gt.d,gt.w);g.id=gt.id;g.st=gt.st;g.src=gt.src||0;svGates.push(g)});
  def.exits.forEach(function(ex){svGates.push(mkGate(ex.x+def.len,ex.z,null,-1,true,-1))});
  def.objs.forEach(function(d){
    var x=(d.x+.5)*CS,z=(d.z+.5)*CS,g=new T.Group(),ob={k:d.k,x:x,z:z,cx:d.x,cz:d.z,g:g,used:0,t:Math.random()*5,st:d.st||(d.room&&SEC.rm[d.room]?SEC.rm[d.room].st:0),room:d.room||0,e:d.e,t2:d.t,cut:d.cut,ns:d.ns,smug:d.smug},m,c,fz=d.r?1:-1;g.position.set(x,0,z);
    if(d.k==='box'||d.k==='lock'){m=lmat(d.k==='lock'?0x7a4a4a:0x5f7a6a);sh(box(1.1,.5,.7,m,0,.27,0,g),true,true);ob.lid=new T.Group();ob.lid.position.set(0,.52,-.35);g.add(ob.lid);
      sh(box(1.14,.14,.74,m,0,.07,.35,ob.lid),true,true);box(1.16,.05,.12,LM(d.k==='lock'?0xd9776c:0xd9b340),0,.1,.35,ob.lid);box(.16,.14,.05,mdk,0,.4,.37,g);box(.08,.3,.72,mdk,-.42,.27,0,g);box(.08,.3,.72,mdk,.42,.27,0,g);
      g.rotation.y=(d.x*5+d.z*3)%4*Math.PI/2;addCov(x-.5,z-.5,x+.5,z+.5,0,.66,6)}
    else if(d.k==='stall'){sh(box(1.3,.9,.7,mdk,0,.45,-.6,g),true,true);box(1.36,.06,.78,LM(0x4a4f57),0,.93,-.6,g);o=box(1.1,.7,.08,mdk,0,1.45,-.86,g);o.rotation.x=-.2;
      box(.08,.5,.08,mdk,-.5,1.12,-.8,g);box(.08,.5,.08,mdk,.5,1.12,-.8,g);
      ob.scr=new T.Mesh(GEO.scr||(GEO.scr=new T.PlaneGeometry(1,.6)),new T.MeshBasicMaterial({color:0xffffff}));svTx.push(ob.scr.material);ob.scr.position.set(0,1.46,-.81);ob.scr.rotation.x=-.2;g.add(ob.scr);if(d.r)g.rotation.y=Math.PI;addCov(x-.65,z+(fz>0?.25:-.95),x+.65,z+(fz>0?.95:-.25),0,.96,6)}
    else if(d.k==='perk'){box(1.2,.24,1.2,mdk,0,.12,0,g);box(.8,.2,.8,LM(0x3a3f47),0,.34,0,g);ob.cr=new T.Mesh(GEO.pkc||(GEO.pkc=new T.OctahedronGeometry(.42)),LMAT.pkc||(LMAT.pkc=new T.MeshBasicMaterial({color:0x8fb8ff})));ob.cr.scale.y=1.5;ob.cr.position.y=1.5;g.add(ob.cr);
      o=new T.Mesh(GEO.pkr||(GEO.pkr=new T.TorusGeometry(.7,.04,6,28)),LMAT.pkr||(LMAT.pkr=new T.MeshBasicMaterial({color:0x6FA8F0})));o.rotation.x=Math.PI/2;o.position.y=1.5;g.add(o);ob.rg=o;svTx.push(glow(0x6FA8F0,3.4,g,1.5).material);addCov(x-.6,z-.6,x+.6,z+.6,0,.46,6)}
    else if(d.k==='hid'){g.position.set((d.x+1)*CS,0,(d.z+.5)*CS);ob.x=(d.x+1)*CS;hidBuild(d,ob,g)}
    else if(d.k==='vent'){o=new T.Mesh(GEO.vnt||(GEO.vnt=new T.CylinderGeometry(.7,.76,.08,12)),mdk);o.position.y=.04;g.add(o);for(q=-2;q<3;q++)box(1,.03,.08,LM(0x16181c),0,.09,q*.2,g);ob.on=0}
    else if(OBU[d.k])obBuild(d,ob,g,x,z);
    else if(d.k==='trap')trapBuild(d,ob,g,x,z);
    else if(d.k==='evt')evtBuild(d,ob,g,x,z);
    else if(d.k==='pod'||d.k==='sentry'||d.k==='cache'||d.k==='mine'){ob.g=null;svObjs.push(ob);return}
    WG.add(g);svObjs.push(ob)});
}
/* ---------- 적 배치 ---------- */
function svPickT(d,cnt){var p=Z.th.pool,t=0,q,r;function okT(e){return d>=e[1]&&!(e[3]&&(cnt[e[0]]||0)>=e[3])}
  for(q=0;q<p.length;q++)if(okT(p[q]))t+=p[q][2];r=Math.random()*t;for(q=0;q<p.length;q++)if(okT(p[q])){r-=p[q][2];if(r<0)return p[q][0]}return 'rifle'}
/* 병력은 분대(2~4명)로 묶어 입구에서 먼 거점부터 배치. 첫 방에는 적이 서 있지 않아 자리를 잡을 시간이 생김 */
function zonePopulate(){
  var def=Z.def,d=Z.d,kind=Z.kind,sp0=def.spawn.filter(function(c){return c[2]===0}),hi=def.spawn.filter(function(c){return c[2]>0}),q,j,k,n=0,b,c,tp,el,s,sz,near,
      hm=1+.07*(d-1),fd=new Int16Array(NN),anc=[],cnt={};ZSP=1;wave=d;tacReset();
  function put(tp,c,el){var b=addBot(tp,c,hm,el);b.rot=Math.random()*6.28;b.cd=.7+Math.random();return b}
  function anchor(){var best=null,bs=-1e9,t,c,m,v;for(t=0;t<16&&sp0.length;t++){c=sp0[Math.random()*sp0.length|0];v=fd[(c[1]*MW+c[0])*2];if(v>900)continue;m=99;
      for(j=0;j<anc.length;j++)m=Math.min(m,Math.abs(anc[j][0]-c[0])+Math.abs(anc[j][1]-c[1]));
      v=Math.min(v,12)+Math.min(m,8)*1.5-(v<6?20:0)+Math.random()*2;if(v>bs){bs=v;best=c}}return best}
  flow({x:(def.start[0]+.5)*CS,z:(def.start[1]+.5)*CS,y:0},fd);
  if(kind==='fight')n=Math.min(d>=31?20:d>=19?18:16,4+Math.round(d*.8)+(Math.random()*3|0)+(def.nmod-1)*2);
  if(Z.mut==='swarm'&&kind!=='boss')n=Math.min(22,Math.round(Math.max(n,4+Math.round(d*.4))*1.4));
  else if(kind==='elite')n=4+Math.round(d*.4);
  else if(kind==='boss'){tp=SVB[((d/6|0)-1)%SVB.length];bossB=addBot(tp,[def.center[0],def.center[1],0],.6+d*.04);bossB.rot=-Math.PI/2;if(bossB.fly&&ZC)bossB.y=Math.min(bossB.y,4.2);sRoar();n=tp==='bastion'?3:tp==='phantom'||tp==='warden'||tp==='siren'?2:0}
  while(n>0){sz=Math.min(n,2+(Math.random()*3|0));c=anchor();if(!c)break;anc.push(c);s=sqNew((c[0]+.5)*CS,(c[1]+.5)*CS);
    near=sp0.filter(function(o){return Math.abs(o[0]-c[0])+Math.abs(o[1]-c[1])<=2&&Math.abs(fd[(o[1]*MW+o[0])*2]-fd[(c[1]*MW+c[0])*2])<=3});
    for(q=0;q<sz;q++){tp=q===0?'rifle':svPickT(d,cnt);if(tp==='lead'&&sz<3)tp='rifle';cnt[tp]=(cnt[tp]||0)+1;
      el=kind==='elite'?q<Math.ceil(sz*.5):Z.mut==='elite'?Math.random()<.4:d>=4&&Math.random()<(d>=25?.16:d>=13?.11:.07);k=near[Math.random()*near.length|0]||c;
      if(tp==='k9')for(j=0;j<2;j++)sqJoin(s,put(tp,k,0));else sqJoin(s,put(tp,k,el&&tp!=='scout'))}
    n-=sz}
  if(kind==='elite'&&d>=3&&SQ.length)sqJoin(SQ[0],put('jugg',anc[0],0));
  /* 깊은 전투 구역에는 중장 돌격병 보장: 13구역부터 1기, 25구역부터 2기 */
  if(kind==='fight'&&d>=13&&SQ.length){sqJoin(SQ[0],put('jugg',anc[0],0));if(d>=25&&SQ.length>1)sqJoin(SQ[1],put('jugg',anc[1]||anc[0],0))}
  /* 키카드 목표: 이 구역의 첫 분대에 지휘관 */
  if(SEC.ob.k==='key'&&!SEC.ob.done&&!SEC.ob.card&&SEC.ob.st[0]===Z.sid&&SQ.length){b=put('lead',anc[0],1);obCmd(b);sqJoin(SQ[0],b)}
  /* 높은 곳(발코니 · 단상)에는 지정사수 */
  if((kind==='fight'||kind==='elite')&&hi.length&&Math.random()<.6+d*.03){c=hi[Math.random()*hi.length|0];s=sqNew((c[0]+.5)*CS,(c[1]+.5)*CS);sqJoin(s,put(d>=2?'marks':'rifle',c,0))}
  svObjs.forEach(function(o){
    if(o.st!==Z.sid)return; /* 이 구역의 기믹만 */
    if(o.k==='pod'){b=addBot('pod',[o.cx,o.cz,0],hm);b.x=o.x;b.z=o.z}
    else if(o.k==='sentry'){b=put('sentry',[o.cx,o.cz,0],0);b.x=o.x;b.z=o.z;b.idle=1;b.sp*=.86}
    else if(o.k==='mine'){b=addBot('mine',[o.cx,o.cz,0],1);b.x=o.x;b.z=o.z}});
  ZSP=0;hudC='';say('구역 '+d+(kind==='fight'?'':' · '+ZKN[kind]));mutPopulate();
  if(kind==='boss')note(BT[bossB.tp].n+' 출현');
}
/* 상점 진열: 구역마다 무기 2 · 소모품 */
function svStock(o){
  var n=0,q,pool,it;for(q=0;q<svObjs.length;q++)if(svObjs[q].k==='stall'&&svObjs[q]!==o&&svObjs[q].it)n++;
  pool=[['wp'],['ammo'],['kitA'],['med'],['chip'],['wp'],['plate'],['gren'],['key']];it=o.smug?['wp','chip','kitB'][Math.random()*3|0]:pool[n%pool.length][0];o.it={k:it};
  if(o.smug){if(it==='wp'){o.it.wi=svRollW(3);o.it.p=78;o.it.n=WP[o.it.wi].n}else if(it==='chip'){o.it.p=42;o.it.n='모듈 칩'}else{o.it.p=66;o.it.n=KITN.kitB}svScreen(o);return} /* 밀수 상인: 최상급 무기 · 모듈 칩을 40% 싸게 */
  if(it==='wp'){o.it.wi=svRollW(0);o.it.p=[45,80,130][WP[o.it.wi].tier-1];o.it.n=WP[o.it.wi].n}
  else if(it==='ammo'){o.it.at=svNeed();o.it.p=18;o.it.n=AMN[o.it.at]+' ×'+AMQ[o.it.at]*2}
  else{o.it.p={med:28,plate:22,gren:16,key:35,chip:70,kitA:55}[it];o.it.n={med:'구급상자',plate:'방탄판',gren:'수류탄 ×2',key:'열쇠',chip:'모듈 칩',kitA:KITN.kitA}[it]}
  svScreen(o);
}
function svScreen(o){
  var c=document.createElement('canvas'),g;c.width=320;c.height=192;g=c.getContext('2d');g.fillStyle='#14161a';g.fillRect(0,0,320,192);g.strokeStyle='#F0CC55';g.lineWidth=5;g.strokeRect(4,4,312,184);
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#EEECE9';g.font='bold '+(!o.used&&o.it.n.length>7?30:40)+'px sans-serif';g.fillText(o.used?'품절':o.it.n,160,70);
  g.fillStyle=o.used?'#C1BDC6':'#F0CC55';g.font='bold 34px sans-serif';g.fillText(o.used?'-':'고철 '+o.it.p,160,136);
  if(o.scr.material.map)o.scr.material.map.dispose();o.scr.material.map=new T.CanvasTexture(c);svTx.push(o.scr.material.map);o.scr.material.needsUpdate=true;
}
/* ---------- 전리품 ---------- */
function svNeed(){ /* 들고 있는 무기 중 재고가 가장 부족한 탄종 */
  var best='p',bv=9,q,w,v,dry=1,sec=0;for(q=0;q<NSL;q++){if(INV.sl[q]<0)continue;w=WP[INV.sl[q]];if(w.melee)continue;if(w.cat===0&&INV.bag[w.at]+P.am[INV.sl[q]]>0)dry=0;if(w.cat===1&&w.at==='p')sec=1;
    v=INV.bag[w.at]/AMX[w.at]+Math.random()*.15;if(v<bv){bv=v;best=w.at}}
  if(dry&&sec&&INV.bag.p<AMX.p*.6&&Math.random()<.55)return 'p'; /* 주무기 탄약이 바닥나면 권총탄이 더 자주 나와 보조 무기로 버틸 수 있음 */
  return Math.random()<.15?'prshbxe'.charAt(Math.random()*7|0):best;
}
function svRollW(tier){ /* tier 0: 구역 깊이에 따른 등급 */
  var d=Z.d,r=Math.random(),t=tier||(d<3?(r<.7?1:2):d<6?(r<.35?1:r<.8?2:3):(r<.2?1:r<.65?2:3)),l,q,w;
  for(q=0;q<12;q++){l=WTIER[t-1];w=l[Math.random()*l.length|0];if(INV.sl.indexOf(w)<0)return w}return w;
}
function lmat(col,em){var k=col+'_'+(em||0);return LMAT[k]||(LMAT[k]=em?new T.MeshBasicMaterial({color:col}):PM(col,{sh:50}))}
function svLoot(k,x,y,z,o){
  o=o||{};var g=new T.Group(),q,m,col=0xd3bba3,l={k:k,x:x,y:y,z:z,g:g,wi:o.wi,am:o.am,at:o.at,n:o.n,kit:o.kit||null,t:0};
  if(k==='wp'){if(WP[o.wi].snd)gunWarm([WP[o.wi].snd]);m=kitProp(o.wi,l.kit);m.scale.setScalar(1.5);m.rotation.z=.5;g.add(m);if(l.am===undefined)l.am=WP[o.wi].mag;col=[0xf0cc55,0x6fa8f0,0xb98cf5][WP[o.wi].cat]}
  else if(k==='ammo'){l.at=l.at||svNeed();col=AMC[l.at];box(.4,.24,.26,lmat(0x4a5246),0,0,0,g);box(.42,.06,.28,lmat(col),0,.07,0,g);box(.1,.05,.03,lmat(0x2b2930),0,.02,.14,g)}
  else if(k==='med'){col=0x8fe0a0;box(.4,.28,.2,lmat(0xe6ebe6),0,0,0,g);box(.2,.07,.02,lmat(0x4fb870,1),0,0,.105,g);box(.07,.2,.02,lmat(0x4fb870,1),0,0,.105,g);box(.14,.04,.06,lmat(0x2b2930),0,.16,0,g)}
  else if(k==='plate'){col=0x7fa0e0;m=new T.Mesh(GEO.plt||(GEO.plt=new T.CylinderGeometry(.26,.26,.06,6)),lmat(0x6f88b8));m.rotation.x=Math.PI/2;g.add(m);box(.2,.2,.02,lmat(0x9fb4d6),0,0,.04,g)}
  else if(k==='chip'){col=0x8fb8ff;m=new T.Mesh(GEO.chp||(GEO.chp=new T.CylinderGeometry(.2,.2,.05,6)),lmat(0x3a4a66));m.rotation.x=Math.PI/2;g.add(m);box(.16,.16,.03,lmat(0x8fb8ff,1),0,0,.03,g);box(.3,.03,.02,lmat(0xdfe8ff,1),0,0,.045,g);box(.03,.3,.02,lmat(0xdfe8ff,1),0,0,.045,g)}
  else if(k==='key'){col=0xf2d37a;box(.3,.2,.02,lmat(0xf2d37a,1),0,0,0,g);box(.1,.06,.03,lmat(0x2b2930),-.06,.04,0,g)}
  else if(k==='kitA'||k==='kitB'){col=k==='kitA'?0x7fd6c2:0xf0a04a;box(.44,.2,.3,lmat(0x3a3f47),0,0,0,g);box(.46,.05,.32,lmat(col,1),0,.05,0,g);box(.12,.06,.04,lmat(0x2b2930),0,.02,.16,g);box(.2,.04,.04,lmat(0x8a8f98),0,.14,0,g)}
  else if(k==='card'){col=0xffd24a;box(.36,.24,.02,lmat(0x2f6fd0,1),0,0,0,g);box(.36,.05,.03,lmat(0xffd24a,1),0,.06,0,g);box(.1,.08,.03,lmat(0xdfe8ff,1),-.09,-.04,0,g)}
  else if(k==='gren'){col=0xd9776c;m=new T.Mesh(GEO.grn||(GEO.grn=new T.SphereGeometry(.14,10,8)),lmat(0x5a5a36));m.scale.y=1.25;g.add(m);box(.28,.05,.28,lmat(0xff8a78,1),0,0,0,g);box(.06,.08,.06,lmat(0x5a5a36),0,.19,0,g)}
  else{col=0xc9c2b4;l.n=l.n||5;for(q=0;q<3;q++){m=box(.16,.1,.16,lmat(0x8a8f98),Math.cos(q*2.1)*.13,q*.04-.04,Math.sin(q*2.1)*.13,g);m.rotation.set(q,q*2,q*.7)}m=new T.Mesh(GEO.nut||(GEO.nut=new T.TorusGeometry(.09,.035,6,6)),lmat(0xb0a48c));m.rotation.x=1.2;m.position.y=.1;g.add(m)}
  m=new T.Mesh(GEO.lrg||(GEO.lrg=new T.RingGeometry(.4,.47,20)),LMAT['r'+col]||(LMAT['r'+col]=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false})));
  m.rotation.x=-Math.PI/2;m.position.y=-.5;g.add(m);l.rg=m;WG.add(g);LOOT.push(l);return l;
}
function svRemove(l){var n=LOOT.indexOf(l);if(n>=0)LOOT.splice(n,1);WG.remove(l.g)}
/* 처치 보상 */
function svDrop(b){
  var r=Math.random(),y=floorSafe(b),d=Z.d,a;
  if(b.cmd&&SEC.ob&&!SEC.ob.done){SEC.ob.card=1;svLoot('card',b.x-.9,y,b.z-.5);note('지휘관 처치 · 보안 키카드 드롭');hudC=''}
  if(b.boss){a=svRollW(3);svLoot('wp',b.x+1.4,y,b.z,{wi:a,kit:kitRand(a,2)});svLoot('kitB',b.x-1.6,y,b.z-.6);svLoot('med',b.x-1.2,y,b.z+.8);svLoot('plate',b.x,y,b.z-1.4);svLoot('scrap',b.x-.8,y,b.z-1,{n:40+d*4});svLoot('key',b.x+.6,y,b.z+1.3);return}
  if(BT[b.tp].stat){if(b.tp==='sentry')svLoot('scrap',b.x,y,b.z,{n:8+(Math.random()*6|0)});return}
  if(b.el){svLoot('scrap',b.x,y,b.z,{n:12+(Math.random()*8|0)});if(Math.random()<.1)svLoot('kitA',b.x-.8,y,b.z+.6);if(Math.random()<.45){a=Math.random()<.5;svLoot(a?'key':'wp',b.x+.9,y,b.z+.4,a?null:{wi:svRollW(0)})}return}
  if(b.tp==='mite'||b.tp==='hatch'){if(r<.12)svLoot('scrap',b.x,y,b.z,{n:2});return}
  if(r<.4)svLoot('scrap',b.x,y,b.z,{n:3+(Math.random()*6|0)});else if(r<.66)svLoot('ammo',b.x,y,b.z);else if(r<.72)svLoot('med',b.x,y,b.z);else if(r<.76)svLoot('plate',b.x,y,b.z);else if(r<.8)svLoot('gren',b.x,y,b.z);
}
/* ---------- 무기 슬롯 · 가방 ---------- */
function swapW(n){P.rsh=0;P.bq=0;nextW=n;swT=.26*(WP[n].cat===1?.7:1)*(WP[n].sw||1); /* 보조 무기는 30% 빨리 꺼냄 */P.rel=0;adsT=false;setAim();sSwitch();hudC=''}
function svSel(s){if(state!=='play'||swT>0)return;var w=INV.sl[s];if(w===undefined)return;if(w<0){note(SLN[s]+' 비어 있음');return}if(w!==CUR)swapW(w)}
function svCycle(d){var s=INV.sl.indexOf(CUR),k,n;for(k=1;k<NSL;k++){n=(s+d*k+NSL*2)%NSL;if(INV.sl[n]>=0){svSel(n);return}}}
function svSlotFor(wi){var c=WP[wi].cat,s=INV.sl.indexOf(CUR),a=c===1?2:0;if(c===2)return 4;if(INV.sl[a]<0)return a;if(INV.sl[a+1]<0)return a+1;return s===a||s===a+1?s:a+1} /* 빈 칸 → 들고 있는 칸 → 둘째 칸 */
function svTake(l){
  var wi=l.wi,W=WP[wi],s,old,ok=null;
  if(INV.sl.indexOf(wi)>=0&&W.melee){note(W.n+' 이미 보유');sUi('deny');return}
  if(INV.sl.indexOf(wi)>=0){INV.bag[W.at]=Math.min(AMX[W.at],INV.bag[W.at]+Math.max(l.am,AMQ[W.at]>>1));note(W.n+' 분해 · '+AMN[W.at]+' 회수');sLoot('ammo');svRemove(l);hudC='';return}
  s=svSlotFor(wi);old=INV.sl[s];if(old>=0)ok=kitTake(old);INV.sl[s]=wi;P.am[wi]=l.am;kitGive(wi,l.kit);
  if(INV.bag[W.at]<AMQ[W.at])INV.bag[W.at]=Math.min(AMX[W.at],INV.bag[W.at]+AMQ[W.at]); /* 처음 쓰는 탄종은 조금 딸려 옴 */
  svRemove(l);sLoot('wp');note(W.n+' 습득 · '+SLN[s]);if(W.snd)gunWarm([W.snd]);
  if(old>=0){svLoot('wp',l.x,l.y,l.z,{wi:old,am:P.am[old],kit:ok});P.am[old]=0;if(old===CUR)swapW(wi)}else if(INV.sl.indexOf(CUR)<0)swapW(wi);
  hudC='';
}
function svDropW(s){
  var w=INV.sl[s],n=0,q;if(w<0)return false;for(q=0;q<NSL;q++)if(INV.sl[q]>=0)n++;
  if(n<2){note('마지막 무기는 버릴 수 없음');sUi('deny');return false}
  svLoot('wp',P.x-Math.sin(P.yaw)*1.3,P.y,P.z-Math.cos(P.yaw)*1.3,{wi:w,am:P.am[w],kit:kitTake(w)});P.am[w]=0;INV.sl[s]=-1;
  if(w===CUR){for(q=0;q<NSL;q++)if(INV.sl[q]>=0){showGun(INV.sl[q]);nextW=CUR;P.rel=0;P.rsh=0;break}}
  sLoot('plate');hudC='';return true;
}
function svMed(){if(!SV||state!=='play'&&state!=='inv')return;if(INV.med<=0){note('구급상자 없음');return}if(P.hp>=P.mhp){note('체력 가득');return}INV.med--;P.hp=Math.min(P.mhp,P.hp+MV.med);sLoot('med');note('구급상자 사용 · 체력 +'+MV.med);hudC=''}
function svPlate(){if(!SV||state!=='play'&&state!=='inv')return;if(INV.plate<=0){note('방탄판 없음');return}if(P.sh>=120){note('방어막 가득');return}INV.plate--;P.sh=Math.min(120,P.sh+MV.plate);sLoot('plate');note('방탄판 장착 · 방어막 +'+MV.plate);hudC=''}
/* 가방 화면 */
function invOpen(){
  if(!SV||state!=='play')return;state='inv';firing=false;rmb=false;K={};joyId=lookId=null;jx=jy=0;$('joy').style.display='none';
  try{if(document.exitPointerLock)document.exitPointerLock()}catch(e){}
  invDraw();$('inv').hidden=false;sUi('open');var f=$('inv').querySelector('button:not(:disabled)');if(f)f.focus();
}
function invClose(){if(state!=='inv')return;$('inv').hidden=true;state='play';acc=0;hudC='';sUi('close');try{cv.focus()}catch(e){}relock()}
function invDraw(keep){
  var w=$('invw'),c=$('invc'),a=$('inva'),q,k;w.textContent='';c.textContent='';a.textContent='';
  $('invs').textContent=MDEF.name+' · 고철 '+INV.scrap;
  function row(par,key,name,sub,btns,icn){
    var r=document.createElement('div'),kk=document.createElement('span'),n=document.createElement('span'),b=document.createElement('b'),i=document.createElement('i'),iv=document.createElement('span');r.className='ivr';kk.className='ivk';kk.textContent=key;kk.setAttribute('aria-hidden','true');
    iv.className='ivi';iv.setAttribute('aria-hidden','true');iv.innerHTML=icn||'';
    n.className='ivn';b.textContent=name;i.textContent=sub;n.appendChild(b);n.appendChild(i);r.appendChild(kk);r.appendChild(iv);r.appendChild(n);
    btns.forEach(function(bt){var e=document.createElement('button');e.type='button';e.className='b o';e.textContent=bt[0];e.setAttribute('aria-label',name+' '+bt[0]);if(bt[2]){e.disabled=true}
      e.addEventListener('click',function(){bt[1]();invDraw(bt[0])});r.appendChild(e)});par.appendChild(r)}
  for(q=0;q<NSL;q++)(function(s){var wi=INV.sl[s],W=wi>=0?WP[wi]:null,kt=wi>=0?kitText(wi):'';
    if(!W)row(w,s+1,'비어 있음',SLN[s],[],'');
    else row(w,s+1,W.n+(wi===CUR?' · 장착 중':''),SLN[s]+(W.melee?' · 근접 무기':' · 탄창 '+P.am[wi]+' / '+AMN[W.at]+' '+INV.bag[W.at])+(kt?' · 부품: '+kt:''),[['장착',function(){if(wi!==CUR){showGun(wi);nextW=wi;P.rel=0;P.rsh=0;sSwitch()}},wi===CUR],['버리기',function(){svDropW(s)}]],ic('w-'+WIC[wi]))})(q);
  $('invmh').textContent='증강 모듈 '+INV.mods.length+' / '+INV.mslot;var mb=$('invm');mb.textContent='';
  if(!INV.mods.length)row(mb,'','장착한 모듈 없음','증강실 단말, 보스 격파, 모듈 칩으로 획득',[],ic('chip'));
  INV.mods.forEach(function(e,n){var m=MODX[e.id];row(mb,'',m[1]+' '+modStars(e.lv),MCAT[m[2]][0]+' · '+m[3](e.lv),[['분해',function(){modScrap(n)}]],'<svg class="ic" viewBox="0 0 24 24" style="color:'+MCAT[m[2]][1]+'">'+m[5]+'</svg>')});
  row(c,'H','구급상자 ×'+INV.med,'체력 '+MV.med+' 회복',[['사용',svMed,INV.med<=0||P.hp>=P.mhp]],ic('med'));
  row(c,'B','방탄판 ×'+INV.plate,'방어막 '+MV.plate+' 추가',[['사용',svPlate,INV.plate<=0||P.sh>=120]],ic('plate'));
  row(c,'G','수류탄 ×'+P.gr,'투척',[],ic('gren'));row(c,'','열쇠 ×'+INV.key,'잠긴 보급 상자 개방',[],ic('key'));row(c,'','고철 '+INV.scrap,'상점 화폐',[],ic('scrap'));
  for(k in AMN){var d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.innerHTML=ic('a-'+k);t.appendChild(document.createTextNode(AMN[k]));v.textContent=INV.bag[k];d.appendChild(t);d.appendChild(v);a.appendChild(d)}
  if(keep){var bs=$('inv').querySelectorAll('button:not(:disabled)'),f=null;for(q=0;q<bs.length;q++)if(bs[q].textContent===keep){f=bs[q];break}(f||$('invx')).focus()}
}
/* ---------- 상호작용 ---------- */
function svScan(){
  var fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),best=null,bd=2.7,q,o,d,dx,dz,t='',s,W;
  function chk(x,z,r){dx=x-P.x;dz=z-P.z;d=Math.hypot(dx,dz);return d<r&&d<bd&&(d<1.1||(dx*fx+dz*fz)/d>.25)}
  for(q=0;q<LOOT.length;q++){o=LOOT[q];if((o.k==='wp'||o.k==='chip'||o.k==='kitA'||o.k==='kitB')&&Math.abs(o.y-P.y)<1.8&&chk(o.x,o.z,2.4)){bd=d;best={t:o.k,o:o}}}
  for(q=0;q<svObjs.length;q++){o=svObjs[q];if(o.used||o.run>0||!(SVU[o.k]||o.k==='hid'&&(o.e==='crate'||o.e==='sdoor')))continue;if(chk(o.x,o.z,o.k==='hid'?3.4:2.7)){bd=d;best={t:o.k,o:o}}}
  if(best){o=best.o;
    if(best.t==='wp'){W=WP[o.wi];if(INV.sl.indexOf(o.wi)>=0)t=W.n+' 분해 · 탄약 회수';else{s=INV.sl[svSlotFor(o.wi)];t=W.n+' 줍기 · '+CATN[W.cat]+(o.kit?' · 부품 '+kitCount(o.kit)+'개':'')+(s>=0?' · 내려놓는 무기: '+WP[s].n:'')}}
    else if(best.t==='chip')t='모듈 칩 분석 · 증강 모듈 선택';
    else if(best.t==='kitA'||best.t==='kitB')t=KITN[best.t]+' 사용 · 무기 개조';
    else if(best.t==='box')t='보급 상자 열기';else if(best.t==='lock')t=INV.key>0?'잠긴 상자 열기 · 열쇠 1개 사용':'잠긴 상자 · 열쇠 필요';
    else if(best.t==='stall')t=o.it.n+' 구매 · 고철 '+o.it.p+(INV.scrap<o.it.p?' · 부족':'');else if(OBU[best.t])t=obText(o);else if(best.t==='hid')t=hidText(o);else if(best.t==='evt')t=EVT[o.ev][0]+' 살펴보기';else t='증강 선택';best.txt=t}
  USE=best;t=best?best.txt:'';if(_sv.use!==t){_sv.use=t;$('usek').textContent=keyName(BIND.use);$('uset').textContent=t;if(best)$('usei').innerHTML=ic({wp:'w-'+WIC[best.o.wi||0],chip:'chip',box:'supply',lock:'key',stall:'shop',perk:'chip',gen:'pw',term:'term',kitA:'kit',kitB:'kit'}[best.t]||'use');$('use').hidden=!t;if(t&&$('useb').hidden)PADV.usebt=performance.now();$('useb').hidden=!t;$('useb').setAttribute('aria-label',t||'상호작용')}
}
function svUse(){
  if(!SV||state!=='play'||!USE)return;var o=USE.o,t=USE.t,it,q,a;
  if(t==='wp'){svTake(o)}
  else if(t==='chip'){svRemove(o);sLoot('key');USE=null;useT=0;modOpen();return}
  else if(t==='kitA'||t==='kitB'){USE=null;useT=0;kitOpen(o);return}
  else if(t==='box'||t==='lock'){
    if(t==='lock'){if(INV.key<=0){note('열쇠 필요');sUi('deny');return}INV.key--}
    o.used=1;o.lid.rotation.x=-1.9;clack(0,700,.2,2);clack(.12,1500,.14,3);puff(o.x,.7,o.z,8,2,.8,.78,.7,.5);
    if(t==='lock'){svLoot('wp',o.x+1.1,0,o.z,{wi:svRollW(Math.random()<.5?3:2)});if(Math.random()<.45)svLoot('kitA',o.x-.2,0,o.z-1.1);svLoot('plate',o.x-1,0,o.z+.5);svLoot('med',o.x,0,o.z+1.1)}
    else{svLoot('ammo',o.x+1,0,o.z+.3);a=Math.random();svLoot(a<.3?'med':a<.55?'gren':a<.75?'plate':'ammo',o.x-.9,0,o.z+.6,a>=.75?{at:'prshbxe'.charAt(Math.random()*7|0)}:null);
      svLoot('scrap',o.x,0,o.z+1.1,{n:6+(Math.random()*8|0)});if(Math.random()<.22)svLoot('wp',o.x+.2,0,o.z-1.1,{wi:svRollW(0)})}
  }else if(t==='stall'){it=o.it;if(INV.scrap<it.p){note('고철 부족');sUi('deny');return}
    INV.scrap-=it.p;o.used=1;sUi('buy');
    if(it.k==='wp')svLoot('wp',o.x,0,o.z+.9,{wi:it.wi});else if(it.k==='chip'||it.k==='kitA'||it.k==='kitB')svLoot(it.k,o.x,0,o.z+.9);else if(it.k==='ammo')INV.bag[it.at]=Math.min(AMX[it.at],INV.bag[it.at]+AMQ[it.at]*2);
    else if(it.k==='med')INV.med++;else if(it.k==='plate')INV.plate++;else if(it.k==='gren')P.gr=Math.min(5+PK.grx,P.gr+2);else INV.key++;
    note(it.n+' 구매');svScreen(o)}
  else if(OBU[t])obStart(o);
  else if(t==='hid')hidUse(o);
  else if(t==='evt'){USE=null;useT=0;evtOpen(o);return}
  else if(t==='perk'){o.used=1;o.cr.visible=false;o.rg.visible=false;ringFx(o.x,0,o.z,0x6FA8F0,6,.6);openPick()}
  USE=null;useT=0;hudC='';
}
/* ---------- 매 틱 ---------- */
function svNoise(r){r*=MV.noise;if(r>zNoise||zNoiseT<=0)zNoise=r;zNoiseT=.25;tacNoise(r)}
/* 대기 중인 적: 시야에 들어오거나, 가까이 오거나, 총성을 듣거나, 맞으면 깨어남 */
function svWake(b){
  var d=Math.hypot(P.x-b.x,P.z-b.z),w=b.hp<b.mhp||d<4.5||zNoiseT>0&&d<zNoise,q,o;
  if(!w&&d<19){b.vt=(b.vt||0)-1;if(b.vt<=0){b.vt=10+(Math.random()*6|0);w=los(b.x,b.y+1.6*b.sc,b.z,P.x,P.y+1.5,P.z)}}
  if(!w)return false;
  b.idle=0;if(tNow-barkT>.5){barkT=tNow;sBark(b)}
  for(q=0;q<bots.length;q++){o=bots[q];if(o.idle&&Math.hypot(o.x-b.x,o.z-b.z)<9)o.idle=0}
  return true;
}
function svClearZone(){
  var q,b,g,l=bots.slice(),c=Z.def.center;
  if(Z.re){Z.re=0;Z.clear=1;INV.scrap+=4;sClear();say('증원 격퇴');hudC='';mmB=null;return} /* 목표 장치가 부른 증원: 구역 보상은 다시 주지 않음 */
  Z.clear=1;SEC.s[Z.sid].st=3;
  for(q=0;q<l.length;q++){b=l[q];if(b.die<=0&&(b.tp==='mine'||b.tp==='decoy')){b.die=.05;b.m.sh.visible=false}else if(b.die<=0&&(BT[b.tp].stat||b.tp==='pylon')){b.im=0;b.inv=0;KW='구역 확보';dmgBot(b,1e6,b.x,b.y+1,b.z,false,1,true)}}
  Z.def.st.nxt.forEach(function(n){if(SEC.s[n].st===0)SEC.s[n].st=1});
  /* 보스 구역: 잠갔던 입구와 승강장 문을 엶 */
  for(q=0;q<svGates.length;q++){g=svGates[q];if(g.sealed||g.tg)continue;if(g.id==='out'?Z.kind==='boss':g.st===Z.sid&&Z.lk){g.tg=1;sGate(g.x,g.z,1)}}
  INV.scrap+=5+Z.d;ST.bonus+=4+Z.d;if(PK.shw)P.sh=Math.min(120,P.sh+PK.shw);if(MV.frg)P.gr=Math.max(P.gr,Math.min(5+PK.grx,P.gr+MV.frg));sClear();say('구역 확보');
  note('구역 확보 · 고철 +'+(5+Z.d)+(Z.kind==='boss'?' · '+TRV[SEC.trv]+' 개방':''));
  if(Z.kind==='elite'){q=svRollW(Math.random()<.5?3:2);svLoot('wp',(c[0]+.5)*CS,0,(c[1]+.5)*CS,{wi:q,kit:Math.random()<.5?kitRand(q,1):null});svLoot('kitA',(c[0]+.5)*CS,0,(c[1]+.5)*CS-1.1);svLoot('key',(c[0]+.5)*CS+1,0,(c[1]+.5)*CS+.6);svLoot('chip',(c[0]+.5)*CS-1,0,(c[1]+.5)*CS+.8)}
  mutReward(c);if(Z.kind==='boss')Z.pk=2.2;hudC='';mmB=null;svSave();
}
function svTick(dt){
  var q,g,o,l,d,ex,gx,def=SEC.def,al=0,b,r,s;Z.t+=dt;if(zNoiseT>0)zNoiseT-=dt;tacDirector(dt);
  SEC.vt-=dt;if(SEC.vt<=0){SEC.vt=.3;secCull()}
  /* 격벽문 */
  if(Z.inT>0){Z.inT-=dt;if(Z.inT<=0)for(q=0;q<svGates.length;q++){g=svGates[q];if(g.id==='in'&&!g.tg){g.tg=1;sGate(g.x,g.z,1)}}}
  for(q=0;q<svGates.length;q++){g=svGates[q];if(g.sealed)continue;
    if(g.op!==g.tg){g.op+=Math.max(-dt*1.5,Math.min(dt*1.5,g.tg-g.op));gatePose(g);g.cov.dead=g.tg&&g.op>.55?1:0;g.lc=g.tg?0x7fe0a0:0xff5a4a;g.lamp.material.color.setHex(g.lc)}
    else if(!g.tg&&g.id==='lnk'){r=obLock(g.st)?0xb48cff:SEC.s[g.src].st===3&&Z.clear?0xf0cc55:0xff5a4a;if(g.lc!==r){g.lc=r;g.lamp.material.color.setHex(r)}} /* 노랑: 다가가면 열림 · 보라: 섹터 목표 필요 */
    /* 다음 구역 문: 출발 구역을 확보했고 교전 중이 아니면, 통로 쪽에서 다가갈 때 열림. 처음 여는 구역은 그 순간 적을 배치 */
    if(g.id==='lnk'&&!g.tg&&Z.clear&&!Z.sw&&SEC.s[g.src].st===3){
      if(SEC.s[g.st].st>=2){g.tg=1;sGate(g.x,g.z,1)}
      else{r=(P.x-g.x)*g.dx+(P.z-g.z)*g.dz;if(r<.4&&r>-8.5&&Math.abs((P.x-g.x)*g.dz-(P.z-g.z)*g.dx)<g.hw+.4&&P.y<2){if(obLock(g.st))obHint();else{secEnter(g.st,g);return}}}}}
  /* 보스 구역: 안으로 들어서면 뒤쪽 문이 닫힘 */
  if(Z.kind==='boss'&&!Z.clear&&!Z.lk){g=Z.eg||secGateOf(Z.sid);if(g&&(P.x-g.x)*g.dx+(P.z-g.z)*g.dz>4.2&&MDEF.own[Math.floor(P.z/CS)*MW+Math.floor(P.x/CS)]===Z.sid){Z.lk=1;
    for(q=0;q<svGates.length;q++){g=svGates[q];if(g.st===Z.sid&&g.id!=='out'&&g.tg){g.tg=0;g.cov.dead=0;sGate(g.x,g.z,0)}}note('격벽 폐쇄 · 보스 격파 시 개방')}}
  /* 구역 확보 */
  for(q=0;q<bots.length;q++){b=bots[q];if(b.die<=0&&!BT[b.tp].stat&&b.tp!=='pylon')al++;
    if(b.tp==='pod'&&b.die<=0&&(Math.hypot(P.x-b.x,P.z-b.z)<6||zNoiseT>0&&Math.hypot(P.x-b.x,P.z-b.z)<zNoise*.45)&&!Z.clear){ /* 부화: 다가가거나 가까이서 큰 소리를 내면 열림. 부화체 넷이 몰려나옴 */
      for(g=0;g<4;g++){o=addBot('hatch',[Math.floor(b.x/CS),Math.floor(b.z/CS),0],1+.07*(Z.d-1));o.x=b.x+Math.cos(g*1.571)*.7;o.z=b.z+Math.sin(g*1.571)*.7;o.im=.4;o.idle=0;o.sp*=.9+g*.06;spawnFix(o,b.x,b.z)}
      sHatch(b.x,b.z);ringFx(b.x,0,b.z,0xc89ae8,4,.4);b.hp=0;KW='부화';killBot(b,b.x,b.y+.5,b.z);note('부화낭 개방 · 부화체 출현')}}
  if(al!==Z.alive){Z.alive=al;hudC=''}
  if(!Z.clear&&al===0&&Z.t>1.2)svClearZone();
  if(Z.pk>0){Z.pk-=dt;if(Z.pk<=0&&state==='play'){openPick();return}}
  /* 보스를 잡고 승강장에 들어서면 뒤쪽 문이 닫히고 다음 섹터로 교체 */
  if(Z.clear&&Z.kind==='boss'&&!Z.sw){for(q=0;q<def.exits.length;q++){ex=def.exits[q];gx=ex.x*CS;
    if(P.x>gx+4.4&&P.x<gx+def.len*CS&&P.z>ex.z*CS&&P.z<(ex.z+2)*CS){for(g=0;g<svGates.length;g++)if(svGates[g].n===q){o=svGates[g];if(o.op>.9){Z.sw=1;Z.out=q;Z.og=o;o.tg=0;o.cov.dead=0;sGate(o.x,o.z,0)}}}}}
  else if(Z.sw===1){if(Z.og.op<=0){Z.sw=2;Z.swT=.3;nz(.9,.12,'highpass',3000,6000,{a:.2,rev:.4});tone('sine',60,44,.8,.2,{a:.2})}}
  else if(Z.sw===2){Z.swT-=dt;if(Z.swT<=0){zoneSwap();return}}
  /* 습득: 무기를 뺀 전리품은 지나가면 줍는다 */
  for(q=LOOT.length-1;q>=0;q--){l=LOOT[q];l.t+=dt;if(l.k==='wp'||l.k==='chip'||l.k==='kitA'||l.k==='kitB'||l.t<.35)continue;
    if(Math.abs(l.x-P.x)<1.25&&Math.abs(l.z-P.z)<1.25&&Math.abs(l.y-P.y)<1.7){var ok2=true,tx='';
      if(l.k==='ammo'){if(INV.bag[l.at]>=AMX[l.at])ok2=false;else{var aq=Math.round(AMQ[l.at]*MV.amx);INV.bag[l.at]=Math.min(AMX[l.at],INV.bag[l.at]+aq);tx=AMN[l.at]+' +'+aq}}
      else if(l.k==='med'){if(INV.med>=5)ok2=false;else{INV.med++;tx='구급상자 +1'}}
      else if(l.k==='plate'){if(INV.plate>=3)ok2=false;else{INV.plate++;tx='방탄판 +1'}}
      else if(l.k==='gren'){if(P.gr>=5+PK.grx)ok2=false;else{P.gr++;tx='수류탄 +1'}}
      else if(l.k==='key'){INV.key++;tx='열쇠 +1'}
      else if(l.k==='card'){tx='보안 키카드 확보'}
      else{var sq2=Math.round(l.n*MV.scr);INV.scrap+=sq2;tx='고철 +'+sq2}
      if(ok2){note(tx);sLoot(l.k);svRemove(l);hudC='';if(l.k==='card')obCard()}}}
  useT-=dt;if(useT<=0){useT=.12;svScan()}
  /* 증기 분출구: 5초 주기, 1.4초 분출 */
  for(q=0;q<svObjs.length;q++){o=svObjs[q];
    if(o.k==='vent'){o.t+=dt;var ph=o.t%5,on=ph<1.4;if(on&&!o.on)sSteam(o.x,o.z);o.on=on;
      if(on){if(Math.random()<dt*30)puff(o.x+(Math.random()-.5)*.6,.2,o.z+(Math.random()-.5)*.6,2,1.2,.72,.72,.74,.8,0,5.5,0);
        o.dm=(o.dm||0)+dt;if(o.dm>.25){o.dm=0;if(Math.hypot(P.x-o.x,P.z-o.z)<1.5&&P.y<2.2){hitBy='증기 분출';if(hurtP(5,o.x,o.z))return}}}
      else if(ph>4.2&&Math.random()<dt*8)puff(o.x,.15,o.z,1,.5,.7,.7,.72,.5,0,1.2,0)}
    /* 지름길 끝의 가림: 건너편 구역에 들어갈 수 있을 때만 부서짐 */
    else if(o.run>0)obRun(o,dt);
    else if(o.k==='trap'){if(SEC.s[o.st].st>=2&&trapTick(o,dt))return}
    else if(o.k==='evt'&&!o.used){o.cr.rotation.y=tNow*1.6;o.cr.position.y=1.8+Math.sin(tNow*2.2)*.08}
    else if(o.k==='hid'){if(!o.cut)hidTick(o,dt);else if(!o.used){if(SEC.s[o.st].st===0&&SEC.hid[99]&&SEC.s[o.cut].st===3){SEC.s[o.st].st=1;mmB=null} /* 확보한 쪽에서 지름길을 뚫었으면 건너편 구역으로 들어갈 수 있음 */
      o.cov.hp=SEC.s[o.st].st>=2||SEC.s[o.st].st===1&&Z.clear?Math.min(o.cov.hp,150):1e9;o.hl.visible=MV.scan>0&&Math.abs(P.x-o.x)<MV.scan&&Math.abs(P.z-o.z)<MV.scan}}}
}
/* 숨은 방의 가림이 부서지거나 열림 */
function svBreak(c){if(c.dead)return;if(c.obj&&c.obj.k==='trap'){trapBreak(c.obj);return}c.dead=1;svReveal(c.obj,0)}
function svReveal(o,quiet){
  if(o.used)return;o.used=1;SEC.hid[o.room]=1;mmB=null;var rm=SEC.rm[o.room];hidOpen(o,quiet);if(rm&&rm.kind==='h_map')SEC.all=1;if(quiet)return;
  note('숨겨진 방 발견'+(rm?' · '+ZKN[rm.kind]:''));ST.bonus+=5;if(SHD)renderer.shadowMap.needsUpdate=true;
  if(rm&&rm.kind==='h_amb')hidAmbush(rm);
  else if(rm&&rm.kind==='h_med'){P.hp=Math.min(P.mhp,P.hp+40);hudC=''}
  else if(rm&&rm.kind==='h_map')note('관측실 발견 · 섹터 지도 전체 공개');
  /* 지름길로 아직 열지 않은 구역에 들어섬 */
  if(o.cut&&SEC.s[o.st].st===1&&Z.clear)secEnter(o.st,null,[o.cx,o.cz+(o.ns>0?-1:1)]);
}
function svWipe(){
  var q;for(q=0;q<bots.length;q++)killMesh(bots[q]);bots=[];bossB=null;for(q=0;q<items.length;q++)scene.remove(items[q].g);items=[];LOOT=[];USE=null;
  for(q=0;q<GR.length;q++)GR[q].visible=false;for(q=0;q<WR.length;q++)WR[q].visible=false;grenades=[];booms=[];for(q=0;q<RK.length;q++)RK[q].visible=false;rockets=[];
  for(q=0;q<DC.length;q++)DC[q].visible=false;for(q=0;q<SC.length;q++){SC[q].l=0;SC[q].m.visible=false}
}
/* 승강장 안에서의 위치를 그대로 옮겨 다음 섹터의 입구 승강장에 선다 */
function zoneSwap(){
  if(!RM&&$('fade').animate)$('fade').animate([{opacity:.92},{opacity:.92,offset:.45},{opacity:0}],{duration:900,easing:'ease-out'});
  var ex=SEC.def.exits[Z.out],rx=P.x-ex.x*CS,rz=P.z-ex.z*CS,q,dx,dz,e,n=SEC.n+1,tv=TRV[SEC.trv],sd=(svRng(SEC.seed+n*7919)()*4294967296)>>>0;
  svWipe();secMake(n,sd,null);e=SEC.def.entry;dx=e.x*CS+rx-P.x;dz=e.z*CS+rz-P.z;
  P.x+=dx;P.z+=dz;P.y=0;P.vy=0;P.px=undefined;for(q=0;q<drones.length;q++){drones[q].x+=dx;drones[q].z+=dz;drones[q].px=undefined}
  secEnter(1,null);Z.inT=1.3;flow();flowT=.3;_sv.use=null;gunWarmAll();
  say('섹터 '+n+' · '+Z.th.n);note(tv+' 도착');
  svSave();
}
/* ---------- 조명 ---------- */
function arcLight(){scene.fog.color.setHex(BG);scene.background.setHex(BG);scene.fog.near=22;scene.fog.far=104;hemi.intensity=.7;sun.intensity=.82;rim.intensity=.32;torch.intensity=0;dome.visible=clouds.visible=true}
function svLight(dt){
  var L=Z.mut==='dark'&&!Z.clear?ZTH.dark.L:Z.th.L,k=Math.min(1,dt*1.6); /* 변이 '정전': 확보할 때까지 정전 구역의 조명 */svFc.setHex(L[0]);scene.fog.color.lerp(svFc,k);scene.background.copy(scene.fog.color);
  scene.fog.near+=(L[1]-scene.fog.near)*k;scene.fog.far+=(L[2]-scene.fog.far)*k;hemi.intensity+=(L[3]*(SEC&&SEC.pw?1.18:1)-hemi.intensity)*k;sun.intensity+=(L[4]-sun.intensity)*k;
  rim.intensity+=(L[4]*.4-rim.intensity)*k;torch.intensity+=(L[5]-torch.intensity)*k;dome.visible=clouds.visible=!MDEF.roof;
  var cp=Math.cos(P.pitch);torch.position.copy(cam.position);torch.target.position.set(cam.position.x-Math.sin(P.yaw)*cp*8,cam.position.y+Math.sin(P.pitch)*8,cam.position.z-Math.cos(P.yaw)*cp*8);torch.target.updateMatrixWorld();
}
/* 전리품 · 기믹의 화면 반영 */
function svSync(){
  var q,l,o;
  for(q=0;q<LOOT.length;q++){l=LOOT[q];l.g.position.set(l.x,l.y+.62+Math.sin(tNow*2.4+q)*.06,l.z);l.g.rotation.y=tNow*1.2+q;l.rg.rotation.z=-tNow*1.2}
  for(q=0;q<svObjs.length;q++){o=svObjs[q];if(o.k==='perk'&&!o.used){o.cr.rotation.y=tNow*1.4;o.cr.position.y=1.5+Math.sin(tNow*2)*.1;o.rg.rotation.z=tNow*.8}}
}
/* 슬롯 표시 · 목표 */
var ALN=[['eyeoff','미발각'],['eye','의심'],['alert','교전'],['eye','포착됨']];
function svHud(){
  var q,w,e,t,a;setL('medb','구급 '+INV.med);
  for(q=0;q<NSL;q++){w=INV.sl[q];t='<kbd>'+(q+1)+'</kbd>'+(w<0?'<span class="sn">'+SLS[q]+'</span>':ic('w-'+WIC[w])+'<span class="sn">'+WP[w].n+'</span>'+(WP[w].melee?'':'<b>'+P.am[w]+'</b>'));
    if(_sv['sl'+q]!==t){_sv['sl'+q]=t;$('sl'+q).innerHTML=t}e=w>=0&&w===CUR?'on':w<0?'em':'';if(_sv['sc'+q]!==e){_sv['sc'+q]=e;$('sl'+q).className=e}}
  t=Z.kind==='boss'&&!Z.clear?ic('boss')+'보스 격파':Z.clear?ic('door')+(Z.sw?'섹터 이동 중':Z.kind==='boss'?TRV[SEC.trv]+' 개방 · 동쪽':'구역 확보 · 다음 문으로'):ic('fight')+'남은 적 '+Z.alive;if(Z.mut&&!Z.clear)t+='<span class="mu">'+MUT[Z.mut][0]+'</span>';if(SEC.ob&&!SEC.ob.done)t+='<span class="ob">'+ic('obj')+obShort()+'</span>';if(_sv.wtm!==t){_sv.wtm=t;$('wtm').innerHTML=t}st('wtm','display','flex');
  a=MARK>0?3:AL;if(_sv.alv!==a){_sv.alv=a;$('ali').innerHTML=ic(ALN[a][0]);$('alt2').textContent=ALN[a][1];$('alr').className='hs al a'+a}
}
