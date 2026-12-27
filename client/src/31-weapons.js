/* 무기: 소총 · 산탄총 · 저격총 */
/* cat 0 주무기 · 1 보조무기 · 2 특수 무기. at 탄종(무한 맵 가방): p 권총탄 r 소총탄 s 산탄 h 대구경탄 b 볼트 x 폭발탄 e 에너지
   0~5는 아케이드에서도 사용, 6 이후는 무한 맵 전용 */
var WP=[
 {n:'소총',snd:'rifle',cat:0,at:'r',tier:1,mag:24,res:72,max:240,add:48,rate:.105,dmg:34,pel:1,base:.003,sp:.014,af:.65,ads:46,rel:1.1,kick:.014,bl:.22,vol:.2,fq:2200,low:6},
 {n:'산탄총',snd:'sg',cat:0,at:'s',tier:1,mag:6,res:18,max:60,add:8,rate:.8,dmg:15,pel:8,base:.055,sp:0,af:.3,ads:58,rel:1.45,kick:.05,bl:.6,vol:.3,fq:900,low:2},
 {n:'저격총',snd:'snp',scope:1,cat:0,at:'h',tier:2,mag:5,res:15,max:40,add:5,rate:1.15,dmg:130,pel:1,base:.045,sp:0,af:1,ads:18,rel:1.7,kick:.06,bl:.8,vol:.32,fq:3400,low:2},
 {n:'로켓런처',snd:'rkt',cat:2,at:'x',tier:3,mag:1,res:0,max:9,add:0,rate:.7,dmg:0,pel:0,base:0,sp:0,af:0,ads:55,rel:1.35,kick:.08,bl:1,vol:.3,fq:500,low:1,rocket:1,nc:1},
 {n:'화염방사기',cat:2,at:'e',tier:3,mag:100,res:100,max:300,add:60,rate:.05,dmg:7,pel:0,base:0,sp:0,af:0,ads:60,rel:1.8,kick:.0015,bl:.04,vol:.1,fq:800,low:15,flame:1,own:'flame'},
 {n:'레일건',snd:'rail',cat:2,at:'h',tier:3,mag:3,res:6,max:18,add:3,rate:1.3,dmg:240,pel:1,base:.002,sp:0,af:.5,ads:30,rel:2,kick:.07,bl:.9,vol:.3,fq:4000,low:1,rail:1,own:'rail',nc:1},
 {n:'기관단총',snd:'smg',cat:0,at:'p',tier:1,mag:30,res:0,max:0,add:0,rate:.068,dmg:20,pel:1,base:.012,sp:.02,af:.5,ads:52,rel:1,kick:.008,bl:.14,low:8},
 {n:'경기관총',snd:'lmg',cat:0,at:'r',tier:2,mag:80,res:0,max:0,add:0,rate:.088,dmg:31,pel:1,base:.014,sp:.03,af:.5,ads:50,rel:2.7,kick:.012,bl:.12,low:15,hv:1},
 {n:'석궁',snd:'xbow',cat:0,at:'b',tier:2,mag:1,res:0,max:0,add:0,rate:.25,dmg:190,pel:1,base:.002,sp:0,af:1,ads:30,rel:1.2,kick:.02,bl:.5,low:1,sil:1,nc:1},
 {n:'권총',snd:'pst',cat:1,at:'p',tier:1,mag:12,res:0,max:0,add:0,rate:.15,dmg:30,pel:1,base:.008,sp:.03,af:.6,ads:52,rel:.85,kick:.02,bl:.3,low:3},
 {n:'리볼버',snd:'rev',cat:1,at:'h',tier:2,mag:6,res:0,max:0,add:0,rate:.42,dmg:96,pel:1,base:.006,sp:.02,af:.8,ads:44,rel:1.6,kick:.06,bl:.7,low:2,nc:1},
 {n:'유탄발사기',snd:'gl',cat:2,at:'x',tier:3,mag:4,res:0,max:0,add:0,rate:.6,dmg:0,pel:0,base:0,sp:0,af:0,ads:55,rel:2.2,kick:.06,bl:.8,low:1,gl:1,nc:1},
 {n:'전격포',snd:'arc',cat:2,at:'e',tier:3,mag:40,res:0,max:0,add:0,rate:.12,dmg:27,pel:0,base:0,sp:0,af:0,ads:56,rel:1.8,kick:.004,bl:.05,low:8,arc:1,nc:1},
 /* 현대 화기(무한 맵). bst 점사 발수 · bcd 점사 간격 · scope 조준경 화면 · prc 관통 */
 {n:'카빈',snd:'ar',cat:0,at:'r',tier:2,mag:30,res:0,max:0,add:0,rate:.082,dmg:32,pel:1,base:.002,sp:.011,af:.75,ads:40,rel:1.25,kick:.011,bl:.16,low:8},
 {n:'불펍 소총',snd:'ar2',cat:0,at:'r',tier:2,mag:30,res:0,max:0,add:0,rate:.06,dmg:37,pel:1,base:.002,sp:.01,af:.8,ads:36,rel:1.35,kick:.012,bl:.13,low:6,bst:3,bcd:.3},
 {n:'지정사수소총',snd:'dmr',cat:0,at:'h',tier:3,mag:10,res:0,max:0,add:0,rate:.24,dmg:92,pel:1,base:.004,sp:.02,af:.95,ads:24,rel:1.7,kick:.04,bl:.5,low:3},
 {n:'PDW',snd:'pdw',cat:0,at:'p',tier:2,mag:40,res:0,max:0,add:0,rate:.055,dmg:19,pel:1,base:.008,sp:.014,af:.5,ads:50,rel:1.05,kick:.006,bl:.1,low:10},
 {n:'자동 산탄총',snd:'sg2',cat:0,at:'s',tier:3,mag:8,res:0,max:0,add:0,rate:.3,dmg:13,pel:8,base:.06,sp:0,af:.3,ads:56,rel:1.9,kick:.045,bl:.5,low:2},
 {n:'기관권총',snd:'mp',cat:1,at:'p',tier:2,mag:20,res:0,max:0,add:0,rate:.058,dmg:19,pel:1,base:.014,sp:.03,af:.5,ads:54,rel:.95,kick:.012,bl:.2,low:5},
 {n:'소음 권총',snd:'sup',cat:1,at:'p',tier:2,mag:12,res:0,max:0,add:0,rate:.16,dmg:34,pel:1,base:.006,sp:.025,af:.7,ads:50,rel:.9,kick:.016,bl:.25,low:3,sil:1},
 {n:'대물 저격총',snd:'amr',cat:2,at:'h',tier:3,mag:5,res:0,max:0,add:0,rate:1.5,dmg:420,pel:1,base:.05,sp:0,af:1,ads:14,rel:2.6,kick:.09,bl:1,low:1,scope:1,prc:1,hv:1},
 /* 보조 무기 확장(0.9.1). stn 맞은 적이 잠깐 멈춤 · melee 근접 무기(탄약 없음, 사격 휘두르기 · 조준 내려찍기) */
 {n:'대구경 자동권총',snd:'hp',cat:1,at:'p',tier:2,mag:9,res:0,max:0,add:0,rate:.24,dmg:56,pel:1,base:.007,sp:.03,af:.75,ads:46,rel:1.1,kick:.045,bl:.5,low:2},
 {n:'절단 산탄총',snd:'sgs',cat:1,at:'s',tier:2,mag:2,res:0,max:0,add:0,rate:.3,dmg:15,pel:9,base:.085,sp:0,af:.2,ads:58,rel:1.5,kick:.07,bl:.7,low:1,nc:1},
 {n:'석궁 권총',snd:'xbow',cat:1,at:'b',tier:2,mag:1,res:0,max:0,add:0,rate:.25,dmg:120,pel:1,base:.004,sp:0,af:1,ads:40,rel:.95,kick:.015,bl:.4,low:1,sil:1,nc:1},
 {n:'전격 권총',snd:'shk',cat:1,at:'e',tier:3,mag:16,res:0,max:0,add:0,rate:.2,dmg:28,pel:1,base:.006,sp:.02,af:.7,ads:50,rel:1.2,kick:.012,bl:.25,low:4,stn:.45,nc:1},
 {n:'전투 도끼',cat:1,at:'m',tier:2,mag:1,res:0,max:0,add:0,rate:.44,dmg:80,pel:0,base:0,sp:0,af:0,ads:60,rel:0,kick:0,bl:0,low:0,melee:1,sil:1,nc:1}],
 /* 반동 충격량: 후퇴 · 총구 들림 · 좌우 · 기울임 */
 RC=[[.9,.8,.5,.8],[1.7,2.6,1,1.6],[1.9,3,.8,1.2],[1.5,2.2,1,2],[.1,.08,.2,.3],[1.7,2.8,.6,1],
     [.6,.5,.4,.6],[1,.9,.6,.9],[1.2,1.4,.4,.8],[1,1.5,.5,.8],[1.8,3.2,.8,1.4],[1.6,2.4,1,1.8],[.12,.1,.25,.3],
     [.85,.7,.45,.7],[.8,.75,.4,.6],[1.5,2.2,.6,1],[.5,.4,.35,.5],[1.5,2.2,.9,1.4],[.7,.9,.6,.8],[.8,1.2,.4,.7],[2.4,3.8,.9,1.4],
     [1.5,2.4,.6,1],[2.2,3.6,1.1,1.8],[.9,1.1,.4,.7],[.5,.6,.5,.6],[0,0,0,0]],
 guns=[],flash,CUR=0,DMAG=[],dmI=0,gunLow;
(function(){
  /* ── 재질 ──────────────────────────────────────────────
     무광(폴리머·도장) m · 강철 s · 목재 w · 발광 e.
     색은 정점 색으로 넣고 재질별로 한 메시에 병합해, 화기 1정이 메시 10개 안팎으로 끝납니다. */
  var mcS=tex(function(g){var r=g.createLinearGradient(0,0,0,128);r.addColorStop(0,'#eef1f8');r.addColorStop(.3,'#9a9eae');r.addColorStop(.47,'#3a3b43');r.addColorStop(.53,'#23232a');r.addColorStop(.6,'#6f6358');r.addColorStop(.8,'#3a3632');r.addColorStop(1,'#141418');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(40,28,1,40,28,36);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.22,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(96,40,1,96,40,22);r.addColorStop(0,'rgba(210,225,255,.5)');r.addColorStop(1,'rgba(210,225,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(64,64,44,64,64,64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.74,'rgba(185,198,235,.36)');r.addColorStop(1,'rgba(14,14,20,.92)');g.fillStyle=r;g.fillRect(0,0,128,128)}),
  /* 도장 · 폴리머: 위에서 내려오는 넓은 빛, 아래로 갈수록 어둡고 바닥에서 올라오는 따뜻한 빛, 가장자리 테 */
  mcM=tex(function(g){var r=g.createLinearGradient(0,0,0,128);r.addColorStop(0,'#ffffff');r.addColorStop(.26,'#e3e6ed');r.addColorStop(.52,'#a2a5b1');r.addColorStop(.78,'#5c5f6a');r.addColorStop(1,'#33353d');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(44,30,2,44,30,58);r.addColorStop(0,'rgba(255,255,255,.8)');r.addColorStop(.3,'rgba(255,255,255,.24)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(64,134,4,64,134,56);r.addColorStop(0,'rgba(196,152,112,.34)');r.addColorStop(1,'rgba(196,152,112,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(64,64,42,64,64,64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.8,'rgba(198,210,240,.3)');r.addColorStop(1,'rgba(16,16,22,.6)');g.fillStyle=r;g.fillRect(0,0,128,128)}),
  /* 천: 반짝임 없이 부드럽게 감기는 빛, 가장자리에 보풀 같은 밝은 테 */
  mcC=tex(function(g){var r=g.createLinearGradient(0,0,0,128);r.addColorStop(0,'#fbfbfb');r.addColorStop(.4,'#cfd1d6');r.addColorStop(.72,'#84878f');r.addColorStop(1,'#4b4d55');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(50,36,4,50,36,80);r.addColorStop(0,'rgba(255,255,255,.34)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(64,64,46,64,64,64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.7,'rgba(232,236,246,.22)');r.addColorStop(1,'rgba(40,42,50,.3)');g.fillStyle=r;g.fillRect(0,0,128,128)}),
  /* 가죽 · 고무: 어두운 바탕에 좁고 번들거리는 빛 */
  mcR=tex(function(g){var r=g.createLinearGradient(0,0,0,128);r.addColorStop(0,'#f1f2f5');r.addColorStop(.3,'#b4b7c0');r.addColorStop(.6,'#6b6e78');r.addColorStop(1,'#2a2b31');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(42,28,1,42,28,30);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(.3,'rgba(255,255,255,.3)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(64,64,44,64,64,64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.8,'rgba(180,190,220,.22)');r.addColorStop(1,'rgba(12,12,16,.7)');g.fillStyle=r;g.fillRect(0,0,128,128)}),
  tGrain=tex(function(g){var q,x,y,l,a;g.fillStyle='#f2f2f2';g.fillRect(0,0,128,128);for(q=0;q<1500;q++){g.fillStyle='rgba(0,0,0,'+(.03+Math.random()*.1)+')';g.fillRect(Math.random()*128,Math.random()*128,1,1)}
    for(q=0;q<300;q++){g.fillStyle='rgba(255,255,255,'+(.1+Math.random()*.2)+')';g.fillRect(Math.random()*128,Math.random()*128,1,1)}
    g.lineWidth=.35;for(q=0;q<26;q++){x=Math.random()*128;y=Math.random()*128;l=3+Math.random()*10;a=Math.random()*6.28;g.strokeStyle='rgba(255,255,255,'+(.1+Math.random()*.16)+')';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.35);g.stroke()}grime(g,.12)}),
  tBrush=tex(function(g){g.fillStyle='#efefef';g.fillRect(0,0,128,128);for(var q=0;q<260;q++){g.strokeStyle='rgba('+(Math.random()<.5?'0,0,0':'255,255,255')+','+(.04+Math.random()*.1)+')';g.lineWidth=.5;var y=Math.random()*128;g.beginPath();g.moveTo(0,y);g.lineTo(128,y);g.stroke()}}),
  tWood=tex(function(g){g.fillStyle='#b08a66';g.fillRect(0,0,128,128);for(var q=0;q<40;q++){g.strokeStyle='rgba(70,44,26,'+(.15+Math.random()*.3)+')';g.lineWidth=.5+Math.random();g.beginPath();var y=Math.random()*128;g.moveTo(0,y);g.bezierCurveTo(40,y+Math.random()*8-4,90,y+Math.random()*8-4,128,y+Math.random()*6-3);g.stroke()}grime(g,.1)}),
  tCloth=tex(function(g){var q;g.fillStyle='#ececec';g.fillRect(0,0,128,128);for(q=0;q<128;q+=2){g.fillStyle='rgba(0,0,0,'+(.02+Math.random()*.035)+')';g.fillRect(q,0,1,128);g.fillRect(0,q,128,1)}
    for(q=0;q<128;q+=16){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(q,0,1,128);g.fillRect(0,q,128,1);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(q+1,0,.7,128);g.fillRect(0,q+1,128,.7)}grime(g,.16)}), /* 립스톱: 잔 올 위에 굵은 격자 */
  tLeath=tex(function(g){var q,x,y;g.fillStyle='#e6e6e6';g.fillRect(0,0,128,128);for(q=0;q<900;q++){x=Math.random()*128;y=Math.random()*128;g.fillStyle='rgba(0,0,0,'+(.05+Math.random()*.1)+')';g.beginPath();g.arc(x,y,.5+Math.random()*.9,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,'+(.08+Math.random()*.1)+')';g.fillRect(x-.6,y-.8,.8,.5)}grime(g,.14)}),
  /* 렌즈: 접안(가운데는 비치고 가장자리는 어두운 유리와 조준선) · 창(반사와 원형 조준선) · 점 · 대물(코팅 유리) */
  tOcu=tex(function(c){var r=c.createRadialGradient(64,64,8,64,64,64);r.addColorStop(0,'rgba(120,150,170,.05)');r.addColorStop(.78,'rgba(40,60,80,.14)');r.addColorStop(.93,'rgba(8,10,14,.92)');r.addColorStop(1,'rgba(0,0,0,1)');c.fillStyle=r;c.beginPath();c.arc(64,64,64,0,7);c.fill();
    c.strokeStyle='rgba(8,8,10,.92)';c.lineWidth=1.3;c.beginPath();c.moveTo(64,8);c.lineTo(64,54);c.moveTo(64,74);c.lineTo(64,120);c.moveTo(8,64);c.lineTo(54,64);c.moveTo(74,64);c.lineTo(120,64);c.stroke();
    c.fillStyle='rgba(255,70,50,.95)';c.beginPath();c.arc(64,64,1.5,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=7;c.beginPath();c.arc(64,64,47,3.6,4.5);c.stroke()}),
  tWin=tex(function(c){var r=c.createLinearGradient(0,0,128,128),q;r.addColorStop(0,'rgba(175,205,235,.26)');r.addColorStop(.5,'rgba(120,150,180,.05)');r.addColorStop(1,'rgba(175,205,235,.18)');c.fillStyle=r;c.fillRect(0,0,128,128);
    c.strokeStyle='rgba(255,64,44,.92)';c.lineWidth=2;c.beginPath();c.arc(64,64,18,0,7);c.stroke();c.fillStyle='rgba(255,64,44,1)';c.beginPath();c.arc(64,64,2.6,0,7);c.fill();
    for(q=0;q<4;q++){c.save();c.translate(64,64);c.rotate(q*1.5708);c.fillRect(-1,-26,2,7);c.restore()}}),
  tDot=tex(function(c){var r=c.createRadialGradient(64,64,6,64,64,64);r.addColorStop(0,'rgba(150,180,205,.05)');r.addColorStop(.8,'rgba(150,185,215,.2)');r.addColorStop(1,'rgba(10,12,16,.9)');c.fillStyle=r;c.beginPath();c.arc(64,64,64,0,7);c.fill();
    c.fillStyle='rgba(255,64,44,1)';c.beginPath();c.arc(64,64,3.2,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=6;c.beginPath();c.arc(64,64,48,3.7,4.5);c.stroke()}),
  tObj=tex(function(c){var r=c.createRadialGradient(50,46,4,64,64,64);r.addColorStop(0,'#b7a6e6');r.addColorStop(.35,'#4c4a86');r.addColorStop(.8,'#1c2440');r.addColorStop(1,'#07080c');c.fillStyle=r;c.beginPath();c.arc(64,64,64,0,7);c.fill();
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=5;c.beginPath();c.arc(64,64,44,3.5,4.6);c.stroke()}),
  /* 겉면만 그림: 조준경 통 안쪽이 보이지 않아 접안 렌즈 너머가 그대로 비침 */
  MAT={m:new T.MeshMatcapMaterial({matcap:mcM,map:tGrain,vertexColors:true}),
       s:new T.MeshMatcapMaterial({matcap:mcS,map:tBrush,vertexColors:true}),
       w:new T.MeshMatcapMaterial({matcap:mcM,map:tWood,vertexColors:true}),
       c:new T.MeshMatcapMaterial({matcap:mcC,map:tCloth,vertexColors:true}),
       r:new T.MeshMatcapMaterial({matcap:mcR,map:tLeath,vertexColors:true}),
       e:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})},
  mOcu=new T.MeshBasicMaterial({map:tOcu,transparent:true,depthWrite:false}),mWin=new T.MeshBasicMaterial({map:tWin,transparent:true,depthWrite:false,side:T.DoubleSide}),
  mDot=new T.MeshBasicMaterial({map:tDot,transparent:true,depthWrite:false}),mObj=new T.MeshBasicMaterial({map:tObj}),mMask=new T.MeshBasicMaterial({colorWrite:false}),MSK=[],
  /* 색 */
  K1=0x656771,K2=0x4f515a,G1=0x9a9da8,ST=0xb9bcc6,ST2=0x74767f,FD=0xc4a97f,OL=0x8a9268,WD=0xffffff,BR=0xd2a852,RB=0x303034,AC=0xA68FBD,BLK=0x0b0b0e,CU=0xc08552,
  GLV=0xa39070,GLV2=0x45464d,SLV=0x66735a,SLV2=0x4a5442,TEAL=0x52cdb6,
  BK=null,TG=null,BASE=null,M4=new T.Matrix4(),N3=new T.Matrix3(),V=new T.Vector3(),E=new T.Euler(),Q=new T.Quaternion(),ONE=new T.Vector3(1,1,1),ZA=new T.Vector3(0,0,1),
  g,mag,bolt,lh,pump,drum,war,core,shl,q,sy,LA0=null,BLD=[],LOW=0,LOWG=null,LOWC={};

  /* ── 제작 도구 ─────────────────────────────────────────
     f는 앞쪽 거리(총구 방향이 +). 내부 좌표는 앞이 -z. */
  /* 정점 색에 두 가지를 굽는다. 아래를 향한 면은 어둡게(빛이 덜 드는 자리), 깎아 낸 모서리 면은 밝게(닳아서 바탕이 드러난 자리).
     모서리 면은 XP가 만든 도형에서만 찾는다: 두께 방향(x) 성분이 어중간한 면이 깎은 면. */
  var EWK={s:.3,m:.16,w:.1,c:0,r:.08,e:0};
  function push(geo,mat,col){
    var gg=geo.index?geo.toNonIndexed():geo,P=gg.attributes.position,N=gg.attributes.normal,b=BK[mat],i,r=(col>>16&255)/255,gr=(col>>8&255)/255,bl=(col&255)/255,ew=!LOW&&geo.userData.ew?EWK[mat]:0,sh=mat==='e'?0:mat==='c'?.2:.26,k,w,ax;
    if(BASE)M4.premultiply(BASE);N3.getNormalMatrix(M4);
    for(i=0;i<P.count;i++){V.fromBufferAttribute(P,i).applyMatrix4(M4);b[0].push(V.x,V.y,V.z);b[3].push((V.z+V.x*.6)*(mat==='w'?3:mat==='c'||mat==='r'?16:7),V.y*(mat==='w'?14:mat==='c'||mat==='r'?16:7));
      w=0;if(ew){ax=Math.abs(N.getX(i));if(ax>.2&&ax<.94)w=ew}
      V.fromBufferAttribute(N,i).applyMatrix3(N3).normalize();b[1].push(V.x,V.y,V.z);k=1-sh*Math.max(0,.35-V.y)/1.35;b[2].push((r+(1-r)*w)*k,(gr+(1-gr)*w)*k,(bl+(1-bl)*w)*k)}
    if(gg!==geo)gg.dispose();geo.dispose();
  }
  function A(geo,mat,col,x,y,f,rx,ry,rz){if(LOW&&mat==='e'){geo.dispose();return}E.set(rx||0,ry||0,rz||0);Q.setFromEuler(E);V.set(x||0,y||0,-(f||0));M4.compose(V,Q,ONE);push(geo,mat,col)}
  /* 축(z)을 방향 (dx,dy,dz)로 돌려 가운데를 (x,y,z)에 둠. 팔뚝처럼 비스듬한 원통용 */
  function AD(geo,mat,col,x,y,z,dx,dy,dz){var l=Math.hypot(dx,dy,dz);Q.setFromUnitVectors(ZA,V.set(dx/l,dy/l,dz/l));V.set(x,y,z);M4.compose(V,Q,ONE);push(geo,mat,col)}
  function base(x,y,f,rx,ry,rz){if(x==null){BASE=null;return}BASE=new T.Matrix4().compose(new T.Vector3(x,y,-f),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0)),ONE)}
  function beg(t){end();TG=t;BK={m:[[],[],[],[]],s:[[],[],[],[]],w:[[],[],[],[]],c:[[],[],[],[]],r:[[],[],[],[]],e:[[],[],[],[]]};return t}
  function end(){if(!TG)return;var k,b,ge;for(k in BK){b=BK[k];if(!b[0].length)continue;ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(b[0],3));ge.setAttribute('normal',new T.Float32BufferAttribute(b[1],3));
      ge.setAttribute('color',new T.Float32BufferAttribute(b[2],3));ge.setAttribute('uv',new T.Float32BufferAttribute(b[3],2));TG.add(new T.Mesh(ge,MAT[k]))}TG=null;BK=null;BASE=null}
  function part(par,x,y,f){var p=new T.Group();p.position.set(x||0,y||0,-(f||0));par.add(p);return p}
  function hgrp(par){var h=new T.Group();h.userData.hand=1;par.add(h);return h}
  /* 옆모습 윤곽에 두께 w. 점은 [f,y], 곡선은 [제어 f, 제어 y, f, y] */
  function XP(pts,w,bv){var s=new T.Shape(),i,p;s.moveTo(pts[0][0],pts[0][1]);for(i=1;i<pts.length;i++){p=pts[i];if(p.length>2)s.quadraticCurveTo(p[0],p[1],p[2],p[3]);else s.lineTo(p[0],p[1])}
    bv=LOW?0:bv==null?.003:bv;var d=Math.max(.0006,w-2*bv),ge=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:bv>0,bevelThickness:bv,bevelSize:bv,bevelOffset:-bv,bevelSegments:1,steps:1,curveSegments:5});
    ge.translate(0,0,-d/2);ge.rotateY(Math.PI/2);ge.userData.ew=bv>0?1:0;return ge}
  function BX(w,h,d,bv){return XP([[-d/2,-h/2],[d/2,-h/2],[d/2,h/2],[-d/2,h/2]],w,bv==null?Math.min(w,h,d)*.16:bv)}
  function QB(w,h,d){return new T.BoxGeometry(w,h,d)}
  function lo(sg){return LOW?Math.max(6,sg>>1):sg}
  function CY(r1,r2,len,sg){var ge=new T.CylinderGeometry(r1,r2,len,lo(sg||20));ge.rotateX(Math.PI/2);return ge} /* 축이 총열 방향. r1 뒤, r2 앞 */
  function LA(pts,sg){var a=[],i;for(i=0;i<pts.length;i++)a.push(new T.Vector2(pts[i][0],pts[i][1]));var ge=new T.LatheGeometry(a,lo(sg||20));ge.rotateX(-Math.PI/2);return ge} /* [반지름, 앞쪽 거리] */
  function TR(r,t,sg){return new T.TorusGeometry(r,t,LOW?4:6,lo(sg||20))}
  /* 접안 렌즈에는 '깊이 가림막'을 함께 둠: 색은 그리지 않고 깊이만 써서, 조준할 때 렌즈 원 안쪽으로는 총의 다른 부분이 그려지지 않음.
     통 안의 조절 뭉치나 앞쪽 테가 시야를 좁히지 않고 렌즈 전체로 너머가 보임. 조준할 때만 켬(80-view) */
  function lens(par,mat,r,x,y,f,back){if(LOW)return;var ge=typeof r==='number'?new T.CircleGeometry(r,20):new T.PlaneGeometry(r[0],r[1]),m=new T.Mesh(ge,mat),k;m.position.set(x,y,-f);if(back)m.rotation.y=Math.PI;par.add(m);
    if(mat===mOcu){k=new T.Mesh(ge,mMask);k.position.copy(m.position);k.renderOrder=-10;k.visible=false;k.userData.hand=1;par.add(k);MSK.push(k)}return m}

  /* ── 세부 ─────────────────────────────────────────────
     이음매 · 핀 · 나사 · 표시. 낮은 단계 모델(LOW)에서는 모두 생략 */
  function seam(x,y,f0,f1){if(!LOW)A(QB(.0008,.0015,f1-f0),'e',BLK,x,y,(f0+f1)/2)}           /* 옆면에 가로로 난 판 이음매 */
  function seamV(x,f,y0,y1){if(!LOW)A(QB(.0008,y1-y0,.0015),'e',BLK,x,(y0+y1)/2,f)}          /* 세로 이음매 */
  function seamT(y,f0,f1,x){if(!LOW)A(QB(.0015,.0008,f1-f0),'e',BLK,x||0,y,(f0+f1)/2)}      /* 윗면의 이음매 */
  function pin(y,f,w,r,col){if(LOW)return;r=r||.004;A(CY(r,r,w+.003,10),'s',col||ST2,0,y,f,0,1.5708);A(CY(r*.42,r*.42,w+.0036,6),'e',BLK,0,y,f,0,1.5708)} /* 몸통을 가로지르는 핀 */
  function screw(x,y,f,r){if(LOW)return;r=r||.003;A(CY(r,r,.003,6),'s',ST2,x,y,f,0,1.5708);A(QB(.0034,r*.3,r*1.5),'e',BLK,x,y,f)}      /* 옆면의 나사 머리 */
  function mark(x,y,f,col,l,h){if(!LOW)A(QB(.0007,h||.003,l||.003),'e',col||0xe8e8e8,x,y,f)} /* 옆면의 표시 */
  function ribs(x,y,f0,n,st,h,l){if(LOW)return;for(var k=0;k<n;k++)A(QB(.0009,h,l||.002),'e',BLK,x,y,f0+k*st)}   /* 옆면의 미끄럼 방지 홈 */

  /* ── 공통 부품 ───────────────────────────────────────── */
  function rail(y,f0,f1,w,col){w=w||.021;A(QB(w,LOW?.008:.004,f1-f0),'m',col||K2,0,y+(LOW?.004:.002),(f0+f1)/2);if(!LOW)for(var f=f0+.005;f<f1-.003;f+=.0101)A(QB(w+.0012,.0046,.0054),'m',col||K2,0,y+.0062,f)}
  function barrel(y,f0,f1,r,col){var l=f1-f0;A(LA([[r*1.3,0],[r*1.3,l*.1],[r,l*.14],[r,l],[r*.5,l]],16),'s',col||ST2,0,y,f0)}
  function fhider(y,f,r){A(LA([[r*1.1,0],[r*1.55,.006],[r*1.55,.04],[r*1.3,.046],[r*.6,.046]],12),'s',ST2,0,y,f);for(var k=0;k<3;k++)A(QB(.0028,r*3.3,.02),'e',BLK,0,y,f+.024,0,0,k*1.047);return f+.046}
  function brake(y,f,r){A(BX(r*4.6,r*3,.056,.003),'s',ST2,0,y,f+.028);A(QB(r*4.8,r*1.3,.011),'e',BLK,0,y,f+.015);A(QB(r*4.8,r*1.3,.011),'e',BLK,0,y,f+.038);return f+.056}
  function suppr(y,f,r,len,col){A(LA([[r*.6,0],[r,.004],[r,len-.006],[r*.86,len],[r*.4,len]],20),'m',col||K1,0,y,f);A(TR(r*.96,.0016,20),'m',K2,0,y,f+len*.3);A(TR(r*.96,.0016,20),'m',K2,0,y,f+len*.62);return f+len}
  function pgrip(y0,f0,L,col,w){var b=L*.42;A(XP([[f0+.02,y0],[f0+.021,y0-L*.3],[f0+.014-b*.5,y0-L*.62,f0+.016-b,y0-L],[f0-.03-b,y0-L],[f0-.026-b*.45,y0-L*.5,f0-.024,y0]],w||.032,.008),'m',col);
    A(QB((w||.032)+.001,L*.5,.03),'m',K2,0,y0-L*.55,f0-.004-b*.55,-.4)}
  function tguard(f0,f1,y,col,mat){A(XP([[f0,y],[f1,y],[f1,y-.004],[f1-.006,y-.03],[f0+.004,y-.032],[f0,y-.028],[f0+.004,y-.026],[f1-.011,y-.025],[f1-.007,y-.004],[f0,y-.004]],.012,.001),mat||'m',col||K2);
    A(XP([[f0+(f1-f0)*.42,y-.003],[f0+(f1-f0)*.52,y-.003],[f0+(f1-f0)*.6,y-.021],[f0+(f1-f0)*.52,y-.022]],.006,.001),'s',ST2)}
  function hguard(f0,f1,y,hw,hh,col,top){var f,k=0;A(XP([[f0,y-hh],[f1,y-hh],[f1,y+hh],[f0,y+hh]],hw*2,Math.min(hw,hh)*.42),'m',col);for(f=f0+.035;f<f1-.03;f+=.046)A(QB(hw*2+.001,.009,.027),'e',BLK,0,y-.001,f);
    if(LOW)return;A(XP([[f0-.004,y-hh*.96],[f0+.012,y-hh*.96],[f0+.012,y+hh*.96],[f0-.004,y+hh*.96]],hw*2+.004,Math.min(hw,hh)*.4),'m',K2);A(XP([[f1-.007,y-hh-.0012],[f1+.002,y-hh-.0012],[f1+.002,y+hh+.0012],[f1-.007,y+hh+.0012]],hw*2+.0024,Math.min(hw,hh)*.42),'m',K2);
    for(f=f0+.035;f<f1-.03;f+=.046){A(QB(hw*2+.0016,.0012,.031),'m',K2,0,y+.0046,f);A(QB(hw*2+.0016,.0012,.031),'m',K2,0,y-.0066,f);if(top!==0&&k++%2===0)A(QB(.01,.0008,.026),'e',BLK,0,y+hh+.0003,f)}
    screw(-hw-.0006,y-hh*.5,f0+.022);screw(-hw-.0006,y-hh*.5,f1-.02);screw(hw+.0006,y-hh*.5,f0+.022);screw(hw+.0006,y-hh*.5,f1-.02)}
  function stockFixed(f0,y,col){A(XP([[f0,y+.026],[f0,y-.028],[f0-.07,y-.04],[f0-.25,y-.092],[f0-.275,y-.092],[f0-.275,y+.026],[f0-.23,y+.032],[f0-.06,y+.03]],.04,.007),'m',col);A(BX(.042,.122,.014,.004),'r',RB,0,y-.033,f0-.281);if(LOW)return;for(var k=0;k<5;k++)A(QB(.043,.0016,.0155),'e',BLK,0,y-.08+k*.024,f0-.281);A(QB(.0412,.014,.03),'e',BLK,0,y-.058,f0-.22);seamT(y+.0322,f0-.21,f0-.08,-.012);seamT(y+.0322,f0-.21,f0-.08,.012);screw(-.0206,y-.006,f0-.04);screw(-.0206,y-.02,f0-.25)}
  function stockTele(f0,y,col){A(CY(.0125,.0125,.17,14),'m',K2,0,y,f0-.085);A(XP([[f0-.07,y+.022],[f0-.2,y+.024],[f0-.215,y+.012],[f0-.215,y-.085],[f0-.19,y-.09],[f0-.15,y-.03],[f0-.07,y-.02]],.036,.006),'m',col);A(BX(.038,.112,.012,.004),'r',RB,0,y-.036,f0-.22);if(LOW)return;for(var k=0;k<5;k++)A(QB(.039,.0016,.0135),'e',BLK,0,y-.078+k*.021,f0-.22);A(BX(.012,.008,.03,.002),'m',K2,0,y-.03,f0-.13,-.3);A(QB(.0372,.012,.02),'e',BLK,0,y-.07,f0-.185);for(k=0;k<4;k++)A(QB(.004,.0008,.004),'e',BLK,0,y+.0128,f0-.03-k*.03)}
  function stockSkel(f0,y,col){A(CY(.0055,.0055,.2,8),'m',col,0,y+.014,f0-.1);AD(CY(.0055,.0055,.21,8),'m',col,0,y-.03,-(f0-.1),0,-.3,1);A(BX(.03,.11,.014,.004),'r',RB,0,y-.022,f0-.205);if(LOW)return;for(var k=0;k<4;k++)A(QB(.031,.0016,.0155),'e',BLK,0,y-.06+k*.024,f0-.205);A(BX(.016,.016,.02,.004),'m',K2,0,y+.012,f0-.008)}
  function stockChassis(f0,y,col){A(XP([[f0,y+.02],[f0,y-.03],[f0-.06,y-.036],[f0-.1,y-.085],[f0-.22,y-.09],[f0-.26,y-.075],[f0-.26,y+.016],[f0-.2,y+.02]],.036,.006),'m',col);
    A(BX(.03,.024,.11,.006),'m',K2,0,y+.034,f0-.14);A(BX(.012,.018,.012,.002),'s',ST2,-.008,y+.012,f0-.11);A(BX(.012,.018,.012,.002),'s',ST2,.008,y+.012,f0-.17);A(BX(.04,.1,.014,.004),'r',RB,0,y-.03,f0-.267);if(LOW)return;for(var k=0;k<4;k++)A(QB(.041,.0016,.0155),'e',BLK,0,y-.066+k*.024,f0-.267);seamT(y+.0466,f0-.19,f0-.09);screw(-.0186,y-.01,f0-.03);screw(-.0186,y-.05,f0-.2);A(CY(.006,.006,.008,10),'s',ST2,-.019,y+.034,f0-.14,0,1.5708)}
  function bipod(y,f,len){AD(CY(.005,.0045,len,8),'s',ST2,-.016,y-.012,-(f-len*.46),-.06,-.1,1);AD(CY(.005,.0045,len,8),'s',ST2,.016,y-.012,-(f-len*.46),.06,-.1,1);A(BX(.04,.014,.022,.003),'m',K2,0,y,f);
    A(BX(.012,.012,.02,.003),'m',RB,-.047,y-.034-len*.05,f-len*.93);A(BX(.012,.012,.02,.003),'m',RB,.047,y-.034-len*.05,f-len*.93)}
  function vgrip(y,f,L,col){A(BX(.024,.012,.03,.003),'m',K2,0,y-.006,f);A(XP([[f+.013,y-.01],[f+.011,y-L],[f-.011,y-L],[f-.013,y-.01]],.024,.007),'m',col)}
  function boltR(x,y,f){var b=part(g,x,y,f);beg(b);A(QB(.005,.016,.05),'s',ST,0,0,0);A(BX(.014,.008,.012,.002),'s',ST2,.008,.004,.018);return b}
  function selector(y,f,w){A(QB(.002,.007,.007),'e',AC,-(w/2+.0005),y,f);A(QB(.002,.004,.016),'m',K2,-(w/2+.001),y,f-.014)}
  function eport(x,y,f,len){A(QB(.002,.016,len||.05),'e',BLK,x,y,f)}
  /* 조준기: 돌려주는 값은 조준선 높이 */
  function holo(y,f){A(BX(.03,.014,.052,.003),'m',K2,0,y+.007,f);A(BX(.005,.034,.03,.002),'m',K1,-.0165,y+.031,f+.006);A(BX(.005,.034,.03,.002),'m',K1,.0165,y+.031,f+.006);A(BX(.038,.005,.034,.002),'m',K1,0,y+.05,f+.006);
    A(BX(.024,.008,.022,.002),'m',K2,0,y+.018,f-.024);A(QB(.004,.004,.004),'e',AC,-.0135,y+.018,f-.03);lens(TG,mWin,[.028,.03],0,y+.031,f+.006);return y+.031}
  function rdot(y,f){A(BX(.022,.014,.032,.003),'m',K2,0,y+.007,f);A(LA([[.0165,0],[.0188,.004],[.0188,.052],[.0165,.056]],18),'m',K1,0,y+.031,f-.028);
    A(CY(.005,.005,.01,8),'m',K2,.0245,y+.035,f,0,1.5708);A(CY(.005,.005,.008,8),'m',K2,0,y+.0545,f,1.5708);lens(TG,mDot,.0146,0,y+.031,f-.014);return y+.031}
  function scope(y,f,len,r,o){o=o||{};var rb=o.bell||r*1.5,ro=r*1.3,cy=y+Math.max(rb,ro)+.012,col=o.col||K1;
    A(LA([[ro*.94,0],[ro,.003],[ro,len*.15],[r,len*.19],[r,len*.74],[rb,len*.83],[rb,len-.003],[rb*.94,len]],20),'m',col,0,cy,f);
    /* 조절 뭉치는 속이 빈 고리, 손잡이는 통 바깥에만 둠: 통 안을 가로지르는 면이 있으면 조준할 때 앞이 막힘 */
    A(LA([[r,0],[r*1.34,.003],[r*1.34,.029],[r,.032]],16),'m',K2,0,cy,f+len*.46-.016);A(CY(r*.78,r*.78,.014,12),'m',K2,0,cy+r*1.34+.007,f+len*.46,1.5708);A(CY(r*.78,r*.78,.014,12),'m',K2,r*1.34+.007,cy,f+len*.46,0,1.5708);
    A(TR(ro+.001,.0028,16),'m',RB,0,cy,f+.006);
    [len*.3,len*.63].forEach(function(t){A(BX(.02,cy-r-y+.001,.014,.002),'m',K2,0,y+(cy-r-y+.001)/2,f+t);A(TR(r+.002,.0036,16),'m',K2,0,cy,f+t)});
    if(!LOW){A(CY(r*.88,r*.88,.0035,12),'m',K1,0,cy+r*1.34+.0158,f+len*.46,1.5708);A(CY(r*.8,r*.8,.0012,12),'e',BLK,0,cy+r*1.34+.0098,f+len*.46,1.5708);A(CY(r*.88,r*.88,.0035,12),'m',K1,r*1.34+.0158,cy,f+len*.46,0,1.5708);
      A(LA([[ro+.0006,0],[ro+.0022,.0015],[ro+.0022,.0125],[ro+.0006,.014]],16),'r',RB,0,cy,f+len*.075);A(LA([[rb+.0004,0],[rb+.0018,.0012],[rb+.0018,.006],[rb+.0004,.0072]],16),'m',K2,0,cy,f+len-.0075);
      [len*.3,len*.63].forEach(function(t){screw(-.0106,y+(cy-r-y)*.45,f+t,.0026);screw(.0106,y+(cy-r-y)*.45,f+t,.0026);A(QB(.0008,.006,.0012),'e',BLK,-(r+.0058),cy,f+t)})}
    lens(TG,mOcu,ro*.84,0,cy,f+.005);lens(TG,mObj,rb*.86,0,cy,f+len-.005,1);return cy}
  function irons(y,fr,ff,h,yf){h=h||.028;yf=yf==null?y:yf;A(BX(.022,.012,.02,.003),'m',K2,0,y+.006,fr);A(BX(.003,h-.008,.006,.001),'m',K2,-.0105,y+(h-.008)/2+.008,fr);A(BX(.003,h-.008,.006,.001),'m',K2,.0105,y+(h-.008)/2+.008,fr);A(TR(.0098,.0015,18),'m',K2,0,y+h+.002,fr);
    var ht=y+h+.002-yf;A(BX(.022,.012,.02,.003),'m',K2,0,yf+.006,ff);A(BX(.003,ht-.006,.004,.0006),'m',K2,0,yf+.006+(ht-.006)/2,ff);A(BX(.002,ht+.004,.012,.0008),'m',K2,-.011,yf+(ht+.004)/2,ff);A(BX(.002,ht+.004,.012,.0008),'m',K2,.011,yf+(ht+.004)/2,ff);
    A(QB(.0022,.003,.002),'e',0x9effa8,0,y+h+.0015,ff-.003);return y+h+.002}

  /* ── 손과 팔 ─────────────────────────────────────────
     전술 장갑과 소매. 손가락은 끝이 둥근 막대(CAP)를 마디마다 이어 붙이고, 손바닥 쪽은 가죽(r), 손등은 천(c), 관절에는 단단한 보호대를 얹는다.
     팔은 손목에서 팔꿈치 쪽으로 굵어지는 소매에 주름 · 소맷단 · 팔뚝 보호대 · 조임 띠를 두른다. 왼팔에는 손목 단말이 있다.
     sx 1 오른손, -1 왼손(좌우 반전) */
  var GLP=0x4b4741,KNU=0x2d2e34,BRC=0x565b50,H90=Math.PI/2;
  /* 끝이 둥근 막대. 축은 총열 방향(ax 'x' 가로, 'y' 세로). ky는 위아래로 눌린 정도 */
  function CAP(r,len,sg,ky,ax){var a=[],i,n=2,h=Math.max(0,len/2-r),t,ge;for(i=0;i<=n;i++){t=i/n*H90;a.push(new T.Vector2(Math.max(.0001,Math.sin(t)*r),-h-Math.cos(t)*r))}for(i=n;i>=0;i--){t=i/n*H90;a.push(new T.Vector2(Math.max(.0001,Math.sin(t)*r),h+Math.cos(t)*r))}
    ge=new T.LatheGeometry(a,sg||7);ge.rotateX(-H90);if(ky)ge.scale(1,ky,1);if(ax==='x')ge.rotateY(H90);else if(ax==='y')ge.rotateX(H90);return ge}
  /* 위쪽만 덮는 껍데기: [반지름, 앞쪽 거리], 위를 가운데로 좌우 ph 라디안 */
  function LAP(pts,sg,ph){var a=[],i,ge;for(i=0;i<pts.length;i++)a.push(new T.Vector2(pts[i][0],pts[i][1]));ge=new T.LatheGeometry(a,sg||10,-ph,ph*2);ge.rotateX(-H90);return ge}
  /* 팔 좌표계: 원점 (x,y,z), 앞(f)이 (dx,dy,dz) 쪽, 위(y)는 되도록 월드의 위쪽 */
  function frame(x,y,z,dx,dy,dz){var za=new T.Vector3(-dx,-dy,-dz).normalize(),xa=new T.Vector3(0,1,0).cross(za).normalize(),ya=new T.Vector3().crossVectors(za,xa);BASE=new T.Matrix4().makeBasis(xa,ya,za).setPosition(x,y,z)}
  function RG(r,t){return new T.TorusGeometry(r,t,4,12)} /* 주름 · 고무단용 가벼운 고리 */
  function arm(x,y,z,dx,dy,dz,len,left){if(LOW)return;var k,f,r,L=len+.06;frame(x,y,z,dx,dy,dz);
    function sr(t){return t<.07?.031+.0055*t/.07:.0365+.0095*Math.min(1,(t-.07)/(L-.07))} /* 소매 반지름 */
    /* 장갑 목: 살짝 벌어진 토시, 조임 띠와 당김 고리 */
    A(LA([[.0266,0],[.0288,.004],[.0302,.028],[.033,.05],[.0324,.0555],[.0292,.056]],12),'c',GLV,0,0,0);
    A(LA([[.031,0],[.0325,.002],[.0325,.0125],[.031,.0145]],14),'r',KNU,0,0,.019);A(BX(.017,.005,.019,.0015),'r',KNU,.006,.0325,.026);A(BX(.006,.0035,.011,.001),'c',GLV,.018,.0336,.026);
    /* 소매: 손목은 가늘고 팔꿈치로 갈수록 굵음. 손목 근처에 접힌 주름, 고무단 */
    A(LA([[.0285,.044],[.031,.05],[sr(.03),.08],[sr(.07),.12],[sr(.16),.21],[sr(.26),.31],[sr(L),L+.05]],12),'c',SLV,0,0,0);
    A(LA([[.0308,.056],[.0331,.0575],[.0318,.0602],[.0333,.0628],[.032,.0655],[.0335,.068],[.0322,.0705]],12),'c',SLV2,0,0,0);
    A(RG(sr(.036)+.0004,.0026),'c',SLV,0,.0006,.086,.1);A(RG(sr(.052)+.0006,.0031),'c',SLV,0,-.0006,.102,-.13,.06);
    A(RG(sr(.2)+.0003,.0026),'c',SLV,0,0,.255,-.1,.05);A(RG(sr(.27)+.0003,.003),'c',SLV,0,0,.325,.12);
    /* 팔뚝 보호대: 위쪽을 덮는 단단한 판, 가운데 돋은 등줄, 띠 둘과 버클 */
    r=sr(.11);A(LAP([[r+.001,.15],[r+.0056,.154],[sr(.18)+.006,.224],[sr(.19)+.001,.229]],12,.9),'r',BRC,0,0,0);
    A(LAP([[r+.0056,.158],[r+.0082,.162],[sr(.17)+.0086,.214],[sr(.18)+.006,.219]],6,.3),'r',KNU,0,0,0);
    for(k=0;k<2;k++){f=.158+k*.06;r=sr(f-.05);A(LA([[r+.0004,0],[r+.0026,.0012],[r+.0026,.0128],[r+.0004,.014]],14),'r',GLV2,0,0,f);A(BX(.006,.014,.016,.002),'s',ST2,-(r+.004),-.004,f+.007)}
    if(left){r=sr(.034);A(BX(.03,.0085,.034,.0028),'r',BLK,0,r+.0042,.092);A(QB(.021,.0008,.024),'e',0x1d5a52,0,r+.0088,.092);A(QB(.013,.0009,.0026),'e',TEAL,-.002,r+.009,.099);A(QB(.006,.0009,.0026),'e',0xeaf7f4,.0055,r+.009,.0865);
      A(LA([[r+.0002,0],[r+.002,.001],[r+.002,.017],[r+.0002,.018]],14),'r',BLK,0,0,.083);A(QB(.011,.0012,.004),'e',TEAL,0,sr(.15)+.0098,.164)}
    base()}
  /* 손잡이를 쥔 손. (y0,f0) 손잡이 위쪽 가운데, t 기울기, gw 손잡이 반폭 */
  function hgrip(sx,y0,f0,t,gw,ex,ey,ez){
    var k,yy;if(LOW)return;if(sx<0)LA0=[0,y0-.05,-f0];base(0,y0,f0,-t);
    for(k=0;k<3;k++){yy=-.03-k*.0215;A(CAP(.0104,gw*2+.04,7,.95,'x'),'c',GLV,sx*.004,yy,.0312);A(CAP(.0093,.046,7),'c',GLV,-sx*(gw+.0078),yy,.006);A(CAP(.0104,.052,7),'c',GLV,sx*(gw+.0092),yy,.004);
      A(BX(.007,.0155,.0175,.003),'r',KNU,sx*(gw+.0196),yy,.0275)}
    if(sx>0){A(CAP(.0093,.066,7),'c',GLV,gw+.007,.007,.046);A(CAP(.0089,.03,7),'c',GLV,gw-.003,.005,.083,0,.5)}
    else A(CAP(.0104,gw*2+.04,7,.95,'x'),'c',GLV,-.004,-.0085,.0312);
    A(CAP(.0106,.054,7),'c',GLV,-sx*(gw+.0078),.006,.012,.12);A(CAP(.0096,.034,7),'c',GLV,-sx*(gw+.0068),.001,.048,.3);
    A(BX(gw*2+.032,.03,.026,.011),'c',GLV,sx*.004,-.006,-.031);A(BX(gw*2+.03,.062,.022,.01),'c',GLV,sx*.004,-.052,-.033);A(BX(gw*2+.034,.013,.0235,.004),'r',KNU,sx*.004,-.079,-.0332);
    A(XP([[.02,-.004],[.026,-.05,.016,-.092],[-.03,-.1],[-.04,-.05,-.028,-.004]],.03,.013),'c',GLV,sx*(gw+.008),0,0);
    A(XP([[.009,-.024],[.012,-.05,.01,-.076],[-.019,-.082],[-.025,-.052,-.024,-.028]],.0095,.004),'r',KNU,sx*(gw+.0232),0,0);A(QB(.0012,.036,.003),'m',K2,sx*(gw+.0284),-.052,-.006,.06);
    V.set(sx*(gw+.004),-.1,.03).applyMatrix4(BASE);var wx=V.x,wy=V.y,wz=V.z;base();arm(wx,wy,wz,ex,ey,ez,.36,sx<0)}
  /* 총열 덮개를 아래에서 받친 왼손. (hy,hf) 덮개 가운데, hw 반폭, hb 아래 · ht 위 (hy 기준) */
  function hcradle(hy,hf,hw,hb,ht,ex,ey,ez){
    var k,h=ht-hb,f;if(LOW)return;LA0=[0,hy+hb-.012,-hf];A(BX(hw*2+.03,.028,.096,.012),'r',GLP,0,hy+hb-.012,hf);
    for(k=0;k<4;k++){f=hf+.034-k*.0225;A(CAP(.0099,h*.72+.014,7,0,'y'),'c',GLV,hw+.0086,hy+hb+h*.33,f);A(CAP(.009,.029,7,0,'x'),'c',GLV,hw-.0025,hy+ht+.0056,f,0,0,.25);A(BX(.0065,.0165,.015,.003),'r',KNU,hw+.0186,hy+hb+h*.42,f)}
    A(CAP(.0108,.06,7),'c',GLV,-hw-.0086,hy+hb+h*.6,hf+.02,.1);A(CAP(.0097,.036,7),'c',GLV,-hw-.0066,hy+hb+h*.72,hf+.059,.25);A(BX(.026,.038,.052,.012),'c',GLV,-hw-.004,hy+hb+.006,hf-.022);
    arm(-.012,hy+hb-.022,-hf+.046,ex==null?-.5:ex,ey==null?-.46:ey,ez==null?.73:ez,.42,1)}
  /* 권총을 감싼 왼손: 오른손 손가락 위를 덮음 */
  function hsupport(y0,f0,t,gw){
    var k;if(LOW)return;LA0=[0,y0-.03,-f0];base(0,y0,f0,-t);for(k=0;k<4;k++)A(CAP(.0101,gw*2+.056,7,.95,'x'),'c',GLV,-.006,-.022-k*.021,.0465);
    A(XP([[.044,-.012],[.05,-.05,.04,-.096],[-.022,-.1],[-.03,-.05,-.02,-.01]],.024,.011),'c',GLV,-gw-.019,0,0);A(XP([[.031,-.03],[.034,-.052,.032,-.076],[-.007,-.082],[-.013,-.054,-.012,-.032]],.0085,.0035),'r',KNU,-gw-.0322,0,0);
    A(QB(.0012,.038,.003),'m',K2,-gw-.0369,-.055,.011,.05);
    for(k=0;k<4;k++)A(BX(.007,.0155,.0175,.003),'r',KNU,-gw-.029,-.022-k*.021,.0525);A(CAP(.0099,.066,7),'c',GLV,-gw-.012,-.004,.05,.06);
    V.set(-gw-.016,-.1,-.004).applyMatrix4(BASE);var wx=V.x,wy=V.y,wz=V.z;base();arm(wx,wy,wz,-.5,-.4,.76,.42,1)}
  var RE=[.26,-.56,.79]; /* 오른팔이 향하는 쪽: 오른쪽 아래 뒤 */
  function rhand(y0,f0,t,gw){beg(hgrp(g));hgrip(1,y0,f0,t,gw==null?.016:gw,RE[0],RE[1],RE[2])}

  /* ── 화기 ───────────────────────────────────────────── */
  function arBody(col,w){ /* 소총형 총몸: 윗몸 · 아랫몸 · 방아쇠울 · 손잡이 · 조정간 */
    w=w||.044;A(XP([[-.13,-.012],[.11,-.012],[.11,.03],[.1,.036],[-.11,.036],[-.13,.024]],w,.005),'m',col);
    A(XP([[-.13,-.012],[.11,-.012],[.11,-.058],[.052,-.062],[.046,-.04],[-.1,-.04],[-.13,-.03]],w-.004,.004),'m',col);
    tguard(-.038,.046,-.04);pgrip(-.04,-.075,.105,K1);selector(-.022,-.055,w-.004);eport(w/2+.0002,.012,.02,.056);
    A(BX(.012,.02,.03,.002),'m',K2,w/2+.002,.006,-.02);if(LOW)return;var hx=w/2;
    seam(-hx-.0003,-.0122,-.127,.108);seam(hx+.0003,-.0122,-.127,.108);pin(-.024,.064,w-.004,.0042);pin(-.024,-.1,w-.004,.0042);pin(-.03,-.012,w-.004,.0026,K2);
    A(BX(.005,.02,.012,.002),'m',K2,-hx-.002,-.001,.024);A(QB(.0008,.011,.0075),'e',BLK,-hx-.0048,-.001,.024);              /* 노리쇠 멈치 */
    A(XP([[-.129,.028],[-.094,.028],[-.094,.0405],[-.124,.0405],[-.129,.037]],.018,.002),'m',K2);A(BX(.034,.007,.011,.002),'m',K2,0,.038,-.127);A(BX(.006,.006,.014,.0015),'s',ST2,-.019,.038,-.121); /* 장전 손잡이와 걸쇠 */
    A(XP([[.048,-.052],[.113,-.052],[.113,-.064],[.05,-.067]],w+.002,.003),'m',K2);                                              /* 탄창 삽입구 테 */
    mark(-hx-.0004,-.0145,-.046,0xe8e8e8,.0036,.0028);mark(-hx-.0004,-.0275,-.049,0xd8503c,.0036,.0028);                        /* 조정간: 안전 · 발사 */
    mark(-hx-.0004,.022,.035,0x9da0ab,.034,.0032);mark(-hx-.0004,.0165,.028,0x9da0ab,.02,.002);mark(-hx-.0004,.004,-.1,0x9da0ab,.012,.002);   /* 각인 */
    A(XP([[-.02,.018],[.012,.018],[.02,.006],[-.02,.006]],.004,.001),'m',K2,hx+.001,0,0)}                                        /* 탄피 튕김 턱 */
  function magCurve(col,L,w){A(XP([[-.03,0],[.03,0],[.038,-L*.45,.054,-L],[-.006,-L-.008],[-.02,-L*.5,-.03,0]],w||.025,.003),'s',col||ST2);A(QB((w||.025)+.002,.003,.05),'m',K2,0,-L*.38,.012,-.16);A(QB((w||.025)+.002,.003,.05),'m',K2,0,-L*.7,.026,-.26)}
  function magBox(col,L,d,w){A(XP([[-d/2,0],[d/2,0],[d/2+L*.12,-L],[-d/2+L*.12,-L]],w||.026,.003),'m',col||K2);A(BX((w||.026)+.004,.008,d+.006,.002),'m',K1,0,-L,L*.12);if(LOW)return;for(var k=1;k<4;k++){A(QB((w||.026)+.0012,.0014,d*.72),'e',BLK,0,-L*k/4.4,L*.12*k/4.4)}}
  /* lm: 재장전 때 왼손이 탄창 쪽으로 옮겨 갈 거리 */
  function reg(o){end();if(LOW){LOWG=g;return}o.g=g;if(MSK.length){o.msk=MSK;MSK=[]}o.hip=[o.hip[0]-.03,o.hip[1]+.03,o.hip[2]+.04];if(LA0)o.la=LA0.slice();if(o.mag&&o.lh&&LA0)o.lm=[o.mag.position.x-LA0[0],o.mag.position.y-.1-LA0[1],o.mag.position.z-LA0[2]];LA0=null;guns.push(o)}
  function ng(){g=beg(new T.Group());if(!LOW&&DT[BN])DT[BN]();return g} /* 몸통을 시작하면서 그 화기의 세부를 먼저 얹음 */
  function LH(){lh=hgrp(g);beg(lh);return lh}

  /* ── 화기별 세부 ─────────────────────────────────────
     몸통마다 다른 이음매 · 나사 · 표기 · 덧판. ng()가 그 화기의 몸통을 시작할 때 부르고, 낮은 단계 모델에서는 건너뛴다.
     1인칭에서는 윗면과 왼쪽 면(-x)이 보이므로 그쪽에 둔다. */
  var BN=0,DT=[];
  function plate(hx,y,f,l,h,col){A(BX(.0022,h,l,.0008),'m',col||K2,-hx-.0008,y,f)}                       /* 왼쪽 면의 덧판 */
  function sling(x,y,f){A(TR(.0068,.0016,10),'s',ST2,x,y-.008,f,0,1.5708);A(BX(.008,.008,.012,.002),'m',K2,x,y,f)} /* 멜빵 고리 */
  DT[0]=function(){rail(.0352,.125,.385,.019,K2);sling(0,-.03,.37);sling(0,-.09,-.36)};
  DT[1]=function(){var k;seam(-.0213,-.002,-.118,.098);screw(-.0213,.014,-.09);screw(-.0213,-.018,.075);mark(-.0214,.021,.0,0x9da0ab,.04,.003);mark(-.0214,.0155,-.01,0x9da0ab,.018,.002);A(BX(.006,.006,.01,.002),'s',ST,-.0222,.004,-.06);
    A(LAP([[.0126,.135],[.0146,.138],[.0146,.47],[.0126,.473]],8,1.2),'m',K2,0,.018,0);for(k=0;k<8;k++){A(QB(.0065,.0008,.02),'e',BLK,0,.0328,.165+k*.04);A(QB(.0008,.0055,.02),'e',BLK,-.0112,.0274,.165+k*.04,0,0,-.87)}
    for(k=0;k<7;k++)A(QB(.0388,.02,.0011),'e',0x3a2a1c,0,-.03,-.15-k*.006,.5);sling(0,-.07,-.36);sling(0,-.03,.6)};
  DT[2]=function(){var k;A(BX(.04,.011,.13,.004),'r',RB,0,.0298,-.335);for(k=0;k<7;k++)A(QB(.0448,.026,.0011),'e',0x3a2a1c,0,-.064,-.166+k*.0058,.35);for(k=0;k<5;k++)A(QB(.0448,.01,.0011),'e',0x3a2a1c,0,-.022,.12+k*.035);
    sling(0,-.044,.3);sling(0,-.096,-.39);A(BX(.047,.014,.018,.004),'s',ST2,0,.0,.35);screw(-.0238,.0,.35,.0026)};
  DT[3]=function(){var k;A(LA([[.0438,0],[.0438,.014]],22),'m',0xc9b458,0,0,.44);A(LA([[.0438,0],[.0438,.005]],22),'m',0x1c1e22,0,0,.461);A(TR(.0445,.003,22),'m',K2,0,0,.585);
    A(QB(.0007,.008,.07),'e',0xd9d6c4,-.0308,.0308,.3,0,0,-.785);A(QB(.0007,.004,.04),'e',0xd9d6c4,-.0352,.0256,.285,0,0,-.63);A(QB(.0007,.011,.011),'e',0xd8503c,-.0308,.0308,.52,0,0,-.785);
    for(k=0;k<3;k++)A(TR(.057-k*.0045,.002,22),'m',K2,0,0,-.452+k*.024);A(BX(.014,.008,.03,.002),'s',ST2,0,.047,.3);A(BX(.014,.008,.03,.002),'s',ST2,0,.047,-.26)};
  DT[4]=function(){var k;seam(-.0233,.002,-.136,.118);screw(-.0233,.022,-.11);screw(-.0233,.022,.095);screw(-.0233,-.018,.095);mark(-.0234,.012,.0,0xd9a23c,.034,.007);for(k=0;k<3;k++)mark(-.0236,.012,-.01+k*.01,0x1c1e22,.004,.007);
    A(BX(.03,.007,.08,.003),'m',K2,0,.0425,-.01);for(k=0;k<4;k++)A(TR(.0142,.0018,12),'s',ST2,0,.012,.18+k*.11);A(CY(.0032,.0032,.3,6),'s',CU,-.018,-.02,.26);A(BX(.01,.012,.014,.002),'s',ST2,-.018,-.02,.11);sling(0,-.08,-.3)};
  DT[5]=function(){var k;seam(-.0253,.03,-.132,.152);seam(-.0253,-.012,-.1,.17);seamV(-.0253,.1,-.022,.04);screw(-.0253,.04,-.11);screw(-.0253,.04,.17);screw(-.0253,-.02,.17);screw(-.0253,-.02,-.11);
    mark(-.0254,.04,.06,0x1c1e22,.03,.0035);mark(-.0254,.04,.082,0xe0b23c,.006,.0035);for(k=0;k<5;k++)mark(-.0254,-.002,-.105+k*.007,0x1c1e22,.003,.012);plate(.0203,-.029,.31,.2,.016,G1);screw(-.0214,-.029,.23,.0024);screw(-.0214,-.029,.39,.0024)};
  DT[6]=function(){var k;seam(-.0203,-.018,-.155,.195);pin(-.03,.062,.036,.0036);pin(-.03,-.1,.036,.0036);rail(.032,-.06,.12,.019,K2);mark(-.0204,.018,.06,0x9da0ab,.03,.003);mark(-.0204,.013,.052,0x9da0ab,.014,.002);
    mark(-.0184,-.0255,-.022,0xe8e8e8,.0034,.0028);mark(-.0184,-.0345,-.025,0xd8503c,.0034,.0028);A(QB(.0008,.005,.075),'e',BLK,-.0204,.01,.125);A(BX(.006,.008,.012,.002),'m',K2,-.0225,.01,.15);
    A(XP([[.044,-.054],[.103,-.054],[.103,-.064],[.046,-.064]],.039,.003),'m',K2);sling(-.02,.004,-.14)};
  DT[7]=function(){var k;seam(-.0263,.002,-.195,.175);screw(-.0263,.032,-.17);screw(-.0263,.032,.155);screw(-.0263,-.02,.155);screw(-.0263,-.02,-.17);pin(-.014,-.1,.052,.004);mark(-.0264,.024,-.02,0x1c1e22,.05,.004);mark(-.0264,.016,-.034,0x1c1e22,.022,.002);
    for(k=0;k<4;k++)A(QB(.0508,.009,.022),'e',BLK,0,-.009,.225+k*.048);A(BX(.03,.006,.03,.002),'m',K2,0,.0465,.14);A(BX(.012,.01,.02,.002),'s',ST2,0,.05,.16);sling(-.026,.01,-.36);sling(-.026,.0,.4)};
  DT[8]=function(){var k;A(BX(.036,.01,.12,.004),'r',RB,0,.0238,-.315);for(k=0;k<7;k++)A(QB(.0408,.026,.0011),'e',0x3a2a1c,0,-.063,-.162+k*.0058,.35);for(k=0;k<4;k++)A(QB(.0408,.01,.0011),'e',0x3a2a1c,0,-.02,.1+k*.04);
    screw(-.0262,.006,.4,.0034);screw(.0262,.006,.4,.0034);A(BX(.012,.006,.03,.002),'s',ST2,0,.022,.36);sling(0,-.044,.28)};
  DT[10]=function(){var k;screw(-.0133,-.012,-.028,.0026);screw(-.0133,.044,.03,.0022);mark(-.0134,.012,-.02,0x8d909a,.014,.002);A(BX(.005,.011,.012,.002),'s',ST2,-.0148,.02,-.036);A(BX(.0075,.0035,.15,.001),'s',ST2,0,.0472,.125);
    for(k=0;k<8;k++)A(QB(.0055,.0006,.0015),'e',BLK,0,.0492,.07+k*.016);for(k=0;k<6;k++)A(QB(.0308,.014,.001),'e',0x3a2a1c,0,-.075,-.052-k*.006,.3);A(CY(.0035,.0035,.031,8),'s',BR,0,-.112,-.058,0,1.5708)};
  DT[11]=function(){var k;seam(-.0253,.03,-.135,-.004);seamV(-.0253,-.07,-.022,.042);screw(-.0253,.04,-.125);screw(-.0253,.04,-.012);screw(-.0253,-.02,-.012);mark(-.0254,.014,-.06,0xe0b23c,.03,.006);mark(-.0254,.004,-.066,0x1c1e22,.018,.002);
    for(k=0;k<3;k++)A(TR(.0308,.002,18),'s',ST,0,.024,.2+k*.09);A(BX(.012,.01,.04,.002),'m',K2,0,-.03,.16);sling(-.025,.03,-.13)};
  DT[12]=function(){var k;seam(-.0253,.03,-.132,.132);seam(-.0253,-.012,-.12,.15);seamV(-.0253,.08,-.022,.038);screw(-.0253,.038,-.11);screw(-.0253,.038,.13);screw(-.0253,-.02,.14);screw(-.0253,-.02,-.11);
    mark(-.0254,.038,.03,0x1c1e22,.03,.0035);mark(-.0254,.038,.052,0xe0b23c,.006,.0035);for(k=0;k<5;k++)mark(-.0254,-.002,-.105+k*.007,0x1c1e22,.003,.012);for(k=0;k<3;k++)A(TR(.0275,.0012,16),'e',0x2a2b30,0,.016,.178+k*.14);
    plate(.0223,-.027,.3,.18,.014,G1);screw(-.0234,-.027,.23,.0024);screw(-.0234,-.027,.37,.0024)};
  DT[13]=function(){sling(-.024,.004,.13);sling(0,-.04,-.33)};
  DT[14]=function(){var k;seam(-.0233,.012,-.285,.29);seamV(-.0233,-.085,-.024,.05);seamV(-.0233,.19,-.014,.038);screw(-.0233,.03,-.28);screw(-.0233,-.02,-.22);screw(-.0233,.03,.28);screw(-.0233,-.006,.28);screw(-.0233,.03,-.02);
    mark(-.0234,.026,.1,0xe8e4cf,.04,.0035);mark(-.0234,.02,.09,0xe8e4cf,.02,.002);for(k=0;k<6;k++)mark(-.0234,-.008,-.26+k*.008,0x1c1e22,.003,.016);A(BX(.006,.012,.02,.002),'m',K2,-.0245,.0,.06);sling(-.023,.03,-.27);sling(-.023,.01,.26)};
  DT[15]=function(){sling(-.025,.004,.13);A(BX(.034,.024,.028,.005),'m',K2,0,.008,.47)};
  DT[16]=function(){var k;seam(-.0233,-.02,-.095,.158);pin(-.03,.064,.04,.0036);pin(-.03,-.066,.04,.0036);mark(-.0234,.022,.05,0x1c1e22,.034,.0035);mark(-.0234,.016,.04,0x1c1e22,.016,.002);mark(-.0204,-.027,-.018,0xe8e8e8,.0034,.0028);mark(-.0204,-.036,-.021,0xd8503c,.0034,.0028);
    for(k=0;k<4;k++)mark(-.0234,.008,.125+k*.008,0x1c1e22,.003,.018);A(XP([[.048,-.056],[.103,-.056],[.103,-.066],[.05,-.066]],.043,.003),'m',K2);screw(-.0233,.03,-.08);sling(-.023,.02,-.09)};
  DT[17]=function(){sling(0,-.03,.36);A(BX(.036,.03,.02,.005),'m',K2,0,.004,.365);for(var k=0;k<5;k++)A(QB(.007,.0008,.022),'e',BLK,0,.0362,.165+k*.05)};
  DT[20]=function(){var k;seam(-.0283,.0,-.155,.195);screw(-.0283,.036,-.14);screw(-.0283,.036,.18);screw(-.0283,-.02,.18);screw(-.0283,-.02,-.14);pin(-.014,-.06,.056,.0042);mark(-.0284,.026,.03,0x9da0ab,.06,.004);mark(-.0284,.018,.014,0x9da0ab,.028,.002);
    mark(-.0284,.006,-.04,0xe8e8e8,.0034,.0028);mark(-.0284,-.004,-.044,0xd8503c,.0034,.0028);for(k=0;k<5;k++)A(QB(.0508,.008,.024),'e',BLK,0,-.006,.24+k*.052);A(BX(.03,.02,.03,.004),'m',K2,0,.024,.21);sling(-.028,.01,.47)};
  DT[25]=function(){var k;pin(.15,.0,.03,.0045);pin(.118,.0,.03,.003);A(TR(.007,.002,10),'s',ST2,0,-.214,0,0,1.5708);for(k=0;k<3;k++)A(QB(.0245,.0012,.0285),'e',0x3a2a1c,0,-.03+k*.05,0);
    A(XP([[.022,.19],[.022,.112],[.06,.1],[.056,.196]],.0145,.002),'s',ST2)};

  /* 0 소총: 고정 개머리판, 긴 총열 덮개, 곡선 탄창, 기계식 가늠자 */
  BLD[0]=function(){
  ng();arBody(K1);rail(.036,-.1,.1);hguard(.11,.4,.004,.026,.031,K1);barrel(.004,.4,.64,.0095);q=fhider(.004,.64,.0095);
  A(XP([[.42,.014],[.456,.014],[.448,.05],[.428,.05]],.014,.002),'m',K2);sy=irons(.036,-.09,.438,.03,.046);stockFixed(-.13,.004,K1);
  mag=beg(part(g,0,-.058,.078));magCurve(ST2,.16);bolt=boltR(.0235,.012,-.03);LH();hcradle(.004,.27,.026,-.031,.031);rhand(-.04,-.075,.4);
  reg({mag:mag,my:-.058,lh:lh,bolt:bolt,bz:.03,fz:-q,fy:.004,hip:[.2,-.185,-.5],ads:[0,-sy,-.35]});};

  /* 1 산탄총: 펌프, 관형 탄창, 목재 */
  BLD[1]=function(){
  ng();A(XP([[-.12,-.03],[.1,-.03],[.1,.03],[.07,.037],[-.1,.037],[-.125,.02]],.042,.006),'s',ST2);eport(.0212,.012,.0,.06);barrel(.018,.1,.68,.0115);A(LA([[.0125,0],[.0125,.47],[.011,.48],[.004,.48]],16),'s',ST2,0,-.012,.1);
  A(BX(.034,.05,.016,.003),'s',ST2,0,.003,.55);A(QB(.004,.006,.004),'s',BR,0,.0325,.665);A(QB(.006,.004,.012),'s',ST2,0,.039,-.08);tguard(-.1,-.03,-.03,ST2,'s');
  A(XP([[-.12,.024],[-.12,-.03],[-.155,-.05,-.19,-.048],[-.27,-.07,-.41,-.098],[-.425,-.098],[-.425,.01],[-.3,.02,-.19,.012]],.038,.009),'w',WD);A(BX(.04,.11,.012,.004),'m',RB,0,-.044,-.43);
  pump=beg(part(g,0,0,.32));A(XP([[-.09,-.04],[.09,-.04],[.09,.004],[-.09,.004]],.048,.014),'w',WD);for(q=0;q<6;q++)A(QB(.05,.03,.003),'e',0x3a2a1c,0,-.018,-.06+q*.024);A(QB(.004,.006,.2),'s',ST2,.018,-.012,-.18);
  beg(hgrp(pump));hcradle(-.018,0,.024,-.022,.026);
  shl=beg(part(g,0,-.2,-.06));A(CY(.0095,.0095,.05,12),'m',0xb5483e);A(CY(.0098,.0098,.012,12),'s',BR,0,0,-.03);shl.visible=false;shl.userData.hand=1;
  rhand(-.03,-.15,.75);
  reg({pump:pump,shell:shl,fz:-.685,fy:.018,hip:[.2,-.18,-.48],ads:[0,-.041,-.36]});};

  /* 2 저격총: 볼트, 일체형 목재 개머리판, 긴 조준경 */
  BLD[2]=function(){
  ng();A(XP([[.36,.002],[.12,.008],[-.12,.008],[-.15,-.008],[-.22,-.004],[-.26,.026],[-.42,.024],[-.42,-.092],[-.38,-.092],[-.26,-.058],[-.185,-.05],[-.165,-.085],[-.135,-.085],[-.115,-.04],[0,-.042],[.3,-.036],[.36,-.024]],.044,.009),'w',WD);
  A(BX(.046,.12,.012,.004),'m',RB,0,-.034,-.426);A(LA([[.0175,0],[.0175,.24],[.014,.25]],16),'s',ST2,0,.026,-.14);A(LA([[.013,0],[.0105,.2],[.0092,.68],[.0105,.684],[.0105,.7],[.005,.7]],16),'s',ST2,0,.026,.1);
  A(QB(.022,.004,.2),'s',ST2,0,.045,-.03);sy=scope(.046,-.17,.3,.0135,{bell:.022});tguard(-.105,-.03,-.042,ST2,'s');eport(.018,.03,-.02,.07);
  bolt=beg(part(g,0,.026,-.1));A(CY(.0085,.0085,.05,10),'s',ST,0,0,-.02);A(QB(.04,.006,.007),'s',ST,.03,-.006,0,0,0,-.35);A(LA([[0,0],[.008,.004],[.0095,.011],[.006,.019],[0,.021]],10),'s',ST2,.052,-.02,0,-1.5708);
  mag=beg(part(g,0,-.046,.03));A(BX(.03,.03,.075,.004),'s',ST2,0,0,0);LH();hcradle(-.016,.2,.024,-.02,.022);rhand(-.03,-.14,.8);
  reg({mag:mag,my:-.046,lh:lh,sbolt:bolt,fz:-.8,fy:.026,hip:[.2,-.19,-.48],ads:[0,-sy,-.3]});};

  /* 3 로켓런처: 발사관, 노출된 탄두, 어깨 받침 */
  BLD[3]=function(){
  ng();A(LA([[.058,-.46],[.043,-.38],[.043,.6],[.047,.61],[.047,.64]],22),'m',OL,0,0,0);A(LA([[.05,-.455],[.039,-.38],[.039,.638]],18),'e',BLK,0,0,0);A(LA([[.0455,0],[.0455,.24]],22),'m',FD,0,0,-.04);
  A(TR(.0445,.004,22),'m',K2,0,0,.36);A(TR(.0445,.004,22),'m',K2,0,0,-.2);A(BX(.036,.03,.12,.006),'m',K2,0,-.052,.03);pgrip(-.064,.02,.09,K1);tguard(.03,.09,-.066);vgrip(-.043,.27,.085,K1);
  A(BX(.05,.03,.1,.008),'m',RB,0,-.055,-.26);A(BX(.012,.05,.02,.002),'m',K2,-.05,.03,.12);A(BX(.006,.04,.036,.002),'m',K2,-.062,.07,.12);lens(g,mWin,[.03,.032],-.062,.074,.118);
  A(BX(.012,.03,.012,.002),'m',K2,-.05,.02,.5);A(QB(.003,.016,.003),'m',K2,-.05,.044,.5);
  war=beg(part(g,0,0,.62));A(LA([[.03,-.06],[.036,-.02],[.036,.03],[.022,.09],[.008,.13],[.004,.15],[0,.152]],18),'m',0x6f7659);A(LA([[.0365,0],[.0365,.012]],18),'m',0xc9b458,0,0,.008);A(LA([[.009,0],[.009,.02]],10),'s',ST,0,0,.128);
  LH();hgrip(-1,-.049,.27,.1,.012,-.5,-.5,.7);rhand(-.064,.02,.4,.016);
  reg({war:war,wz:-.62,lh:lh,fz:-.78,fy:0,hip:[.3,-.215,-.64],ads:[.062,-.074,-.34]});};

  /* 4 화염방사기: 연료통, 분사 노즐, 점화 불씨 */
  BLD[4]=function(){
  ng();A(XP([[-.14,-.03],[.12,-.03],[.12,.03],[.09,.04],[-.12,.04],[-.14,.02]],.046,.006),'s',ST2);A(LA([[.013,0],[.013,.56]],14),'s',ST2,0,.012,.12);A(LA([[.0065,0],[.0065,.6]],10),'s',CU,0,-.016,.1);
  A(LA([[.013,0],[.021,.02],[.024,.11],[.02,.12],[.014,.12]],16),'s',0x7a6658,0,.012,.68);for(q=0;q<4;q++)A(QB(.05,.006,.012),'e',BLK,0,.012,.715+q*.02,0,0,q*.8);A(QB(.007,.007,.007),'e',0xffa24a,0,-.016,.705);
  A(TR(.015,.003,14),'s',ST,0,.012,.3);A(TR(.015,.003,14),'s',ST,0,.012,.5);pgrip(-.03,-.08,.1,K1);tguard(-.04,.04,-.03,ST2,'s');vgrip(-.03,.3,.09,K1);A(BX(.026,.03,.03,.004),'s',ST2,0,-.014,.3);
  A(CY(.019,.019,.008,16),'s',ST,-.02,.058,-.06,1.2);A(CY(.016,.016,.009,16),'e',0xe4e4de,-.02,.0595,-.0585,1.2);A(QB(.002,.012,.002),'e',0xd43c2c,-.02,.063,-.057,1.2,0,.6);
  A(XP([[-.14,.02],[-.14,-.03],[-.2,-.04],[-.32,-.08],[-.34,-.08],[-.34,.022],[-.3,.028]],.038,.007),'m',K1);A(BX(.04,.1,.012,.004),'m',RB,0,-.03,-.346);
  mag=beg(part(g,0,-.082,.1));A(LA([[0,-.11],[.03,-.1],[.04,-.08],[.04,.08],[.03,.1],[0,.11]],18),'m',0xb8563c);A(TR(.0405,.004,18),'s',ST,0,0,.05);A(TR(.0405,.004,18),'s',ST,0,0,-.05);A(CY(.008,.008,.03,10),'s',CU,0,.044,.06,1.5708);
  for(q=0;q<4;q++)A(QB(.002,.014,.03),'e',q%2?0x1a1a1c:0xe6c84a,-.0405,-.004+0*q,-.03+q*.02);
  LH();hgrip(-1,-.036,.3,.1,.012,-.5,-.5,.7);rhand(-.03,-.08,.4);
  reg({mag:mag,my:-.082,lh:lh,fz:-.8,fy:.012,hip:[.21,-.19,-.48],ads:[.05,-.1,-.4]});};

  /* 5 레일건: 평행 레일 2줄, 축전 코일, 작은 발광 셀 */
  BLD[5]=function(){
  ng();A(XP([[-.14,-.03],[.16,-.03],[.19,-.01],[.19,.044],[.14,.05],[-.12,.05],[-.14,.03]],.05,.008),'m',G1);A(XP([[-.1,-.03],[.14,-.03],[.12,-.05],[-.08,-.05]],.044,.006),'m',K2);
  A(BX(.014,.012,.62,.003),'s',ST,0,.044,.49);A(BX(.014,.012,.62,.003),'s',ST,0,-.008,.49);for(q=0;q<5;q++){A(TR(.022,.0065,16),'s',CU,0,.018,.26+q*.095);A(BX(.03,.064,.012,.003),'m',K2,0,.018,.305+q*.095)}
  A(BX(.03,.064,.02,.003),'m',K2,0,.018,.79);A(XP([[.19,-.014],[.44,-.014],[.44,-.04],[.21,-.044]],.04,.008),'m',G1);rail(.05,-.1,.12);sy=holo(.058,.0);
  A(QB(.003,.006,.05),'e',0x86d0ff,-.0255,.012,.04);A(QB(.003,.006,.05),'e',0x86d0ff,.0255,.012,.04);pgrip(-.03,-.08,.1,K1);tguard(-.04,.04,-.03);
  A(XP([[-.14,.03],[-.14,-.03],[-.19,-.04],[-.3,-.085],[-.34,-.085],[-.34,.03],[-.28,.04],[-.2,.012]],.04,.007),'m',G1);A(BX(.042,.115,.012,.004),'m',RB,0,-.028,-.346);
  core=beg(part(g,0,.018,.5));A(CY(.0045,.0045,.5,8),'e',0x9fdcff);
  mag=beg(part(g,0,-.05,.05));A(BX(.036,.05,.09,.006),'m',K2,0,-.025,0);A(QB(.037,.008,.05),'e',0x86d0ff,0,-.022,0);A(BX(.04,.008,.094,.002),'m',G1,0,-.052,0);
  LH();hcradle(-.027,.32,.02,-.016,.014);rhand(-.03,-.08,.4);
  reg({mag:mag,my:-.05,lh:lh,core:core,fz:-.82,fy:.018,hip:[.21,-.2,-.5],ads:[0,-sy,-.26]});};

  /* 6 기관단총: 짧은 총열, 긴 직선 탄창, 접이식 개머리판 */
  BLD[6]=function(){
  ng();A(XP([[-.16,-.018],[.2,-.018],[.2,.026],[.18,.032],[-.14,.032],[-.16,.02]],.04,.006),'m',K1);A(XP([[-.14,-.018],[.1,-.018],[.1,-.06],[.045,-.06],[.04,-.04],[-.12,-.04]],.036,.004),'m',K1);
  A(XP([[.2,-.016],[.3,-.016],[.3,.022],[.2,.022]],.036,.012),'m',K2);for(q=0;q<3;q++)A(QB(.037,.008,.016),'e',BLK,0,.003,.222+q*.028);barrel(.003,.3,.37,.0085);A(LA([[.011,0],[.011,.03],[.006,.03]],12),'s',ST2,0,.003,.37);
  tguard(-.04,.04,-.04);pgrip(-.04,-.078,.1,K1);selector(-.024,-.05,.036);eport(.0202,.01,.04,.05);sy=irons(.032,-.12,.17,.022);stockSkel(-.16,.006,K2);
  mag=beg(part(g,0,-.06,.072));magBox(K2,.17,.03,.022);bolt=boltR(.0215,.012,.0);LH();hcradle(.003,.24,.02,-.024,.024);rhand(-.04,-.078,.4);
  reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:0,fz:-.4,fy:.003,hip:[.19,-.175,-.46],ads:[0,-sy,-.38]});};

  /* 7 경기관총: 탄띠 상자, 양각대, 운반 손잡이 */
  BLD[7]=function(){
  ng();A(XP([[-.2,-.03],[.18,-.03],[.18,.038],[.16,.044],[-.18,.044],[-.2,.03]],.052,.006),'s',ST2);A(XP([[-.16,.044],[.12,.044],[.11,.058],[-.14,.058]],.046,.004),'m',K1);rail(.058,-.13,.1);
  A(XP([[.18,-.03],[.42,-.026],[.42,.01],[.18,.012]],.05,.012),'m',K1);A(LA([[.014,0],[.013,.5]],16),'s',ST2,0,.022,.18);A(LA([[.0075,0],[.0075,.34]],10),'s',ST2,0,-.006,.3);q=fhider(.022,.68,.012);
  for(sy=0;sy<6;sy++)A(QB(.034,.004,.018),'m',K2,0,.04,.22+sy*.036);AD(CY(.006,.006,.13,8),'s',ST2,.026,.066,-.25,0,.12,1);A(QB(.006,.03,.006),'s',ST2,.026,.05,.2);A(QB(.006,.03,.006),'s',ST2,.026,.062,.305);
  bipod(-.002,.6,.2);tguard(-.07,.01,-.03,ST2,'s');pgrip(-.03,-.105,.1,K1);sy=irons(.058,-.16,.5,.024,.036);
  A(XP([[-.2,.03],[-.2,-.03],[-.27,-.04],[-.4,-.09],[-.43,-.09],[-.43,-.05],[-.41,-.03],[-.43,.03],[-.38,.038]],.042,.007),'m',K1);A(BX(.044,.07,.012,.004),'m',RB,0,0,-.436);
  for(q=0;q<5;q++)A(CY(.0045,.0045,.03,8),'s',BR,-.03-q*.004,.02-q*.012,.04,0,0,0);
  mag=beg(part(g,0,-.03,.06));A(BX(.07,.095,.12,.008),'m',OL,-.012,-.05,0);A(BX(.074,.012,.124,.003),'m',K2,-.012,-.004,0);A(QB(.002,.04,.06),'e',0xd9d2b0,-.0475,-.05,0);
  bolt=boltR(.0275,.014,-.02);LH();hcradle(-.008,.3,.025,-.018,.018);rhand(-.03,-.105,.4);
  reg({mag:mag,my:-.03,lh:lh,bolt:bolt,bz:.02,fz:-q,fy:.022,hip:[.22,-.2,-.5],ads:[0,-sy,-.42]});};

  /* 8 석궁: 활대와 시위, 조준경, 목재 */
  BLD[8]=function(){
  ng();A(XP([[.34,-.004],[.1,.0],[-.1,.004],[-.14,-.012],[-.2,-.006],[-.24,.02],[-.39,.018],[-.39,-.09],[-.36,-.09],[-.25,-.056],[-.18,-.05],[-.16,-.084],[-.13,-.084],[-.11,-.04],[.0,-.04],[.3,-.034],[.34,-.024]],.04,.009),'w',WD);
  A(BX(.042,.11,.012,.004),'m',RB,0,-.036,-.396);A(BX(.022,.014,.5,.003),'m',K2,0,.012,.16);A(QB(.006,.002,.46),'e',BLK,0,.0195,.16);A(BX(.05,.04,.05,.006),'m',K2,0,.006,.4);
  [-1,1].forEach(function(s){AD(BX(.014,.03,.27,.004),'m',K1,s*.14,.008,-.37,s*.95,0,.32);A(CY(.02,.02,.008,14),'s',ST,s*.268,.008,.325,1.5708);
    AD(QB(.0012,.0012,.42),'e',0xdcdcd2,s*.134,.02,-.155,s*.268,0,-.34);AD(QB(.0012,.0012,.3),'e',0xdcdcd2,s*.134,.006,-.33,s*.268,0,.01)});
  A(TR(.03,.004,16),'s',ST2,0,-.01,.44,1.5708,0,0);A(BX(.016,.02,.02,.003),'s',ST2,0,.026,.02);tguard(-.1,-.03,-.04,ST2,'s');sy=scope(.02,-.12,.2,.011,{bell:.016});
  war=beg(part(g,0,.024,.22));A(CY(.0034,.0034,.42,8),'m',K2,0,0,.0);A(LA([[.0034,0],[.008,.004],[0,.036]],8),'s',ST,0,0,.21);for(q=0;q<3;q++)A(QB(.0012,.018,.05),'e',0xff8a4a,Math.sin(q*2.094)*.009,Math.cos(q*2.094)*.009,-.17,0,0,-q*2.094);
  LH();hcradle(-.018,.2,.022,-.018,.018);rhand(-.03,-.135,.8);
  reg({war:war,wz:-.22,lh:lh,fz:-.46,fy:.024,hip:[.2,-.185,-.46],ads:[0,-sy,-.3]});};

  function pistol(col,scol,long){
    ng();A(XP([[-.076,.014],[.106,.014],[.106,-.006],[.046,-.008],[.03,-.014],[.016,-.014],[-.014,-.108],[-.064,-.108],[-.05,-.03],[-.08,-.006]],.028,.007),'m',col);A(QB(.029,.06,.03),'m',K2,0,-.062,-.034,-.26);
    tguard(.012,.064,-.008,col);A(QB(.02,.003,.04),'m',K2,0,.0,.08);
    bolt=beg(part(g,0,.03,.04));A(XP([[-.116,-.016],[.068,-.016],[.068,.012],[.06,.018],[-.106,.018],[-.116,.012]],.03,.004),'s',scol);for(q=0;q<5;q++){A(QB(.0305,.02,.003),'e',BLK,0,.002,-.092+q*.008)}
    A(QB(.002,.012,.036),'e',BLK,.0152,.008,.0);A(QB(.004,.007,.004),'s',K2,0,.0215,.06);A(QB(.0016,.0026,.002),'e',0xeaeaea,0,.0225,.058);A(QB(.005,.007,.006),'s',K2,-.008,.0215,-.1);A(QB(.005,.007,.006),'s',K2,.008,.0215,-.1);
    A(CY(.0062,.0062,.012,10),'s',ST,0,.002,.07);
    if(!LOW){for(q=0;q<4;q++)A(QB(.0305,.018,.0026),'e',BLK,0,.003,.03+q*.0085);A(BX(.0105,.0022,.15,.0007),'s',K2,0,.0186,-.022);for(q=0;q<9;q++)A(QB(.0085,.0006,.0014),'e',BLK,0,.0199,-.08+q*.014);
      A(QB(.0018,.0024,.0006),'e',0xeaeaea,-.008,.0222,-.1033);A(QB(.0018,.0024,.0006),'e',0xeaeaea,.008,.0222,-.1033);A(BX(.019,.022,.003,.001),'s',K2,0,.001,-.1166);A(CY(.0032,.0032,.0012,8),'e',BLK,0,.004,-.1184);
      A(QB(.0115,.0006,.032),'e',BLK,.0055,.0183,.002);A(QB(.0095,.0006,.026),'s',ST,.0055,.0187,.002);A(QB(.0007,.004,.026),'e',0x9da0ab,-.0154,.008,-.03);A(QB(.0007,.002,.012),'e',0x9da0ab,-.0154,.002,-.036)}
    beg(g);if(!LOW){for(q=0;q<3;q++)A(QB(.0284,.0042,.0042),'e',BLK,0,-.0048,.066+q*.012);A(BX(.0032,.0055,.03,.001),'m',K2,-.0152,.009,.002);A(BX(.0046,.004,.008,.001),'m',K2,-.0158,.0085,-.014);A(BX(.003,.007,.009,.001),'m',K2,-.0152,.006,.042);
      A(CY(.0042,.0042,.0036,8),'m',K2,-.0148,-.014,.006,0,1.5708);for(q=0;q<6;q++)A(QB(.0298,.0011,.022),'e',BLK,0,-.062+(q-2.5)*.0085*.966,-.034+(q-2.5)*.0085*.257,-.26);
      A(BX(.03,.007,.04,.003),'m',K2,0,-.0105,-.064,.2);seam(-.0143,-.003,-.07,.1);screw(-.0143,-.022,-.03,.0022)}
    mag=beg(part(g,0,-.06,-.036));mag.rotation.x=-.26;A(BX(.02,long?.19:.1,.036,.003),'s',ST2,0,long?-.045:0,0);A(BX(.026,.008,.042,.002),'m',K2,0,long?-.142:-.052,0);
    LH();hsupport(-.012,-.03,.26,.014);rhand(-.012,-.03,.26,.014)}
  /* 9 권총: 슬라이드, 방아쇠울 */
  BLD[9]=function(){
  pistol(K1,ST2);reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:-.04,fz:-.112,fy:.032,hip:[.15,-.15,-.44],ads:[0,-.0525,-.3]});};

  /* 10 리볼버: 실린더, 공이치기, 목재 손잡이 */
  BLD[10]=function(){
  ng();A(XP([[-.05,.052],[.05,.052],[.05,.04],[.045,.04],[.045,-.006],[.05,-.006],[.05,-.018],[.01,-.022],[-.01,-.03],[-.04,-.024],[-.05,-.006],[-.046,-.004],[-.046,.04]],.026,.004),'s',ST);
  A(LA([[.0115,0],[.0115,.16],[.007,.16]],14),'s',ST,0,.034,.05);A(XP([[.05,.022],[.2,.022],[.2,.01],[.19,.006],[.05,.006]],.014,.003),'s',ST);A(XP([[.17,.045],[.205,.045],[.2,.058],[.19,.058]],.006,.001),'s',ST2);
  A(QB(.006,.006,.012),'s',ST2,0,.055,-.04);A(XP([[-.05,.03],[-.066,.046],[-.076,.044],[-.062,.024]],.008,.002),'s',ST2);tguard(-.02,.04,-.022,ST,'s');
  A(XP([[-.04,-.022],[-.012,-.03],[-.016,-.07,-.03,-.118],[-.082,-.122],[-.092,-.1,-.066,-.05],[-.052,-.008]],.03,.011),'w',WD);A(CY(.004,.004,.003,8),'s',BR,-.0155,-.07,-.046,0,1.5708);
  drum=beg(part(g,0,.017,.0));drum.rotation.x=Math.PI/2;A(new T.CylinderGeometry(.0235,.0235,.048,18),'s',ST,0,0,0);for(q=0;q<6;q++){A(QB(.009,.03,.007),'e',0x3a3b42,Math.cos(q*1.0472)*.0222,.004,Math.sin(q*1.0472)*.0222,0,q*1.0472+1.5708);A(new T.CylinderGeometry(.0052,.0052,.002,8),'s',BR,Math.cos(q*1.0472+.52)*.015,.0245,-Math.sin(q*1.0472+.52)*.015)}
  LH();hsupport(-.03,-.04,.3,.015);rhand(-.03,-.04,.3,.015);
  reg({drum:drum,lh:lh,fz:-.212,fy:.034,hip:[.15,-.15,-.44],ads:[0,-.0585,-.3]});};

  /* 11 유탄발사기: 회전식 실린더, 짧고 굵은 총열 */
  BLD[11]=function(){
  ng();A(XP([[-.14,-.03],[.0,-.03],[.0,.05],[-.12,.05],[-.14,.03]],.05,.007),'m',K1);A(XP([[.0,.036],[.42,.036],[.42,.05],[.0,.05]],.03,.004),'m',K1);rail(.05,-.1,.4);
  A(LA([[.03,0],[.03,.26],[.033,.262],[.033,.3],[.027,.3]],18),'s',ST2,0,.024,.16);A(LA([[.0265,.01],[.0265,.3]],14),'e',BLK,0,.024,.16);A(XP([[.14,-.07],[.19,-.07],[.19,.0],[.14,.0]],.04,.006),'m',K1);A(CY(.006,.006,.2,8),'s',ST,0,-.062,.09);
  pgrip(-.03,-.075,.1,K1);tguard(-.04,.02,-.03);vgrip(-.07,.3,.08,K1);A(BX(.03,.05,.03,.005),'m',K1,0,-.045,.3);stockTele(-.14,.012,K1);sy=rdot(.058,-.04);
  drum=beg(part(g,0,-.008,.08));drum.rotation.x=Math.PI/2;A(new T.CylinderGeometry(.056,.056,.12,20),'s',ST2,0,0,0);for(q=0;q<6;q++){A(QB(.02,.08,.012),'e',0x2a2b30,Math.cos(q*1.0472)*.053,0,Math.sin(q*1.0472)*.053,0,q*1.0472+1.5708);A(new T.CylinderGeometry(.0225,.0225,.002,12),'e',BLK,Math.cos(q*1.0472+.52)*.032,-.0605,-Math.sin(q*1.0472+.52)*.032)}
  LH();hgrip(-1,-.076,.3,.1,.012,-.5,-.5,.7);rhand(-.03,-.075,.4);
  reg({drum:drum,lh:lh,fz:-.46,fy:.024,hip:[.22,-.2,-.46],ads:[0,-sy,-.24]});};

  /* 12 전격포: 코일 고리, 방전 전극 */
  BLD[12]=function(){
  ng();A(XP([[-.14,-.03],[.14,-.03],[.16,-.01],[.16,.04],[.12,.048],[-.12,.048],[-.14,.03]],.05,.008),'m',G1);A(XP([[.16,-.012],[.42,-.012],[.42,-.04],[.18,-.044]],.044,.01),'m',K2);
  A(LA([[.012,0],[.012,.34]],12),'m',K2,0,.016,.16);for(q=0;q<6;q++)A(TR(.019,.0055,16),'s',CU,0,.016,.2+q*.04);for(q=0;q<3;q++)A(LA([[.012,0],[.027,.004],[.027,.012],[.012,.016]],16),'m',0xdcdcd4,0,.016,.17+q*.14);
  [-1,1].forEach(function(s){A(XP([[.5,.01],[.58,.004],[.6,.006],[.6,.012],[.5,.022]],.006,.001),'s',ST,s*.018,.004,0);A(QB(.006,.012,.05),'s',ST,s*.018,.016,.5)});A(BX(.05,.03,.02,.004),'m',K2,0,.016,.48);
  A(QB(.003,.006,.06),'e',0x86d0ff,-.0255,.01,.02);A(QB(.003,.006,.06),'e',0x86d0ff,.0255,.01,.02);A(QB(.012,.01,.004),'m',K2,0,.053,-.1);A(QB(.004,.012,.004),'m',K2,0,.054,.14);
  pgrip(-.03,-.08,.1,K1);tguard(-.04,.04,-.03);A(XP([[-.14,.03],[-.14,-.03],[-.2,-.04],[-.3,-.08],[-.32,-.08],[-.32,.03],[-.26,.038]],.04,.007),'m',G1);A(BX(.042,.11,.012,.004),'m',RB,0,-.026,-.326);
  core=beg(part(g,0,.016,.56));A(LA([[0,-.02],[.008,-.012],[.01,0],[.008,.012],[0,.02]],10),'e',0xa8e2ff);
  mag=beg(part(g,0,-.05,.04));A(BX(.036,.05,.09,.006),'m',K2,0,-.025,0);A(QB(.037,.008,.05),'e',0x86d0ff,0,-.022,0);
  LH();hcradle(-.026,.3,.022,-.018,.014);rhand(-.03,-.08,.4);
  reg({mag:mag,my:-.05,lh:lh,core:core,fz:-.6,fy:.016,hip:[.21,-.2,-.5],ads:[0,-.06,-.34]});};

  /* 13 카빈: 신축 개머리판, 짧은 총열, 수직 손잡이, 홀로 조준기 */
  BLD[13]=function(){
  ng();arBody(K1);rail(.036,-.1,.1);hguard(.11,.34,.004,.024,.03,FD);rail(.034,.12,.33,.021,FD);barrel(.004,.34,.46,.009);q=fhider(.004,.46,.009);vgrip(-.026,.25,.085,K1);
  A(CY(.011,.011,.05,12),'m',K2,.034,.006,.3);A(CY(.0125,.011,.012,12),'m',K2,.034,.006,.33);A(CY(.009,.009,.002,10),'e',0xf4f0d8,.034,.006,.3365);
  stockTele(-.13,.012,K1);sy=holo(.044,.0);mag=beg(part(g,0,-.058,.078));magCurve(G1,.15);bolt=boltR(.0235,.012,-.03);LH();hgrip(-1,-.032,.25,.1,.012,-.5,-.5,.7);rhand(-.04,-.075,.4);
  reg({mag:mag,my:-.058,lh:lh,bolt:bolt,bz:.03,fz:-q,fy:.004,hip:[.2,-.185,-.48],ads:[0,-sy,-.26]});};

  /* 14 불펍 소총: 손잡이 뒤 탄창, 일체형 몸통 */
  BLD[14]=function(){
  ng();A(XP([[-.3,.04],[-.3,-.07],[-.27,-.075],[-.2,-.04],[-.12,-.04],[-.1,-.03],[.0,-.03],[.02,-.02],[.3,-.02],[.32,-.004],[.32,.03],[.2,.046],[-.02,.046],[-.06,.058],[-.26,.058]],.046,.01),'m',OL);
  A(BX(.048,.1,.012,.004),'m',RB,0,-.012,-.306);pgrip(-.03,.04,.1,OL);A(XP([[.07,-.022],[.16,-.022],[.15,-.12],[.02,-.124],[.02,-.116],[.14,-.112],[.148,-.03],[.07,-.03]],.016,.003),'m',OL);
  A(XP([[.074,-.033],[.082,-.033],[.088,-.05],[.082,-.052]],.006,.001),'s',ST2);barrel(.01,.32,.42,.009);q=fhider(.01,.42,.009);rail(.058,-.22,-.06,.021,K2);rail(.046,.0,.18,.021,K2);
  sy=scope(.05,-.02,.14,.013,{bell:.016,col:K2});eport(.0232,.02,-.14,.06);selector(-.01,-.02,.046);
  mag=beg(part(g,0,-.04,-.16));magCurve(G1,.15);bolt=boltR(.0245,.022,-.14);LH();hgrip(-1,-.03,.153,.06,.01,-.5,-.5,.7);rhand(-.03,.04,.4);
  reg({mag:mag,my:-.04,lh:lh,bolt:bolt,bz:.14,fz:-q,fy:.01,hip:[.2,-.19,-.56],ads:[0,-sy,-.3]});};

  /* 15 지정사수소총: 긴 총열, 직선 탄창, 조준경, 양각대 */
  BLD[15]=function(){
  ng();arBody(FD,.046);rail(.036,-.1,.1);hguard(.11,.46,.004,.025,.03,FD);rail(.034,.12,.45,.021,FD);barrel(.004,.46,.66,.0105);q=brake(.004,.66,.0105);bipod(-.03,.42,.19);
  stockChassis(-.13,.004,FD);sy=scope(.044,-.1,.28,.013,{bell:.021});mag=beg(part(g,0,-.058,.078));magBox(K2,.11,.058,.027);bolt=boltR(.0245,.012,-.03);LH();hcradle(.004,.27,.025,-.03,.03);rhand(-.04,-.075,.4);
  reg({mag:mag,my:-.058,lh:lh,bolt:bolt,bz:.03,fz:-q,fy:.004,hip:[.2,-.19,-.5],ads:[0,-sy,-.22]});};

  /* 16 PDW: 짧은 일체형 몸통, 접철식 어깨 받침 */
  BLD[16]=function(){
  ng();A(XP([[-.1,-.02],[.16,-.02],[.18,-.004],[.18,.03],[.15,.04],[-.08,.04],[-.1,.026]],.046,.009),'m',G1);A(XP([[-.08,-.02],[.1,-.02],[.1,-.06],[.05,-.062],[.044,-.042],[-.06,-.042]],.04,.005),'m',G1);
  rail(.04,-.07,.14);barrel(.008,.18,.24,.009);A(LA([[.012,0],[.012,.035],[.007,.035]],12),'s',ST2,0,.008,.24);tguard(-.03,.044,-.042);pgrip(-.042,-.066,.1,K1);selector(-.024,-.045,.04);eport(.0232,.014,.03,.05);
  [-1,1].forEach(function(s){A(CY(.004,.004,.16,8),'s',ST2,s*.016,.012,-.17)});A(BX(.05,.09,.014,.004),'m',RB,0,-.008,-.256);A(XP([[.12,-.02],[.15,-.02],[.146,-.085],[.124,-.085]],.024,.007),'m',K1);
  sy=rdot(.048,.02);mag=beg(part(g,0,-.06,.072));magBox(0x8a8c7e,.15,.032,.022);bolt=boltR(.0245,.014,.0);LH();hgrip(-1,-.03,.135,.06,.012,-.5,-.5,.7);rhand(-.042,-.066,.4);
  reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:0,fz:-.275,fy:.008,hip:[.19,-.18,-.44],ads:[0,-sy,-.28]});};

  /* 17 자동 산탄총: 굵은 상자 탄창, 소총형 몸통 */
  BLD[17]=function(){
  ng();arBody(K1,.05);rail(.036,-.1,.1);A(LA([[.03,0],[.03,.26]],16),'m',K1,0,.006,.11);for(q=0;q<5;q++)A(TR(.0305,.003,16),'m',K2,0,.006,.14+q*.05);barrel(.008,.37,.56,.0125);
  A(LA([[.0125,0],[.018,.006],[.018,.04],[.0125,.04]],12),'s',ST2,0,.008,.56);for(q=0;q<6;q++)A(QB(.006,.006,.012),'s',ST2,Math.cos(q*1.047)*.015,.008+Math.sin(q*1.047)*.015,.604);
  A(LA([[.009,0],[.009,.3]],10),'s',ST2,0,-.02,.11);stockFixed(-.13,.004,K1);sy=rdot(.044,-.02);
  mag=beg(part(g,0,-.058,.078));magBox(K2,.16,.062,.036);bolt=boltR(.0265,.012,-.03);LH();hcradle(.004,.25,.03,-.03,.03);rhand(-.04,-.075,.4);
  reg({mag:mag,my:-.058,lh:lh,bolt:bolt,bz:.03,fz:-.61,fy:.008,hip:[.2,-.19,-.5],ads:[0,-sy,-.28]});};

  /* 18 기관권총: 긴 탄창, 접이식 어깨 받침 */
  BLD[18]=function(){
  pistol(K1,ST2,1);beg(g);A(LA([[.0085,0],[.0085,.03]],10),'s',ST2,0,.032,.106);A(QB(.006,.004,.012),'e',BLK,0,.04,.12);A(CY(.004,.004,.1,8),'s',ST2,.012,.0,-.12);A(CY(.004,.004,.1,8),'s',ST2,-.012,.0,-.12);A(BX(.036,.03,.008,.002),'s',ST2,0,.0,-.172);
  A(QB(.003,.007,.007),'e',AC,-.0145,.006,-.04);
  reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:-.04,fz:-.14,fy:.032,hip:[.15,-.15,-.44],ads:[0,-.0525,-.3]});};

  /* 19 소음 권총: 소음기 일체 */
  BLD[19]=function(){
  pistol(FD,K2);beg(g);q=suppr(.032,.108,.0165,.13,K2);
  reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:-.04,fz:-q,fy:.032,hip:[.15,-.15,-.44],ads:[0,-.0525,-.3]});};

  /* 21 대구경 자동권총: 긴 총열, 총구 보정기, 강철 몸체 */
  BLD[21]=function(){
  pistol(K2,ST);beg(g);A(LA([[.0095,0],[.0095,.05]],12),'s',ST2,0,.032,.106);A(BX(.032,.034,.036,.004),'s',ST,0,.032,.146);A(QB(.034,.004,.006),'e',BLK,0,.046,.14);A(QB(.034,.004,.006),'e',BLK,0,.046,.152);
  A(QB(.003,.02,.05),'m',RB,.0148,-.05,-.03,-.26);A(QB(.003,.02,.05),'m',RB,-.0148,-.05,-.03,-.26);
  reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:-.04,fz:-.166,fy:.032,hip:[.15,-.15,-.44],ads:[0,-.0525,-.3]});};

  /* 22 절단 산탄총: 짧게 자른 쌍열, 목재 손잡이 */
  BLD[22]=function(){
  pistol(0x7a5438,ST2);beg(g);A(BX(.05,.046,.07,.006),'s',ST2,0,.026,.07);A(CY(.0125,.0125,.2,14),'s',ST2,-.0128,.034,.2);A(CY(.0125,.0125,.2,14),'s',ST2,.0128,.034,.2);
  A(CY(.0092,.0092,.004,12),'e',BLK,-.0128,.034,.301);A(CY(.0092,.0092,.004,12),'e',BLK,.0128,.034,.301);A(BX(.012,.008,.19,.002),'s',ST,0,.048,.2);A(QB(.004,.005,.004),'s',BR,0,.0545,.29);
  A(XP([[.06,-.002],[.16,.004],[.16,.02],[.06,.02]],.044,.008),'w',WD);A(QB(.006,.012,.016),'s',ST,0,.056,.03,.5);
  reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:-.04,fz:-.3,fy:.034,hip:[.15,-.15,-.44],ads:[0,-.057,-.3]});};

  /* 23 석궁 권총: 권총 손잡이에 작은 활대 */
  BLD[23]=function(){
  pistol(K1,K2);beg(g);A(BX(.02,.012,.2,.003),'m',K2,0,.05,.07);A(QB(.005,.002,.18),'e',BLK,0,.057,.07);A(BX(.036,.026,.03,.004),'m',K2,0,.05,.172);
  [-1,1].forEach(function(s){AD(BX(.01,.02,.13,.003),'m',K1,s*.066,.05,-.158,s*.95,0,.36);A(CY(.011,.011,.006,12),'s',ST,s*.126,.05,.134,1.5708);
    AD(QB(.001,.001,.2),'e',0xdcdcd2,s*.063,.056,-.062,s*.126,0,-.15)});
  A(CY(.0035,.0035,.17,8),'s',ST,0,.062,.09);A(LA([[.0035,0],[.006,.004],[.0005,.022]],8),'s',BR,0,.062,.175);
  reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:-.04,fz:-.19,fy:.062,hip:[.15,-.15,-.44],ads:[0,-.07,-.3]});};

  /* 24 전격 권총: 총열 둘레의 코일, 총열 아래 발광 축전기 */
  BLD[24]=function(){
  pistol(0x3a4250,ST);beg(g);A(LA([[.01,0],[.01,.07],[.006,.076]],12),'s',ST2,0,.032,.104);
  for(q=0;q<4;q++)A(TR(.0125,.0022,14),'s',CU,0,.032,.114+q*.015);A(QB(.006,.006,.05),'e',0x8fd0ff,.0165,.03,.0);A(QB(.006,.006,.05),'e',0x8fd0ff,-.0165,.03,.0);
  A(BX(.026,.018,.04,.004),'m',K2,0,-.017,.086);A(QB(.0268,.0045,.03),'e',0x8fd0ff,0,-.017,.086);A(QB(.014,.0008,.026),'e',0x8fd0ff,0,-.0264,.086);A(CY(.004,.004,.004,8),'e',0xdff2ff,0,.032,.182); /* 축전기는 총열 아래 레일에: 슬라이드 위에 두면 가늠자를 가림 */
  reg({mag:mag,my:-.06,lh:lh,bolt:bolt,bz:-.04,fz:-.184,fy:.032,hip:[.15,-.15,-.44],ads:[0,-.0525,-.3]});};

  /* 25 전투 도끼: 한 손 도끼. 날은 앞, 뒤쪽은 뾰족한 돌기 */
  BLD[25]=function(){
  ng();A(XP([[-.014,-.2],[.014,-.2],[.016,-.02],[.014,.19],[-.014,.19],[-.016,-.02]],.024,.008),'w',WD);
  for(q=0;q<5;q++)A(BX(.03,.012,.034,.004),'c',GLV2,0,-.17+q*.026,0);A(BX(.032,.016,.038,.005),'m',K2,0,-.206,0);
  A(XP([[.012,.2],[.012,.1],[.05,.085,.12,.06],[.135,.13],[.12,.2,.05,.215]],.014,.004),'s',ST);A(XP([[.1,.066],[.118,.062],[.134,.13],[.118,.198],[.1,.196],[.112,.13]],.004,.001),'s',0xe6eaf2);
  A(XP([[-.012,.19],[-.012,.11],[-.04,.13,-.075,.15],[-.04,.168]],.012,.003),'s',ST2);A(BX(.03,.1,.034,.004),'s',ST2,0,.15,0);A(QB(.032,.004,.036),'e',BLK,0,.106,0);
  rhand(-.07,.0,.02,.013);
  reg({fz:-.14,fy:.13,hip:[.24,-.13,-.46],ads:[.24,-.13,-.46]});};

  /* 20 대물 저격총: 대형 소염기, 굵은 총열, 상자 탄창 */
  BLD[20]=function(){
  ng();A(XP([[-.16,-.03],[.2,-.03],[.2,.04],[.17,.048],[-.14,.048],[-.16,.03]],.056,.007),'m',K1);A(XP([[.2,-.026],[.5,-.022],[.5,.012],[.2,.014]],.05,.012),'m',K1);rail(.048,-.12,.42,.022);
  A(LA([[.019,0],[.017,.1],[.0145,.66]],16),'s',ST2,0,.024,.2);for(q=0;q<6;q++)A(QB(.003,.003,.34),'e',BLK,Math.cos(q*1.047)*.0155,.024+Math.sin(q*1.047)*.0155,.6);
  A(BX(.07,.04,.09,.006),'s',ST2,0,.024,.905);A(QB(.072,.022,.016),'e',BLK,0,.024,.885);A(QB(.072,.022,.016),'e',BLK,0,.024,.925);bipod(-.026,.46,.22);
  tguard(-.06,.02,-.03);pgrip(-.03,-.095,.105,K1);stockChassis(-.16,.008,K1);AD(CY(.006,.006,.07,8),'s',ST2,0,-.12,.36,0,1,0);sy=scope(.058,-.12,.36,.017,{bell:.029});eport(.0282,.022,.0,.08);
  bolt=beg(part(g,0,.024,-.1));A(CY(.011,.011,.06,10),'s',ST,0,0,-.02);A(QB(.05,.008,.009),'s',ST,.036,-.006,0,0,0,-.35);A(LA([[0,0],[.011,.005],[.013,.014],[.008,.024],[0,.026]],10),'s',ST2,.064,-.024,0,-1.5708);
  mag=beg(part(g,0,-.03,.08));A(XP([[-.07,0],[.07,0],[.076,-.09],[-.064,-.09]],.034,.004),'m',K2);A(BX(.038,.008,.15,.002),'m',K1,0,-.092,.006);
  LH();hcradle(-.006,.32,.025,-.02,.018);rhand(-.03,-.095,.4);
  reg({mag:mag,my:-.03,lh:lh,sbolt:bolt,fz:-.95,fy:.024,hip:[.22,-.2,-.44],ads:[0,-sy,-.28]});};

  for(var bi=0;bi<BLD.length;bi++){BN=bi;BLD[bi]()}
  /* 떨어지는 탄창 */
  for(q=0;q<3;q++){var dm=beg(new T.Group());magBox(K2,.15,.05,.024);end();gScene.add(dm);dm.visible=false;DMAG.push({m:dm,l:0,vx:0,vy:0,vr:0})}
  var ft=tex(function(g){var r=g.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,'#fff');r.addColorStop(.25,'#ffe7b8');r.addColorStop(.6,'rgba(255,170,80,.35)');r.addColorStop(1,'rgba(255,140,60,0)');
    g.fillStyle=r;g.fillRect(0,0,128,128);g.strokeStyle='rgba(255,240,210,.9)';g.lineWidth=5;
    for(var q=0;q<4;q++){g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.cos(q*1.57+.4)*60,64+Math.sin(q*1.57+.4)*60);g.stroke()}});
  var fm=new T.MeshBasicMaterial({map:ft,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),o;
  flash=new T.Group();
  flash.add(new T.Mesh(new T.PlaneGeometry(.26,.26),fm));
  o=new T.Mesh(new T.PlaneGeometry(.34,.12),fm);o.rotation.y=Math.PI/2;flash.add(o);
  o=new T.Mesh(new T.PlaneGeometry(.34,.12),fm);o.rotation.set(0,Math.PI/2,Math.PI/2);flash.add(o);
  flash.visible=false;flash.userData.hand=1;
  for(q=0;q<guns.length;q++)gScene.add(guns[q].g);
  /* 적이 드는 총: 같은 제작 코드를 간략 모드로 한 번 더 돌려 정점 배열로 돌려줌 */
  gunLow=function(n){
    if(LOWC[n])return LOWC[n];var o={p:[],n:[],c:[]},sv=[g,mag,bolt,lh,pump,drum,war,core,shl];LOW=1;BLD[n]();LOW=0;
    LOWG.updateMatrixWorld(true);LOWG.traverse(function(m){if(!m.isMesh)return;var h=m,P=m.geometry.attributes.position,N=m.geometry.attributes.normal,C=m.geometry.attributes.color,i;
      while(h){if(h.userData.hand){m.geometry.dispose();return}h=h.parent}N3.getNormalMatrix(m.matrixWorld);
      for(i=0;i<P.count;i++){V.fromBufferAttribute(P,i).applyMatrix4(m.matrixWorld);o.p.push(V.x,V.y,V.z);V.fromBufferAttribute(N,i).applyMatrix3(N3).normalize();o.n.push(V.x,V.y,V.z);o.c.push(C.getX(i),C.getY(i),C.getZ(i))}m.geometry.dispose()});
    g=sv[0];mag=sv[1];bolt=sv[2];lh=sv[3];pump=sv[4];drum=sv[5];war=sv[6];core=sv[7];shl=sv[8];LOWG=null;return LOWC[n]=o};
})();
/* 적 모델의 총 묶음(acc)에 n번 화기의 간략판을 넣음. 적은 +z가 앞이라 반 바퀴 돌려 넣음. 돌려주는 값은 총구 위치 */
function gunPut(acc,n,sc,oy,oz){var d=gunLow(n),q,k;sc=sc||1;oy=oy||0;oz=oz||0;
  for(q=0;q<d.p.length;q+=3){k=.8+.2*d.n[q+1];acc.p.push(-d.p[q]*sc,d.p[q+1]*sc+oy,-d.p[q+2]*sc+oz);acc.n.push(-d.n[q],d.n[q+1],-d.n[q+2]);acc.c.push(d.c[q]*k*1.15,d.c[q+1]*k*1.15,d.c[q+2]*k*1.15);acc.u.push(.5,.5)}
  return -guns[n].fz*sc+oz}
/* 바닥에 놓인 무기: 1인칭 모델에서 손과 총구 화염을 뺀 복제본 */
function gunProp(n){var c=guns[n].g.clone(true),rm=[],q;c.traverse(function(o){if(o.userData.hand)rm.push(o)});for(q=0;q<rm.length;q++)if(rm[q].parent)rm[q].parent.remove(rm[q]);
  c.traverse(function(o){o.visible=true});c.position.set(0,0,0);c.rotation.set(0,0,0);return c}
function showGun(n){CUR=n;for(var q=0;q<guns.length;q++)guns[q].g.visible=q===n;guns[n].g.add(flash);flash.position.set(0,guns[n].fy,guns[n].fzk||guns[n].fz);hudC=''}
var CASE=[],caseI=0,caseP=0,shotN=0,flameN=0,kickY=0,melA=0,afT=0,afOn=false,
    gz=0,gzV=0,gp=0,gpV=0,gyw=0,gyV=0,gr=0,grV=0,gy=0,gyyV=0,swX=0,swY=0,lyaw=0,lpit=0,relA=0;
function eject(G){var cs=CASE[caseI];caseI=(caseI+1)%CASE.length;cs.m.position.set(G.g.position.x+.05,G.g.position.y+.04,G.g.position.z+.02);cs.m.visible=true;cs.m.scale.setScalar(WP[CUR].pel>1?1.8:WP[CUR].at==='h'?1.5:1);
  cs.vx=.9+Math.random()*.5;cs.vy=.9+Math.random()*.4;cs.vz=.2+Math.random()*.3;cs.l=.45}
(function(){var m=new T.MeshLambertMaterial({color:0xd9b25a});for(var q=0;q<5;q++){var o=box(.012,.012,.034,m,0,0,0,gScene);o.visible=false;CASE.push({m:o,l:0,vx:0,vy:0,vz:0})}})();
