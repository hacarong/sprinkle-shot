/* ================= 무한 맵 병력 ================= */
/* 아케이드의 로봇 무리와 다른, 엄폐하고 분대로 움직이는 경비 병력. tac: 전술 역할(47-tac.js), fam 'sec': 전투복 계열 모델(secGeo).
   geo는 자세와 총 위치를 정함(grunt 소총 자세 · sniper 긴 총 · shield 방패 · gren 발사기 · heavy 대형 · rusher 양손 칼날) */
BT.rifle={n:'경비병',col:0x6b7566,vest:0x3b4039,sc:1,w:1,hp:90,spd:1,rng:34,r:.36,fam:'sec',geo:'grunt',tac:'rifle',snd:'e_rifle'};
BT.smg={n:'척후병',col:0x7a6a58,vest:0x4a4238,sc:.96,w:.92,hp:70,spd:1,rng:22,r:.34,fam:'sec',geo:'grunt',tac:'flank',snd:'e_smg'};
BT.mg={n:'기관총 사수',col:0x5d6470,vest:0x363b44,sc:1.1,w:1.1,hp:170,spd:1,rng:40,r:.4,fam:'sec',geo:'grunt',tac:'supp',snd:'e_mg'};
BT.marks={n:'지정사수',col:0x5f6b52,vest:0x4a5340,sc:1.02,w:.9,hp:65,spd:1,rng:62,r:.34,fam:'sec',geo:'sniper',tac:'marks',snd:'e_snp'};
BT.breach={n:'돌입조',col:0x4f5560,vest:0x2c3038,sc:1.04,w:1.05,hp:130,spd:1,rng:11,r:.37,fam:'sec',geo:'grunt',tac:'breach',snd:'e_sg'};
BT.riot={n:'진압 방패병',col:0x4a5a6a,vest:0x2e3640,sc:1.08,w:1.05,hp:160,spd:1,rng:18,r:.4,fam:'sec',geo:'shield',tac:'riot',snd:'e_pst'};
BT.bomb={n:'척탄병',col:0x70683f,vest:0x4a4630,sc:1,w:1,hp:95,spd:1,rng:30,r:.36,fam:'sec',geo:'gren',tac:'gren',snd:'e_pst'};
BT.tech={n:'공병',col:0x86703a,vest:0x4a4436,sc:.98,w:.98,hp:85,spd:1,rng:26,r:.35,fam:'sec',geo:'grunt',tac:'tech',snd:'e_rifle'};
BT.lead={n:'분대장',col:0x7d3f44,vest:0x3a2c30,sc:1.05,w:1,hp:140,spd:1,rng:30,r:.36,fam:'sec',geo:'grunt',tac:'lead',snd:'e_rifle'};
BT.corps={n:'의무병',col:0xd8dcd4,vest:0x8a9088,sc:.98,w:.95,hp:80,spd:1,rng:20,r:.34,fam:'sec',geo:'grunt',tac:'medic',snd:'e_pst'};
BT.jugg={n:'중장 돌격병',col:0x3f4650,vest:0x2a2e36,sc:1.34,w:1.18,hp:520,spd:1,rng:30,r:.44,fam:'sec',geo:'heavy',tac:'jugg',snd:'e_mg'};
BT.pyro={n:'화염 방사병',col:0x8a4a32,vest:0x3c3230,sc:1.08,w:1.08,hp:150,spd:1,rng:8,r:.38,fam:'sec',geo:'grunt',tac:'pyro',snd:'e_pst'};
BT.ghost={n:'암살조',col:0x3d3a52,vest:0x2a2838,sc:.98,w:.9,hp:75,spd:1,rng:0,r:.32,fam:'sec',geo:'rusher',tac:'ghost'};
BT.k9={n:'추적견',col:0x55585e,sc:.62,w:1,hp:55,spd:1,rng:0,r:.34,tac:'k9',hr:1.1};
/* 부화체: 배양실 부화낭에서 나오는 딥 섹터 전용 개체. 약하지만 넷씩 몰려옴 */
BT.hatch={n:'부화체',col:0x7b6a92,sc:1,w:1,hp:18,spd:1.25,rng:0,r:.3,hr:.5};
BT.scout={n:'정찰 드론',col:0x58728a,sc:.4,w:1,hp:24,spd:1,rng:0,r:.3,fly:1,tac:'scout'};
BT.mine={n:'근접 지뢰',col:0x6a5a3a,sc:.25,w:1,hp:10,spd:0,rng:0,r:.3,stat:1,tac:'mine',hr:1.4};
/* 무한 맵 보스 */
BT.bastion={n:'공성 보행기 바스티온',col:0x4d5560,sc:2.7,w:1,hp:3000,spd:1,rng:60,r:1.1,boss:1,tac:'b1',hr:4.1,snd:'e_can'};
BT.hive={n:'지휘 모함 하이브',col:0x4a5d6d,sc:1.6,w:1,hp:2400,spd:1,rng:64,r:.3,fly:1,boss:1,tac:'b2',hr:2.8,snd:'e_mg'};
BT.phantom={n:'사냥꾼 팬텀',col:0x35323f,vest:0x22212b,sc:1.22,w:.95,hp:1900,spd:1,rng:70,r:.36,fam:'sec',geo:'sniper',boss:1,tac:'b3',snd:'e_snp'};
BT.decoy={n:'허상',col:0x35323f,vest:0x22212b,sc:1.22,w:.95,hp:1,spd:1,rng:70,r:.36,fam:'sec',geo:'sniper',tac:'decoy',gk:'phantom',stat:1};

/* 전투복 계열 지오메트리. 반환 형식은 botGeo와 같아 mkBot이 그대로 조립 */
function secGeo(tp){
  var c=BT[tp],kit=c.tac,Pc=c.col,V=c.vest||0x3b4039,D=0x2c2e34,J=0x1f2024,S=0xb5a684,K=0x161618,R=0xd9776c,Y=0xc9a13a,GL=0x7fd0c0,
      big=c.geo==='heavy',th=new Acc(),sn=new Acc(),to=new Acc(),he=new Acc(),ar=new Acc(),gu=new Acc(),q,s,mz=0;
  function B(a,w,h,d,px,py,pz,col,rx,ry,rz){pushG(a,Math.min(w,h,d)<.03?new T.BoxGeometry(w,h,d):cbox(w,h,d),px,py,pz,col,rx,ry,rz)}
  function C(a,r1,r2,l,px,py,pz,col,ax,seg,sc){pushG(a,new T.CylinderGeometry(r1,r2,l,seg||10),px,py,pz,col,ax==='z'?Math.PI/2:0,0,ax==='x'?Math.PI/2:0,sc)}
  function O(a,r,px,py,pz,col,sc){pushG(a,new T.SphereGeometry(r,10,7),px,py,pz,col,0,0,0,sc)}
  /* 다리: 전투복 바지 · 대퇴 주머니 · 무릎 보호대 · 군화 */
  C(th,.105,.09,.42,0,-.22,0,Pc,'y',10);O(th,.088,0,-.02,0,J);B(th,.12,.15,.08,.1,-.17,.02,V);B(th,.215,.04,.22,0,-.07,0,J);B(th,.1,.03,.085,.1,-.1,.02,K);
  O(sn,.09,0,0,0,J);B(sn,.17,.12,.09,0,-.01,.08,D);B(sn,.13,.035,.02,0,-.01,.13,K);C(sn,.082,.066,.34,0,-.19,0,Pc,'y',10);
  B(sn,.15,.12,.17,0,-.34,0,K);B(sn,.165,.09,.32,0,-.405,.055,K);B(sn,.17,.03,.34,0,-.445,.055,J);B(sn,.155,.05,.1,0,-.4,.2,D);
  if(big){B(th,.27,.34,.26,0,-.2,0,D);B(th,.25,.3,.1,0,-.2,.13,V);B(sn,.25,.3,.27,0,-.22,0,D);B(sn,.27,.1,.3,0,-.1,0,V);B(sn,.26,.12,.4,0,-.4,.06,D)}
  /* 몸통: 골반 · 전투 벨트와 주머니 · 방탄 조끼(앞판 · 뒷판 · 옆구리) · 탄창 주머니 · 무전기 · 어깨끈 */
  B(to,.44,.18,.27,0,-.02,0,Pc);B(to,.5,.07,.31,0,.09,0,J);B(to,.1,.12,.09,.24,.03,.06,V);B(to,.1,.12,.09,-.24,.03,.06,V);B(to,.16,.1,.08,0,.02,-.17,V);
  C(to,.2,.215,.2,0,.2,0,Pc,'y',12,[1,1,.74]);
  B(to,.5,.44,.3,0,.47,0,Pc);B(to,.46,.4,.07,0,.46,.17,V);B(to,.44,.38,.07,0,.46,-.17,V);B(to,.07,.3,.3,.25,.44,0,V);B(to,.07,.3,.3,-.25,.44,0,V);
  B(to,.09,.13,.06,-.17,.56,.21,K);B(to,.014,.18,.014,-.2,.72,.2,K);B(to,.07,.04,.34,.15,.69,0,V);B(to,.07,.04,.34,-.15,.69,0,V);
  C(to,.07,.085,.1,0,.77,0,J,'y');B(to,.36,.07,.3,0,.7,0,Pc);
  for(s=-1;s<2;s+=2){O(to,.14,s*.36,.62,0,Pc,[1,.8,1.05]);B(to,.16,.05,.2,s*.37,.7,0,V)}
  if(kit!=='ghost'&&kit!=='b3'&&kit!=='decoy')for(q=-1;q<2;q++){B(to,.1,.16,.06,q*.13,.33,.22,D);B(to,.1,.03,.065,q*.13,.4,.222,K)}
  if(kit==='rifle'||kit==='lead'){B(to,.3,.34,.14,0,.44,-.27,D);B(to,.26,.06,.15,0,.63,-.27,K);B(to,.1,.14,.08,.17,.4,-.33,V)}
  else if(kit==='supp'){B(to,.4,.48,.2,0,.44,-.3,D);B(to,.36,.1,.22,0,.3,-.3,K);B(to,.06,.06,.44,.22,.3,-.06,S);for(s=-1;s<2;s+=2)B(to,.2,.07,.34,s*.4,.74,0,D)}
  else if(kit==='marks'){B(to,.6,.86,.05,0,.2,-.22,V,.14);B(to,.5,.12,.12,0,.7,-.16,V);for(q=0;q<5;q++)B(to,.1,.2,.03,-.24+q*.12,-.2,-.3,V,.14,0,(q-2)*.1)}
  else if(kit==='breach'){B(to,.42,.13,.36,0,.76,0,D);B(to,.22,.22,.05,0,.06,.17,V);for(q=0;q<6;q++)B(to,.03,.07,.03,-.13+q*.052,.57,.215,R);B(to,.3,.3,.12,0,.46,-.25,D)}
  else if(kit==='riot'){B(to,.8,1.34,.05,-.1,.3,.56,D);B(to,.84,.07,.07,-.1,.97,.56,K);B(to,.84,.07,.07,-.1,-.37,.56,K);B(to,.07,1.3,.07,.31,.3,.56,K);B(to,.07,1.3,.07,-.51,.3,.56,K);
    B(to,.32,.12,.02,-.1,.74,.59,GL);B(to,.6,.11,.02,-.1,.34,.59,S);B(to,.1,.1,.2,-.3,.4,.46,J);B(to,.42,.13,.36,0,.76,0,D)}
  else if(kit==='gren'){B(to,.09,.74,.4,0,.44,0,S,0,0,.62);for(q=0;q<4;q++)C(to,.045,.045,.12,-.17+q*.11,.33+q*.08,.23,Y,'y',8);B(to,.3,.3,.14,0,.44,-.27,D)}
  else if(kit==='tech'){B(to,.36,.32,.2,0,.46,-.3,Y);B(to,.38,.05,.22,0,.46,-.3,K);B(to,.014,.5,.014,.14,.86,-.36,K);C(to,.1,.1,.03,.14,1.12,-.36,J,'x',10);B(to,.12,.1,.06,.2,.04,.18,Y)}
  else if(kit==='medic'){B(to,.34,.36,.16,0,.46,-.28,0xe6ebe6);B(to,.12,.1,.07,.2,.04,.18,0xe6ebe6)}
  else if(kit==='pyro'){for(s=-1;s<2;s+=2){C(to,.13,.13,.56,s*.15,.46,-.34,0xb85a3a,'y',12);C(to,.135,.135,.04,s*.15,.7,-.34,K,'y',12);C(to,.135,.135,.04,s*.15,.26,-.34,K,'y',12)}
    C(to,.05,.05,.1,0,.8,-.34,K,'y',8);B(to,.34,.05,.06,0,.5,-.2,K);B(to,.42,.13,.36,0,.76,0,D)}
  else if(kit==='flank'){B(to,.08,.7,.36,0,.44,0,S,0,0,-.6);B(to,.16,.12,.1,-.2,.24,.18,D)}
  else if(kit==='ghost'||kit==='b3'||kit==='decoy'){B(to,.52,.3,.06,0,.5,.17,D);B(to,.56,.9,.04,0,.16,-.2,V,.1);for(q=0;q<3;q++)B(to,.03,.2,.03,-.1+q*.1,.5,.2,GL)}
  if(kit==='lead')for(s=-1;s<2;s+=2){B(to,.17,.03,.22,s*.37,.735,0,R);B(to,.05,.05,.02,s*.14,.6,.21,R)}
  if(big){for(s=-1;s<2;s+=2){B(to,.38,.3,.44,s*.5,.66,0,V);B(to,.4,.06,.46,s*.5,.5,0,D);B(to,.3,.04,.36,s*.5,.83,0,K)}
    B(to,.72,.16,.44,0,.74,0,D);B(to,.56,.5,.12,0,.44,.2,V);B(to,.3,.28,.06,0,.5,.27,D);B(to,.4,.3,.1,0,.1,.18,V);
    C(to,.24,.24,.4,0,.42,-.44,R,'x',12);C(to,.25,.25,.05,.21,.42,-.44,K,'x',12);C(to,.25,.25,.05,-.21,.42,-.44,K,'x',12);B(to,.08,.08,.4,.2,.3,-.14,S)} /* 등 뒤 탄통: 약점 */
  if(kit==='op'){B(to,.36,.42,.17,0,.48,-.31,D);B(to,.3,.1,.19,0,.74,-.31,0x52cdb6);C(to,.012,.012,.42,.14,.9,-.34,K,'y',6);B(to,.11,.05,.02,-.2,.62,.21,0x52cdb6);B(to,.5,.05,.3,0,.2,0,0x52cdb6)} /* 배낭 · 안테나 · 식별 띠 */
  /* 팔: 전투복 소매 · 팔꿈치 보호대 · 장갑 */
  O(ar,.088,0,-.02,0,J);C(ar,.076,.066,.3,0,-.19,0,Pc,'y',8);O(ar,.07,0,-.38,0,J);B(ar,.13,.1,.14,0,-.38,0,D);C(ar,.066,.056,.3,0,-.56,0,Pc,'y',8);
  B(ar,.12,.12,.13,0,-.78,0,K);B(ar,.13,.03,.14,0,-.71,0,J);B(ar,.1,.06,.02,.06,-.14,0,V);
  if(c.geo==='rusher'){B(ar,.03,.6,.1,0,-1.06,0,0x8a8f98);B(ar,.016,.54,.12,0,-1.04,0,0xdfe4ea);B(ar,.05,.2,.13,0,-.86,0,K)}
  if(big){B(ar,.2,.2,.21,0,-.56,0,D);B(ar,.18,.3,.19,0,-.2,0,V)}
  /* 머리 */
  if(big){B(he,.4,.34,.4,0,.02,0,D);O(he,.21,0,.1,-.01,V,[1,.85,1.05]);B(he,.3,.1,.06,0,.03,.2,K);B(he,.5,.16,.46,0,-.2,0,D);C(he,.05,.05,.1,.13,-.1,.2,K,'z',8);C(he,.05,.05,.1,-.13,-.1,.2,K,'z',8)}
  else if(kit==='flank'){O(he,.15,0,0,0,J);B(he,.3,.07,.3,0,.12,0,Pc);B(he,.26,.02,.15,0,.1,.2,Pc);B(he,.03,.08,.11,.155,0,0,K);B(he,.03,.08,.11,-.155,0,0,K);B(he,.32,.02,.03,0,.15,0,K);B(he,.2,.07,.05,0,-.1,.12,V)}
  else if(kit==='marks'){O(he,.15,0,0,0,J);C(he,.27,.27,.02,0,.1,0,V,'y',12);C(he,.16,.17,.1,0,.15,0,V,'y',10);B(he,.26,.16,.05,0,-.08,.13,V);C(he,.045,.045,.1,-.08,.02,.2,K,'z',8)}
  else if(kit==='breach'||kit==='pyro'){O(he,.165,0,.02,-.01,kit==='pyro'?0x4a3a34:V,[1,1.02,1.06]);B(he,.24,.2,.08,0,-.04,.13,K);C(he,.05,.05,.09,.08,-.12,.17,J,'z',8);C(he,.05,.05,.09,-.08,-.12,.17,J,'z',8);
    B(he,.32,.04,.2,0,.1,-.02,K);B(he,.2,.04,.1,0,-.17,.1,J)}
  else if(kit==='riot'){O(he,.168,0,.03,-.01,V,[1,1.02,1.06]);B(he,.3,.22,.02,0,-.01,.19,GL);B(he,.32,.03,.06,0,.1,.17,K);B(he,.36,.14,.34,0,-.16,-.02,D);B(he,.24,.15,.07,0,-.04,.12,J)}
  else if(kit==='lead'){O(he,.15,0,0,0,J);C(he,.19,.17,.055,.03,.13,0,R,'y',12,[1,1,.9]);B(he,.2,.07,.05,0,-.1,.12,V);B(he,.03,.08,.11,.155,0,0,K);B(he,.012,.012,.13,.13,-.08,.1,K);B(he,.06,.05,.02,.1,.14,.16,S)}
  else if(kit==='ghost'||kit==='b3'||kit==='decoy'){O(he,.16,0,.02,-.01,Pc,[1,1.06,1.1]);B(he,.22,.11,.06,0,-.02,.14,K);B(he,.28,.14,.2,0,-.16,-.06,V);B(he,.03,.12,.03,0,.16,.1,GL)}
  else if(kit==='op'){ /* 협동 동료: 모자 · 헤드셋 · 송화기 · 보안경. 적의 헬멧 실루엣과 구분 */
    O(he,.15,0,0,0,S);O(he,.158,0,.055,-.012,0x52cdb6,[1,.7,1.05]);B(he,.25,.02,.17,0,.075,.2,0x52cdb6);C(he,.062,.062,.045,.165,-.01,0,K,'x',10);C(he,.062,.062,.045,-.165,-.01,0,K,'x',10);
    B(he,.35,.025,.04,0,.17,0,K);B(he,.012,.012,.13,.14,-.09,.1,K);B(he,.03,.03,.03,.1,-.1,.17,K);B(he,.2,.05,.03,0,0,.166,GL);B(he,.16,.06,.05,0,-.11,.11,S)}
  else{ /* 고절단 헬멧 · 측면 레일 · 야시경 거치대 · 고글 · 귀덮개 · 송화기 · 안면 가리개 */
    O(he,.166,0,.03,-.01,V,[1,1,1.08]);B(he,.24,.15,.08,0,-.045,.125,J);B(he,.3,.03,.1,0,.07,.13,V);B(he,.03,.05,.16,.165,.05,0,K);B(he,.03,.05,.16,-.165,.05,0,K);
    B(he,.06,.05,.05,0,.15,.165,K);B(he,.04,.09,.12,.17,-.03,0,K);B(he,.04,.09,.12,-.17,-.03,0,K);B(he,.012,.012,.13,.14,-.09,.1,K);B(he,.17,.07,.06,0,-.13,.11,K);
    if(kit==='supp'){B(he,.34,.05,.34,0,.14,0,D)}if(kit==='tech')B(he,.36,.03,.36,0,.11,0,Y);if(kit==='medic'){B(he,.1,.035,.02,0,.12,.17,0x4fb870);B(he,.035,.1,.02,0,.12,.17,0x4fb870)}}
  /* 총: 역할마다 다른 현대 화기 */
  if(big){B(gu,.18,.2,.5,0,0,0,J);for(q=0;q<6;q++)C(gu,.022,.022,.62,Math.cos(q*1.047)*.055,Math.sin(q*1.047)*.055,.52,K,'z',6);
    C(gu,.09,.09,.04,0,0,.82,D,'z',12);C(gu,.09,.09,.03,0,0,.4,D,'z',12);B(gu,.06,.08,.22,0,.14,-.05,K);B(gu,.2,.03,.3,0,.05,0,V);B(gu,.1,.16,.1,0,-.16,-.1,K)}
  else if(kit==='supp')mz=gunPut(gu,7,.95);
  else if(c.geo==='sniper')mz=gunPut(gu,15,1);
  else if(kit==='riot')mz=gunPut(gu,9,1.5,.02,.12);
  else if(kit==='gren')mz=gunPut(gu,11,1);
  else if(kit==='breach')mz=gunPut(gu,17,.95);
  else if(kit==='flank')mz=gunPut(gu,6,1.1);
  else if(kit==='pyro')mz=gunPut(gu,4,.9);
  else if(c.geo!=='rusher')mz=gunPut(gu,13,1); /* 기본 화기: 카빈 */
  return {th:finG(th),sn:finG(sn),to:finG(to),he:finG(he),ar:finG(ar),gu:finG(gu),mz:mz};
}
/* 부화체: 세 마디 몸통 · 여섯 다리 · 등 위의 발광 주머니 · 집게 턱 */
function mkHatch(){
  var mat=botMat(BT.hatch.col),md=mDk||(mDk=PM(0x2b2930)),sm=new T.MeshBasicMaterial({color:0xd9a8ff}),g=new T.Group(),u=new T.Group(),legs=[],q,o,L,K2,hd=new T.Group(),sac;g.add(u);g.rotation.order='YXZ';
  o=new T.Mesh(gS(.17,10,8),mat);o.scale.set(1,.7,1.25);o.position.set(0,.26,0);o.castShadow=true;u.add(o);
  o=new T.Mesh(gS(.2,10,8),mat);o.scale.set(1,.75,1.3);o.position.set(0,.3,-.3);o.castShadow=true;u.add(o);
  for(q=0;q<3;q++)box(.3-q*.04,.02,.05,md,0,.4-q*.02,-.42+q*.14,u);
  sac=new T.Mesh(gS(.11,10,8),sm);sac.position.set(0,.43,-.3);u.add(sac);
  hd.position.set(0,.25,.22);u.add(hd);o=new T.Mesh(gS(.12,10,8),mat);o.scale.set(1.1,.8,1.1);hd.add(o);box(.03,.03,.14,md,.06,-.03,.14,hd).rotation.y=-.35;box(.03,.03,.14,md,-.06,-.03,.14,hd).rotation.y=.35;
  box(.04,.03,.02,sm,.05,.04,.1,hd);box(.04,.03,.02,sm,-.05,.04,.1,hd);
  for(q=0;q<6;q++){L=new T.Group();K2=new T.Group();L.position.set(q<3?.13:-.13,.24,.1-(q%3)*.2);u.add(L);o=box(.2,.035,.035,md,q<3?.1:-.1,0,0,L);K2.position.set(q<3?.2:-.2,0,0);L.add(K2);
    o=box(.035,.24,.035,md,0,-.11,0,K2);o.rotation.z=q<3?-.25:.25;legs.push([L,K2])}
  var fl=box(.2,.04,.2,mFlash,0,.25,.42,u);fl.visible=false;scene.add(g);
  return {g:g,u:u,head:hd,legs:legs,sac:sac,fl:fl,sh:{visible:false},mat:mat,lz:null,cus:8};
}
/* 추적견: 네 다리로 달리는 소형 기계. 다리는 어깨 · 무릎 두 마디 */
function mkDog(){
  var mat=botMat(BT.k9.col),md=mDk||(mDk=PM(0x2b2930)),g=new T.Group(),u=new T.Group(),legs=[],q,o,L,K2,hd=new T.Group();g.add(u);g.rotation.order='YXZ';
  o=box(.34,.3,.86,mat,0,.62,0,u);o.castShadow=true;box(.3,.24,.3,md,0,.66,.36,u);box(.36,.06,.5,md,0,.79,-.06,u);box(.26,.2,.2,md,0,.6,-.5,u);
  for(q=0;q<3;q++)box(.38,.03,.05,md,0,.7,-.28+q*.2,u);
  hd.position.set(0,.76,.52);u.add(hd);box(.24,.2,.3,mat,0,.02,.12,hd);box(.16,.12,.2,md,0,-.04,.32,hd);box(.2,.05,.03,mRed,0,.06,.275,hd);box(.04,.12,.06,md,.09,.16,.04,hd);box(.04,.12,.06,md,-.09,.16,.04,hd);
  o=new T.Mesh(gC(.012,.012,.4,6),md);o.position.set(0,.98,-.4);o.rotation.x=-.5;u.add(o);
  for(q=0;q<4;q++){L=new T.Group();K2=new T.Group();L.position.set(q&1?.2:-.2,.56,q&2?.32:-.34);u.add(L);box(.1,.34,.14,mat,0,-.15,0,L);K2.position.set(0,-.3,0);L.add(K2);
    box(.07,.32,.09,md,0,-.14,0,K2);box(.1,.05,.16,md,0,-.29,.03,K2);legs.push([L,K2])}
  var fl=box(.3,.05,.3,mFlash,0,.6,.9,u);fl.visible=false;scene.add(g);
  return {g:g,u:u,head:hd,legs:legs,fl:fl,sh:{visible:false},mat:mat,lz:null,cus:4};
}
/* 근접 지뢰: 깜박이는 표시등. 가까이 가면 경고음 뒤 폭발, 사격으로 미리 터뜨릴 수 있음 */
function mkMine(){
  var mat=botMat(BT.mine.col),md=mDk||(mDk=PM(0x2b2930)),g=new T.Group(),o,led=new T.MeshBasicMaterial({color:0xff5a4a});
  o=new T.Mesh(gC(.26,.3,.09,12),mat);o.position.y=.045;g.add(o);o=new T.Mesh(gC(.12,.12,.05,10),md);o.position.y=.11;g.add(o);
  o=new T.Mesh(gS(.05,8,6),led);o.position.y=.15;g.add(o);scene.add(g);
  return {g:g,u:g,led:led,fl:{visible:false},sh:{visible:false},mat:mat,lz:null,cus:5,gm:led};
}
/* 공성 보행기: 네 다리 차체 · 독립 회전 포탑 · 후면 방열판(약점) · 박격포관 */
function mkBastion(){
  var mat=botMat(BT.bastion.col,{sh:50}),md=mDk||(mDk=PM(0x2b2930)),mr=new T.MeshBasicMaterial({color:0x7a3a2a}),g=new T.Group(),hull=new T.Group(),tur=new T.Group(),legs=[],q,o,L,K2,sx,sz;
  g.rotation.order='YXZ';g.scale.setScalar(1.3);g.add(hull);hull.position.y=2.05;
  o=box(2.2,1,2.8,mat,0,0,0,hull);o.castShadow=true;o=box(2,.7,1,mat,0,.02,1.7,hull);o.rotation.x=.55;o.castShadow=true;box(2.4,.3,2.4,md,0,-.55,0,hull);
  for(q=-1;q<2;q+=2){box(.3,.76,2.3,mat,q*1.22,.08,0,hull);box(.34,.12,2.4,md,q*1.22,.5,0,hull);for(o=0;o<4;o++)box(.06,.5,.1,md,q*1.39,.06,-.8+o*.54,hull)}
  box(1.9,.1,2.6,md,0,.54,-.05,hull);box(.5,.3,.2,md,-.7,-.1,1.46,hull);box(.5,.3,.2,md,.7,-.1,1.46,hull);
  /* 후면 방열판: 과열 중에 밝아짐 */
  var rad=box(1.5,.74,.12,mr,0,.08,-1.45,hull);for(q=0;q<6;q++)box(1.56,.05,.16,md,0,-.22+q*.12,-1.46,hull);box(1.7,.9,.08,md,0,.08,-1.38,hull);
  for(q=-1;q<2;q+=2){o=new T.Mesh(gC(.16,.19,.9,10),md);o.position.set(q*.62,.9,-.9);o.rotation.x=-.5;hull.add(o);o=new T.Mesh(gC(.2,.2,.08,10),mat);o.position.set(q*.62,1.26,-1.1);o.rotation.x=-.5;hull.add(o)}
  /* 포탑: 쌍열 기관포 · 감지기 */
  tur.position.set(0,.62,.25);hull.add(tur);o=box(1.25,.52,1.5,mat,0,.28,0,tur);o.castShadow=true;box(1.05,.14,1.2,md,0,.58,-.05,tur);box(.5,.24,.4,md,0,.7,-.4,tur);
  for(q=-1;q<2;q+=2){o=new T.Mesh(gC(.085,.085,1.9,10),md);o.rotation.x=Math.PI/2;o.position.set(q*.36,.26,1.6);tur.add(o);o=new T.Mesh(gC(.13,.13,.4,10),mat);o.rotation.x=Math.PI/2;o.position.set(q*.36,.26,.9);tur.add(o);
    o=new T.Mesh(gC(.12,.1,.18,8),md);o.rotation.x=Math.PI/2;o.position.set(q*.36,.26,2.5);tur.add(o)}
  box(.44,.16,.06,mRed,0,.34,.76,tur);box(.1,.3,.1,md,.5,.72,-.3,tur);
  var fl=box(.6,.6,.6,mFlash,0,.26,2.75,tur);fl.rotation.set(.8,.8,0);fl.visible=false;
  /* 다리: 차체 네 모서리. 위 마디는 바깥으로 벌어지고 아래 마디가 지면을 디딤 */
  for(q=0;q<4;q++){sx=q&1?1:-1;sz=q&2?1:-1;L=new T.Group();K2=new T.Group();L.position.set(sx*1.3,-.2,sz*1.05);hull.add(L);
    o=box(.4,1,.46,md,sx*.16,-.42,0,L);o.rotation.z=sx*.3;o.castShadow=true;box(.5,.3,.5,mat,sx*.02,-.02,0,L);K2.position.set(sx*.32,-.86,0);L.add(K2);
    o=box(.32,1.02,.36,mat,0,-.44,0,K2);o.castShadow=true;box(.56,.14,.66,md,0,-.94,.05,K2);box(.36,.2,.4,md,0,-.02,0,K2);legs.push([L,K2,sx,sz])}
  var lz=new T.Mesh(trG,mLaser);lz.visible=false;lz.frustumCulled=false;scene.add(lz);
  scene.add(g);return {g:g,u:hull,hull:hull,tur:tur,legs:legs,rad:mr,fl:fl,sh:{visible:false},mat:mat,lz:lz,cus:6,gm:mr};
}
/* 지휘 모함: 원반 선체 · 추진기 3 · 하부 방출기 · 방어막 */
var mHvR=null;
function mkHive(){
  var mat=botMat(BT.hive.col,{sh:60}),md=mDk||(mDk=PM(0x2b2930)),ms=new T.MeshBasicMaterial({color:0x8fd0ff,transparent:true,opacity:.16,depthWrite:false,side:T.DoubleSide}),
      mrot=mHvR||(mHvR=new T.MeshBasicMaterial({color:0xc0d8e6,transparent:true,opacity:.35,depthWrite:false})),g=new T.Group(),u=new T.Group(),rot=[],q,o,a;
  g.rotation.order='YXZ';g.add(u);u.position.y=1.5;
  o=new T.Mesh(gC(2.3,2.7,.7,14),mat);o.castShadow=true;u.add(o);o=new T.Mesh(gC(1.5,2.3,.5,14),mat);o.position.y=.58;u.add(o);o=new T.Mesh(gS(1,14,10),md);o.scale.y=.5;o.position.y=.9;u.add(o);
  o=new T.Mesh(gC(2.74,2.74,.12,14),md);o.position.y=-.06;u.add(o);o=new T.Mesh(gC(1.2,.7,.6,12),md);o.position.y=-.62;u.add(o);
  var em=new T.Mesh(gS(.42,12,10),mCore);em.position.y=-1;u.add(em);o=new T.Mesh(gT(.7,.05,8,24),mCore);o.rotation.x=Math.PI/2;o.position.y=-.86;u.add(o);
  for(q=0;q<8;q++){a=q*.785;box(.5,.16,.08,mRed,Math.cos(a)*2.66,.02,Math.sin(a)*2.66,u).rotation.y=-a+Math.PI/2}
  for(q=0;q<3;q++){a=q*2.094+.5;o=new T.Mesh(gC(.7,.8,.5,12),md);o.position.set(Math.cos(a)*2.9,.1,Math.sin(a)*2.9);u.add(o);box(1,.2,.4,mat,Math.cos(a)*2.3,.1,Math.sin(a)*2.3,u).rotation.y=-a;
    o=new T.Mesh(gC(.66,.66,.02,14),mrot);o.position.set(Math.cos(a)*2.9,.4,Math.sin(a)*2.9);u.add(o);o=box(1.24,.02,.08,md,Math.cos(a)*2.9,.41,Math.sin(a)*2.9,u);rot.push(o)}
  var shd=new T.Mesh(gS(3.9,18,12),ms);shd.scale.y=.6;shd.visible=false;u.add(shd);
  var fl=box(.5,.5,.5,mFlash,0,-1.1,0,u);fl.visible=false;
  var lz=new T.Mesh(trG,mBeam);lz.visible=false;lz.frustumCulled=false;scene.add(lz);
  scene.add(g);return {g:g,u:u,rot:rot,shd:shd,em:em,fl:fl,sh:{visible:false},mat:mat,lz:lz,cus:7,gm:ms};
}
