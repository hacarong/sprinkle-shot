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
 {n:'대물 저격총',snd:'amr',cat:2,at:'h',tier:3,mag:5,res:0,max:0,add:0,rate:1.5,dmg:420,pel:1,base:.05,sp:0,af:1,ads:14,rel:2.6,kick:.09,bl:1,low:1,scope:1,prc:1,hv:1}],
 /* 반동 충격량: 후퇴 · 총구 들림 · 좌우 · 기울임 */
 RC=[[.9,.8,.5,.8],[1.7,2.6,1,1.6],[1.9,3,.8,1.2],[1.5,2.2,1,2],[.1,.08,.2,.3],[1.7,2.8,.6,1],
     [.6,.5,.4,.6],[1,.9,.6,.9],[1.2,1.4,.4,.8],[1,1.5,.5,.8],[1.8,3.2,.8,1.4],[1.6,2.4,1,1.8],[.12,.1,.25,.3],
     [.85,.7,.45,.7],[.8,.75,.4,.6],[1.5,2.2,.6,1],[.5,.4,.35,.5],[1.5,2.2,.9,1.4],[.7,.9,.6,.8],[.8,1.2,.4,.7],[2.4,3.8,.9,1.4]],
 guns=[],flash,CUR=0,DMAG=[],dmI=0;
(function(){
  function PH(c,sn){return PM(c,{sh:sn||60,sp:0x444448,rf:.06})}
  /* 금속 매트캡: 하늘빛 · 수평선 · 지면 반사 · 주광 하이라이트 · 가장자리 림 */
  var mcT=tex(function(g){var r=g.createLinearGradient(0,0,0,128);r.addColorStop(0,'#e4e8f2');r.addColorStop(.36,'#8a8e9e');r.addColorStop(.5,'#2c2d33');r.addColorStop(.57,'#6a5f54');r.addColorStop(1,'#17171b');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(42,32,2,42,32,42);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(.3,'rgba(255,255,255,.3)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
    r=g.createRadialGradient(64,64,44,64,64,64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.78,'rgba(170,180,215,.28)');r.addColorStop(1,'rgba(18,18,24,.9)');g.fillStyle=r;g.fillRect(0,0,128,128)}),
  tWood=tex(function(g){g.fillStyle='#b08a66';g.fillRect(0,0,128,128);for(var q=0;q<40;q++){g.strokeStyle='rgba(70,44,26,'+(.15+Math.random()*.3)+')';g.lineWidth=.5+Math.random();g.beginPath();var y=Math.random()*128;g.moveTo(0,y);g.bezierCurveTo(40,y+Math.random()*8-4,90,y+Math.random()*8-4,128,y+Math.random()*6-3);g.stroke()}
    grime(g,.3);g.strokeStyle='rgba(255,240,220,.3)';g.lineWidth=2;g.strokeRect(1,1,126,126)});
  function MC(c){return new T.MeshMatcapMaterial({color:c,matcap:mcT,map:tPlate})}
  var m1=MC(0x8e8a9c),m2=MC(0xb4aec6),m3=MC(0x5c5a64),ma=new T.MeshBasicMaterial({color:0xA68FBD}),
      mh=PH(0x2b292f,12),mw=new T.MeshPhongMaterial({color:0x9a7652,map:tWood,shininess:30,specular:0x2a2018}),ms=PH(0x4a4650,10),mbr=MC(0xd9b25a),mcu=MC(0xc98a5a),ml=new T.MeshBasicMaterial({color:0x9fc0e6}),mk=PH(0x3d3a42,20),g,q,o,s2,mag,pump,lh,bolt,drum,arrow,core,lo;
  function cyl(r1,r2,len,m,y,z,par){var c=new T.Mesh(new T.CylinderGeometry(r1,r2,len,10),m);c.rotation.x=Math.PI/2;c.position.set(0,y,z);par.add(c);return c}
  /* 오른손: 손등 · 손가락 3 · 방아쇠 손가락 · 엄지 · 손목 보호대 · 팔 */
  function rear(g0,gz){var g=new T.Group();g.userData.hand=1;g0.add(g);box(.085,.1,.09,mh,0,-.105,gz,g);o=box(.09,.09,.3,ms,.03,-.2,gz+.135,g);o.rotation.x=.55;
    for(var f=0;f<3;f++){box(.075,.022,.03,mh,0,-.075-f*.027,gz-.05,g);box(.079,.008,.012,mk,0,-.075-f*.027,gz-.062,g)}
    box(.022,.03,.07,mh,-.045,-.05,gz-.01,g);box(.02,.02,.05,mh,.03,-.062,gz-.075,g);box(.026,.026,.03,mk,-.047,-.05,gz+.03,g);
    box(.06,.03,.05,mk,0,-.06,gz+.02,g);
    o=box(.096,.03,.096,m3,.03,-.15,gz+.06,g);o.rotation.x=.55;o=box(.1,.012,.1,mk,.03,-.165,gz+.075,g);o.rotation.x=.55}
  /* 왼손: 재장전 때 따로 움직이도록 그룹으로 반환 */
  function front(g,fz){var h=new T.Group();h.userData.hand=1;g.add(h);box(.085,.075,.11,mh,0,-.065,fz,h);o=box(.086,.086,.34,ms,-.07,-.13,fz+.14,h);o.rotation.set(-.35,.45,0);
    for(var f=0;f<4;f++){box(.022,.055,.024,mh,-.05,-.03,fz-.04+f*.027,h);box(.012,.02,.026,mk,-.058,-.012,fz-.04+f*.027,h)}
    box(.022,.045,.03,mh,.05,-.035,fz,h);box(.024,.02,.03,mk,.052,-.02,fz+.03,h);box(.06,.02,.09,mk,0,-.105,fz,h);
    o=box(.094,.03,.094,m3,-.045,-.105,fz+.07,h);o.rotation.set(-.35,.45,0);return h}
  function mkBolt(g,x,y,z){var b=new T.Group();b.position.set(x,y,z);g.add(b);box(.012,.012,.07,m2,0,0,0,b);box(.024,.024,.024,m3,.022,0,.04,b);return b}
  /* 소총 */
  g=new T.Group();
  box(.07,.1,.34,m1,0,0,0,g);box(.074,.03,.2,m3,0,-.045,.02,g);
  box(.062,.075,.27,m2,0,-.004,-.3,g);
  for(q=0;q<4;q++)box(.066,.012,.03,m3,0,.012,-.2-q*.06,g);
  cyl(.014,.014,.24,m3,.005,-.54,g);cyl(.023,.02,.07,m1,.005,-.68,g);
  box(.03,.014,.44,m3,0,.057,-.12,g);
  box(.045,.045,.11,m1,0,.088,-.03,g);box(.03,.03,.004,ma,0,.088,.027,g);box(.012,.03,.03,m3,0,.06,-.03,g);
  box(.012,.04,.012,m3,0,.075,-.42,g);box(.04,.012,.012,m3,0,.06,-.42,g);
  mag=box(.044,.17,.075,m2,0,-.125,-.06,g);mag.rotation.x=.16;
  box(.02,.03,.04,m3,0,-.065,.06,g);
  o=box(.05,.13,.06,m3,0,-.1,.13,g);o.rotation.x=-.32;
  box(.058,.085,.2,m1,0,-.008,.27,g);box(.066,.11,.03,m3,0,-.012,.38,g);
  box(.074,.012,.12,ma,0,.024,-.02,g);
  lh=front(g,-.3);rear(g,.135);
  box(.004,.03,.07,m3,.036,.015,-.02,g);bolt=box(.02,.015,.03,m2,.045,.03,.06,g);box(.074,.012,.012,m2,0,-.01,.08,g);
  for(q=0;q<3;q++)box(.048,.008,.078,m3,0,-.09-q*.035,-.055-q*.006,mag.parent);
  for(q=0;q<7;q++)box(.032,.007,.018,m2,0,.067,-.3+q*.045,g);
  o=cyl(.016,.016,.09,m3,-.005,-.36,g);o.position.x=-.045;box(.02,.02,.004,ml,-.045,-.005,-.406,g);
  box(.05,.006,.02,m3,0,.005,-.68,g);box(.006,.05,.02,m3,0,.005,-.68,g);box(.045,.02,.12,m2,0,.045,.27,g);
  box(.01,.014,.5,m3,.036,-.03,-.2,g);
  guns.push({g:g,mag:mag,my:-.125,lh:lh,bolt:bolt,bz:.06,fz:-.74,fy:.005,hip:[.23,-.22,-.46],ads:[0,-.118,-.34]});
  /* 산탄총 */
  g=new T.Group();
  box(.075,.1,.3,m1,0,0,.02,g);box(.079,.03,.1,m3,0,.02,.02,g);
  cyl(.024,.024,.58,m3,.022,-.41,g);cyl(.02,.02,.46,m1,-.03,-.35,g);cyl(.026,.026,.03,m1,-.03,-.585,g);
  box(.03,.012,.3,m3,0,.056,.02,g);box(.012,.02,.012,ma,0,.055,-.68,g);
  pump=new T.Group();pump.position.set(0,-.032,-.32);g.add(pump);
  box(.07,.065,.18,mw,0,0,0,pump);for(q=0;q<4;q++)box(.074,.05,.012,m3,0,0,-.06+q*.04,pump);
  box(.085,.075,.11,mh,0,-.04,0,pump).userData.hand=1;o=box(.08,.08,.34,mh,-.07,-.105,.14,pump);o.rotation.set(-.35,.45,0);o.userData.hand=1;
  o=box(.06,.1,.3,mw,0,-.035,.31,g);o.rotation.x=-.12;box(.064,.11,.025,m3,0,-.055,.465,g);
  o=box(.05,.1,.07,mw,0,-.085,.16,g);o.rotation.x=-.4;
  box(.02,.03,.04,m3,0,-.065,.08,g);box(.079,.012,.1,ma,0,-.02,.02,g);
  rear(g,.165);
  box(.058,.012,.34,m1,0,.05,-.44,g);for(q=0;q<5;q++)box(.06,.014,.02,m3,0,.05,-.58+q*.07,g);
  box(.012,.05,.16,m3,.044,0,.02,g);for(q=0;q<4;q++){o=box(.016,.05,.022,PH(0xd9776c,30),.054,0,-.035+q*.035,g);box(.017,.012,.023,mw,.054,-.02,-.035+q*.035,g)}
  box(.03,.03,.02,m3,0,-.03,-.6,g);box(.06,.012,.26,m3,0,-.085,.31,g);
  var shl=box(.022,.022,.06,PH(0xd9776c,30),0,-.2,.02,g);shl.visible=false;
  guns.push({g:g,pump:pump,shell:shl,fz:-.72,fy:.022,hip:[.23,-.21,-.44],ads:[0,-.085,-.36]});
  /* 저격총 */
  g=new T.Group();
  box(.07,.09,.4,m1,0,0,0,g);box(.06,.06,.32,m2,0,-.012,-.34,g);
  cyl(.016,.012,.64,m3,.012,-.52,g);cyl(.027,.027,.09,m1,.012,-.86,g);
  for(q=0;q<3;q++)box(.06,.01,.012,m3,0,.012,-.83-q*.025,g);
  cyl(.034,.034,.3,m3,.098,-.05,g);cyl(.046,.036,.08,m3,.098,-.235,g);cyl(.04,.034,.05,m3,.098,.115,g);
  box(.022,.04,.03,m1,0,.058,-.13,g);box(.022,.04,.03,m1,0,.058,.03,g);
  box(.034,.034,.004,ma,0,.098,.142,g);box(.03,.03,.03,m2,0,.14,-.05,g);box(.03,.03,.03,m2,.045,.098,-.05,g);
  bolt=mkBolt(g,.048,.012,.1);
  mag=box(.042,.1,.09,m2,0,-.085,-.05,g);
  box(.02,.03,.04,m3,0,-.06,.07,g);
  o=box(.05,.12,.06,m3,0,-.1,.14,g);o.rotation.x=-.32;
  box(.058,.1,.26,m1,0,-.02,.33,g);box(.066,.12,.03,m3,0,-.025,.47,g);box(.05,.03,.14,m2,0,.045,.33,g);
  o=box(.012,.1,.012,m3,.035,-.075,-.44,g);o.rotation.z=.35;o=box(.012,.1,.012,m3,-.035,-.075,-.44,g);o.rotation.z=-.35;
  box(.074,.012,.12,ma,0,.02,-.02,g);
  lh=front(g,-.32);rear(g,.145);
  box(.05,.05,.004,ml,0,.098,-.277,g);box(.06,.012,.02,m3,0,.012,-.86,g);box(.012,.06,.02,m3,0,.012,-.86,g);
  for(q=0;q<3;q++)box(.074,.008,.03,m3,0,.03,-.14+q*.07,g);box(.03,.02,.2,m3,0,-.05,-.34,g);
  box(.01,.014,.4,m2,.036,-.02,-.3,g);box(.045,.006,.3,m3,0,.133,-.05,g);
  guns.push({g:g,mag:mag,my:-.085,lh:lh,sbolt:bolt,fz:-.93,fy:.012,hip:[.23,-.22,-.44],ads:[0,-.11,-.3]});
  /* 로켓런처 */
  var mr=new T.MeshLambertMaterial({color:0xd9776c}),war;
  g=new T.Group();
  cyl(.05,.05,.95,m2,0,-.1,g);cyl(.05,.064,.08,m3,0,-.6,g);cyl(.072,.05,.12,m3,0,.42,g);
  box(.106,.106,.025,m1,0,0,-.32,g);box(.106,.106,.025,m3,0,0,.2,g);
  box(.03,.03,.3,m1,0,.062,-.12,g);box(.012,.06,.012,m3,0,.1,-.25,g);box(.03,.03,.01,ma,0,.1,-.1,g);
  war=new T.Mesh(new T.ConeGeometry(.045,.17,10),mr);war.rotation.x=-Math.PI/2;war.position.set(0,0,-.7);g.add(war);
  o=box(.05,.13,.06,m3,0,-.11,-.02,g);o.rotation.x=-.25;box(.04,.04,.16,m1,0,-.066,.08,g);
  lh=front(g,-.3);rear(g,-.015);
  box(.11,.02,.3,m1,0,-.055,-.3,g);cyl(.045,.045,.02,m3,0,.485,g);for(q=0;q<4;q++)box(.108,.108,.012,m3,0,0,-.2+q*.14,g);
  box(.05,.07,.004,m3,0,.13,-.25,g);box(.05,.004,.03,m3,0,.165,-.25,g);box(.03,.05,.08,m3,-.07,.02,.1,g);
  o=box(.04,.1,.05,m3,0,-.1,.25,g);o.rotation.x=.3;
  guns.push({g:g,war:war,wz:-.7,lh:lh,fz:-.72,fy:0,hip:[.25,-.19,-.4],ads:[.1,-.12,-.3]});
  /* 화염방사기 */
  var mt2=PH(0xb85a4a,40),mo=new T.MeshBasicMaterial({color:0xffb060});
  g=new T.Group();
  box(.075,.09,.36,m1,0,0,0,g);box(.079,.03,.2,m3,0,-.04,.02,g);cyl(.022,.022,.5,m3,.01,-.42,g);cyl(.034,.024,.1,m1,.01,-.7,g);cyl(.04,.034,.03,m3,.01,-.76,g);
  for(q=0;q<4;q++)cyl(.027,.027,.015,m2,.01,-.3-q*.09,g);
  o=cyl(.008,.008,.42,m3,-.03,-.44,g);box(.02,.02,.02,mo,0,-.03,-.66,g);
  mag=new T.Mesh(new T.CylinderGeometry(.05,.05,.26,12),mt2);mag.rotation.x=Math.PI/2;mag.position.set(0,-.105,-.02);g.add(mag);
  o=cyl(.052,.052,.02,m3,-.105,.1,g);o=cyl(.052,.052,.02,m3,-.105,-.14,g);box(.03,.03,.03,ma,0,-.105,.13,g);
  box(.03,.014,.3,m3,0,.052,-.02,g);box(.012,.03,.012,m3,0,.07,-.3,g);box(.058,.085,.18,m1,0,-.01,.27,g);box(.066,.11,.03,m3,0,-.014,.37,g);
  o=box(.05,.13,.06,m3,0,-.1,.14,g);o.rotation.x=-.32;box(.076,.012,.12,ma,0,.02,-.02,g);
  lh=front(g,-.3);rear(g,.145);
  guns.push({g:g,mag:mag,my:-.105,lh:lh,fz:-.8,fy:.01,hip:[.23,-.21,-.44],ads:[.06,-.14,-.36]});
  /* 레일건 */
  g=new T.Group();
  box(.08,.1,.36,m1,0,0,.02,g);box(.084,.03,.2,m3,0,-.04,.04,g);
  box(.016,.03,.72,m2,.026,.022,-.5,g);box(.016,.03,.72,m2,-.026,.022,-.5,g);box(.022,.012,.68,ml,0,.022,-.5,g);
  for(q=0;q<5;q++)box(.086,.05,.02,m3,0,.022,-.22-q*.14,g);
  box(.07,.06,.3,m1,0,-.03,-.3,g);cyl(.03,.03,.16,m3,-.035,-.52,g);
  bolt=box(.05,.05,.1,ml,0,.075,.08,g);box(.06,.012,.3,m3,0,.056,.02,g);box(.012,.04,.012,m3,0,.085,-.14,g);box(.03,.012,.012,ma,0,.1,-.14,g);
  mag=box(.05,.12,.1,m2,0,-.1,-.02,g);box(.054,.02,.104,ma,0,-.08,-.02,g);
  o=box(.05,.13,.06,m3,0,-.11,.16,g);o.rotation.x=-.32;box(.06,.1,.24,m1,0,-.015,.34,g);box(.068,.12,.03,m3,0,-.02,.47,g);
  box(.02,.03,.04,m3,0,-.065,.09,g);box(.084,.012,.14,ma,0,-.022,.02,g);
  lh=front(g,-.3);rear(g,.165);
  guns.push({g:g,mag:mag,my:-.1,lh:lh,core:bolt,fz:-.9,fy:.022,hip:[.23,-.22,-.44],ads:[0,-.13,-.32]});
  /* 기관단총: 짧은 총열 · 막대 탄창 · 접이식 개머리판 */
  g=new T.Group();
  box(.064,.09,.3,m1,0,0,0,g);box(.068,.03,.2,m3,0,-.042,0,g);cyl(.02,.02,.16,m3,.004,-.23,g);cyl(.03,.03,.14,m2,.004,-.34,g);cyl(.022,.03,.02,m3,.004,-.42,g);
  for(q=0;q<3;q++)box(.066,.012,.02,m3,0,.02,-.19-q*.04,g);
  box(.03,.014,.26,m3,0,.052,-.02,g);for(q=0;q<5;q++)box(.032,.006,.016,m2,0,.061,-.12+q*.045,g);
  box(.012,.035,.012,m3,0,.075,-.13,g);box(.03,.03,.012,m3,0,.075,.08,g);box(.02,.02,.004,ma,0,.075,.087,g);
  mag=box(.036,.2,.05,m2,0,-.14,-.07,g);for(q=0;q<3;q++)box(.038,.006,.052,m3,0,-.1-q*.05,-.07,mag.parent);
  o=box(.045,.12,.055,m3,0,-.1,.1,g);o.rotation.x=-.3;box(.02,.03,.04,m3,0,-.06,.04,g);box(.04,.1,.045,m3,0,-.095,-.2,g);
  box(.012,.012,.24,m3,.03,.02,.26,g);box(.012,.012,.24,m3,-.03,.02,.26,g);box(.07,.07,.02,m3,0,0,.385,g);box(.068,.012,.1,ma,0,.02,-.02,g);
  lh=front(g,-.2);rear(g,.105);bolt=box(.018,.014,.03,m2,.04,.025,.04,g);
  guns.push({g:g,mag:mag,my:-.14,lh:lh,bolt:bolt,bz:.04,fz:-.44,fy:.004,hip:[.22,-.2,-.42],ads:[0,-.106,-.3]});
  /* 경기관총: 방열판 총열 · 상자 탄통 · 탄띠 · 운반 손잡이 · 양각대 */
  g=new T.Group();
  box(.08,.11,.42,m1,0,0,0,g);box(.084,.03,.3,m3,0,.045,0,g);cyl(.02,.018,.5,m3,.01,-.46,g);cyl(.03,.03,.3,m2,.01,-.38,g);cyl(.026,.022,.06,m1,.01,-.74,g);
  for(q=0;q<5;q++)box(.066,.012,.02,m3,0,.045,-.26-q*.05,g);
  mag=box(.13,.12,.14,m2,-.02,-.115,-.04,g);box(.134,.02,.144,ma,-.02,-.06,-.04,g);for(q=0;q<4;q++)box(.018,.012,.03,mbr,-.06+q*.02,.068,-.04,g);
  box(.014,.05,.2,m3,0,.1,-.02,g);box(.03,.014,.16,m3,0,.125,-.02,g);box(.012,.04,.012,m3,0,.085,-.6,g);box(.03,.012,.012,m3,0,.07,-.6,g);
  o=box(.05,.13,.06,m3,0,-.11,.17,g);o.rotation.x=-.32;box(.02,.03,.04,m3,0,-.065,.1,g);
  box(.066,.1,.26,m1,0,-.01,.34,g);box(.074,.12,.03,m3,0,-.016,.48,g);box(.05,.03,.12,m2,0,.05,.32,g);
  o=box(.012,.2,.012,m3,.03,-.05,-.56,g);o.rotation.x=1.3;o=box(.012,.2,.012,m3,-.03,-.05,-.56,g);o.rotation.x=1.3;box(.084,.012,.16,ma,0,-.03,.02,g);
  lh=front(g,-.3);rear(g,.175);bolt=box(.022,.016,.034,m2,.05,.02,.08,g);
  guns.push({g:g,mag:mag,my:-.115,lh:lh,bolt:bolt,bz:.08,fz:-.8,fy:.01,hip:[.24,-.23,-.46],ads:[0,-.142,-.34]});
  /* 석궁: 활대 · 시위 · 볼트 · 조준경 */
  g=new T.Group();
  box(.05,.06,.6,mw,0,0,-.08,g);box(.03,.012,.5,m3,0,.035,-.16,g);box(.07,.03,.06,m3,0,-.035,-.41,g);
  for(s2=-1;s2<2;s2+=2){o=box(.3,.02,.035,m1,s2*.15,.02,-.42,g);o.rotation.y=s2*.42;box(.014,.05,.05,m3,s2*.285,.02,-.355,g);o=box(.33,.005,.005,ml,s2*.145,.032,-.21,g);o.rotation.y=-s2*.6}
  arrow=new T.Group();arrow.position.set(0,.046,-.22);g.add(arrow);box(.008,.008,.46,m2,0,0,0,arrow);box(.018,.018,.04,PH(0xd9776c,30),0,0,-.24,arrow);box(.03,.004,.05,ma,0,0,.2,arrow);box(.004,.03,.05,ma,0,0,.2,arrow);
  cyl(.022,.022,.2,m3,.086,-.02,g);cyl(.028,.022,.04,m3,.086,-.13,g);box(.02,.03,.02,m3,0,.06,-.07,g);box(.02,.03,.02,m3,0,.06,.04,g);box(.024,.024,.004,ma,0,.086,.082,g);
  o=box(.045,.12,.055,mw,0,-.09,.12,g);o.rotation.x=-.3;box(.02,.03,.04,m3,0,-.05,.06,g);box(.05,.09,.22,mw,0,-.01,.3,g);box(.056,.11,.025,m3,0,-.015,.42,g);
  lh=front(g,-.2);rear(g,.125);
  guns.push({g:g,war:arrow,wz:-.22,lh:lh,fz:-.5,fy:.046,hip:[.22,-.2,-.42],ads:[0,-.096,-.3]});
  /* 권총: 슬라이드가 뒤로 밀리는 자동권총 */
  g=new T.Group();
  bolt=new T.Group();bolt.position.set(0,.03,-.04);g.add(bolt);box(.04,.045,.2,m1,0,0,0,bolt);for(q=0;q<4;q++)box(.042,.03,.006,m3,0,0,.06+q*.012,bolt);
  box(.008,.012,.008,ma,0,.028,-.09,bolt);box(.02,.012,.008,m3,0,.028,.09,bolt);box(.03,.012,.05,m3,.006,.01,-.02,bolt);
  box(.036,.03,.19,m3,0,-.005,-.04,g);cyl(.012,.012,.03,m3,.03,-.15,g);box(.03,.012,.08,m3,0,-.025,-.09,g);
  o=box(.036,.11,.05,m3,0,-.07,.04,g);o.rotation.x=-.18;mag=box(.03,.1,.04,m2,0,-.075,.042,g);mag.rotation.x=-.18;box(.016,.025,.04,m3,0,-.03,-.01,g);
  lo=new T.Group();lo.position.set(-.03,-.03,0);g.add(lo);lh=front(lo,.05);rear(g,.045);
  guns.push({g:g,mag:mag,my:-.075,lh:lh,bolt:bolt,bz:-.04,fz:-.19,fy:.03,hip:[.17,-.17,-.38],ads:[0,-.066,-.3]});
  /* 리볼버: 회전 탄창 · 긴 총열 · 나무 손잡이 */
  g=new T.Group();
  box(.034,.05,.12,m1,0,.012,.02,g);cyl(.016,.016,.2,m1,.03,-.14,g);box(.014,.02,.18,m3,0,.052,-.13,g);box(.016,.024,.16,m3,0,.006,-.12,g);
  drum=new T.Mesh(new T.CylinderGeometry(.034,.034,.07,6),m2);drum.rotation.x=Math.PI/2;drum.position.set(0,.02,.01);g.add(drum);
  for(q=0;q<6;q++)box(.008,.008,.072,m3,Math.cos(q*1.047)*.022,.02+Math.sin(q*1.047)*.022,.01,g).visible=false;
  box(.008,.014,.008,ma,0,.066,-.22,g);box(.02,.012,.01,m3,0,.045,.07,g);box(.012,.03,.02,m3,0,.05,.092,g);
  o=box(.036,.12,.05,mw,0,-.07,.085,g);o.rotation.x=-.32;box(.016,.025,.04,m3,0,-.025,.03,g);
  lo=new T.Group();lo.position.set(-.03,-.03,0);g.add(lo);lh=front(lo,.09);rear(g,.09);
  guns.push({g:g,drum:drum,lh:lh,fz:-.26,fy:.03,hip:[.17,-.17,-.38],ads:[0,-.073,-.3]});
  /* 유탄발사기: 굵은 총열 · 회전 약실 · 사다리 가늠자 */
  g=new T.Group();
  cyl(.04,.04,.3,m3,.01,-.3,g);cyl(.047,.047,.04,m1,.01,-.45,g);cyl(.03,.03,.01,PH(0x16161a,10),.01,-.471,g);
  drum=new T.Mesh(new T.CylinderGeometry(.075,.075,.14,8),m2);drum.rotation.x=Math.PI/2;drum.position.set(0,-.005,-.06);g.add(drum);
  box(.06,.09,.16,m1,0,0,.08,g);box(.03,.014,.3,m3,0,.075,-.06,g);box(.012,.07,.012,m3,0,.11,-.2,g);box(.03,.012,.012,m3,0,.12,-.2,g);box(.03,.04,.004,ma,0,.1,.05,g);
  o=box(.05,.13,.06,m3,0,-.11,.13,g);o.rotation.x=-.32;box(.02,.03,.04,m3,0,-.065,.07,g);box(.045,.11,.05,m3,0,-.1,-.26,g);
  box(.058,.085,.22,m1,0,-.008,.28,g);box(.066,.11,.03,m3,0,-.012,.4,g);box(.064,.012,.1,ma,0,-.03,.08,g);
  lh=front(g,-.26);rear(g,.135);
  guns.push({g:g,drum:drum,lh:lh,fz:-.5,fy:.01,hip:[.24,-.2,-.42],ads:[.06,-.13,-.32]});
  /* 전격포: 방전 침 3개 · 구리 코일 · 빛나는 방전구 · 전지 */
  g=new T.Group();
  box(.08,.1,.34,m1,0,0,.02,g);box(.084,.03,.2,m3,0,-.04,.04,g);
  for(q=0;q<3;q++)box(.012,.012,.36,m2,Math.cos(q*2.09+1.57)*.036,.01+Math.sin(q*2.09+1.57)*.036,-.33,g);
  for(q=0;q<4;q++){o=new T.Mesh(new T.TorusGeometry(.046,.011,6,14),q%2?m3:mcu);o.position.set(0,.01,-.2-q*.07);g.add(o)}
  core=new T.Mesh(new T.SphereGeometry(.028,10,8),ml);core.position.set(0,.01,-.53);g.add(core);
  mag=box(.06,.1,.09,m2,0,-.1,-.02,g);box(.064,.02,.094,ml,0,-.075,-.02,g);
  box(.03,.014,.26,m3,0,.056,.02,g);box(.012,.03,.012,m3,0,.075,-.1,g);box(.03,.012,.012,ma,0,.09,-.1,g);
  o=box(.05,.13,.06,m3,0,-.11,.16,g);o.rotation.x=-.32;box(.06,.1,.22,m1,0,-.015,.33,g);box(.068,.12,.03,m3,0,-.02,.45,g);
  box(.02,.03,.04,m3,0,-.065,.09,g);box(.084,.012,.14,ma,0,-.022,.02,g);
  lh=front(g,-.24);rear(g,.165);
  guns.push({g:g,mag:mag,my:-.1,lh:lh,core:core,fz:-.58,fy:.01,hip:[.23,-.22,-.44],ads:[.05,-.14,-.34]});
  /* ===== 현대 화기: 폴리머 몸통 · 피카티니 레일 · 광학 조준기 · 부가 장비 ===== */
  var mpo=PH(0x25252a,16),mto=MC(0x9c8a6a),mgl=new T.MeshBasicMaterial({color:0x8fd8c8,transparent:true,opacity:.3,depthWrite:false}),mrd=new T.MeshBasicMaterial({color:0xff5a4a}),mtu=new T.MeshPhongMaterial({color:0x2c2c32,shininess:20}),z;
  /* 속이 빈 관: 바깥 면만 그려 뒤에서 들여다보면 비쳐 보임. 테두리 고리로 두께를 표현 */
  function tube(r1,r2,len,y,z0,g){var c=new T.Mesh(new T.CylinderGeometry(r1,r2,len,16,1,true),mtu);c.rotation.x=Math.PI/2;c.position.set(0,y,z0);g.add(c);return c}
  function rim(r,y,z0,g){var c=new T.Mesh(new T.TorusGeometry(r,.0035,6,18),mtu);c.position.set(0,y,z0);g.add(c);return c}
  function prail(g,y,z0,z1,w){box(w||.032,.01,z1-z0,m3,0,y,(z0+z1)/2,g);for(z=z0+.012;z<z1-.004;z+=.024)box((w||.032)+.006,.008,.011,mpo,0,y+.008,z,g)} /* 톱니 레일 */
  function hguard(g,y,z0,z1,hw,hh,mat){box(hw*2,hh*2,z1-z0,mat,0,y,(z0+z1)/2,g); /* 핸드가드와 부착 홈 */
    for(z=z0+.03;z<z1-.03;z+=.06){box(.004,hh*.9,.034,mk,hw+.001,y,z,g);box(.004,hh*.9,.034,mk,-hw-.001,y,z,g);box(hw*1.1,.004,.034,mk,0,y-hh-.001,z,g)}}
  function holo(g,y,z){box(.046,.014,.075,mpo,0,y,z,g);box(.006,.046,.05,mpo,.022,y+.03,z-.008,g);box(.006,.046,.05,mpo,-.022,y+.03,z-.008,g);box(.05,.006,.05,mpo,0,y+.055,z-.008,g);
    box(.038,.04,.002,mgl,0,y+.03,z-.02,g);box(.005,.005,.002,mrd,0,y+.03,z-.018,g)}
  function rdot(g,y,z){tube(.022,.022,.08,y+.034,z,g);rim(.022,y+.034,z-.04,g);rim(.022,y+.034,z+.04,g);box(.03,.016,.04,mpo,0,y+.006,z,g);
    box(.012,.012,.012,m3,.03,y+.034,z,g);box(.034,.034,.002,mgl,0,y+.034,z-.03,g);box(.004,.004,.002,mrd,0,y+.034,z-.028,g)}
  function lscope(g,y,z,len){var c=y+.045;tube(.017,.017,len,c,z,g);tube(.024,.03,.09,c,z-len/2-.045,g);tube(.024,.017,.07,c,z+len/2+.035,g);rim(.03,c,z-len/2-.09,g);rim(.024,c,z+len/2+.07,g);
    box(.022,.022,.022,m2,0,y+.07,z,g);box(.022,.022,.022,m2,.03,c,z,g);box(.018,.03,.02,mpo,0,y+.018,z-.07,g);box(.018,.03,.02,mpo,0,y+.018,z+.07,g);
    box(.044,.0012,.001,mk,0,c,z+len/2+.02,g);box(.0012,.044,.001,mk,0,c,z+len/2+.02,g);box(.003,.006,.001,mrd,0,c-.004,z+len/2+.021,g)}
  function supp(g,y,z,len,r){cyl(r,r,len,mpo,y,z-len/2,g);cyl(r*1.07,r*1.07,.012,m3,y,z-.01,g);cyl(r*1.07,r*1.07,.012,m3,y,z-len+.01,g);for(q=1;q<4;q++)cyl(r*1.03,r*1.03,.004,m3,y,z-len*q/4,g)}
  function brake(g,y,z,r){cyl(r,r,.06,m3,y,z-.03,g);box(r*2.6,.01,.014,mk,0,y,z-.02,g);box(r*2.6,.01,.014,mk,0,y,z-.042,g)}
  function fgrip(g,y,z){box(.03,.012,.045,mpo,0,y,z,g);o=box(.032,.085,.036,mpo,0,y-.048,z,g);o.rotation.x=.12}
  function pgrip(g,y,z){o=box(.042,.11,.05,mpo,0,y-.06,z,g);o.rotation.x=-.3;box(.046,.014,.054,mk,0,y-.115,z+.018,g);box(.014,.02,.03,m3,0,y-.025,z-.06,g);box(.046,.008,.075,mpo,0,y-.042,z-.055,g)}
  function tstock(g,y,z){cyl(.017,.017,.2,m3,y+.012,z+.1,g);box(.04,.06,.12,mpo,0,y,z+.17,g);box(.044,.1,.03,mpo,0,y-.02,z+.24,g);box(.046,.104,.008,mk,0,y-.02,z+.258,g);box(.02,.03,.05,mpo,0,y-.045,z+.19,g)}
  function cmag(g,y,z,h,d,cv){var mg=new T.Group();mg.position.set(0,y,z);g.add(mg); /* 휜 탄창: 두 마디 · 골 · 바닥판 */
    o=box(.036,h*.55,d,mpo,0,-h*.27,0,mg);o.rotation.x=cv*.5;o=box(.036,h*.55,d,mpo,0,-h*.72,-cv*h*.3,mg);o.rotation.x=cv*1.5;
    o=box(.04,.014,d+.008,mk,0,-h*.98,-cv*h*.5,mg);o.rotation.x=cv*1.5;box(.038,.004,d*.7,mk,0,-h*.3,0,mg);box(.038,.004,d*.7,mk,0,-h*.5,-cv*h*.1,mg);return mg}
  function wlight(g,x,y,z){o=cyl(.014,.014,.06,mpo,y,z,g);o.position.x=x;o=cyl(.017,.017,.014,m3,y,z-.036,g);o.position.x=x;box(.02,.02,.002,ml,x,y,z-.044,g)}
  /* 카빈: 홀로 사이트 · 부착 홈 핸드가드 · 수직 손잡이 · 신축식 개머리판 */
  g=new T.Group();
  box(.05,.07,.22,m1,0,0,0,g);box(.046,.05,.18,mpo,0,-.05,.01,g);box(.05,.03,.05,m3,0,-.028,-.06,g);box(.03,.014,.03,m3,0,.03,.11,g);
  hguard(g,.004,-.44,-.11,.027,.03,m1);cyl(.011,.011,.18,m3,.004,-.52,g);brake(g,.004,-.6,.014);
  prail(g,.042,-.44,.1);holo(g,.05,.02);box(.012,.03,.012,m3,0,.062,-.4,g);box(.03,.012,.014,m3,0,.05,-.4,g);
  mag=cmag(g,-.07,-.06,.17,.058,.22);pgrip(g,-.06,.09);tstock(g,0,.1);fgrip(g,-.03,-.3);wlight(g,.036,.004,-.36);
  bolt=box(.012,.014,.04,m2,.028,.01,.02,g);box(.052,.004,.06,ma,0,.036,-.06,g);
  lh=front(g,-.3);rear(g,.115);
  guns.push({g:g,mag:mag,my:-.07,lh:lh,bolt:bolt,bz:.02,fz:-.66,fy:.004,hip:[.23,-.22,-.46],ads:[0,-.08,-.33]});
  /* 불펍 소총: 손잡이 뒤 탄창 · 일체형 몸통 · 운반 손잡이 겸 조준경 */
  g=new T.Group();
  box(.056,.085,.5,mpo,0,-.005,.1,g);box(.05,.05,.24,m1,0,0,-.26,g);box(.058,.02,.3,m3,0,.045,.12,g);
  cyl(.012,.012,.14,m3,.004,-.44,g);brake(g,.004,-.5,.015);
  box(.02,.03,.03,m3,0,.06,-.13,g);box(.02,.03,.03,m3,0,.06,.05,g);tube(.02,.02,.2,.092,-.04,g);tube(.022,.026,.04,.092,-.16,g);rim(.02,.092,.06,g);rim(.026,.092,-.18,g);box(.03,.0012,.001,mk,0,.092,.04,g);box(.0012,.03,.001,mk,0,.092,.04,g);box(.003,.006,.001,mrd,0,.089,.041,g);
  pgrip(g,-.05,-.04);box(.05,.008,.14,mpo,0,-.1,-.12,g);box(.03,.036,.09,mpo,0,-.05,-.24,g);
  mag=cmag(g,-.05,.18,.16,.06,.2);box(.06,.1,.03,mk,0,-.01,.36,g);box(.012,.004,.2,ma,.024,.058,.16,g);
  bolt=box(.012,.014,.04,m2,.03,.02,.14,g);
  lh=front(g,-.24);rear(g,-.015);
  guns.push({g:g,mag:mag,my:-.05,lh:lh,bolt:bolt,bz:.14,fz:-.54,fy:.004,hip:[.23,-.21,-.4],ads:[0,-.092,-.24]});
  /* 지정사수소총: 긴 총열 · 중배율 조준경 · 뼈대형 개머리판 · 접힌 양각대 */
  g=new T.Group();
  box(.052,.075,.26,m1,0,0,0,g);box(.048,.05,.2,mpo,0,-.052,.01,g);
  hguard(g,.004,-.5,-.13,.026,.028,mto);cyl(.012,.011,.26,m3,.004,-.62,g);brake(g,.004,-.74,.016);
  prail(g,.044,-.5,.12);lscope(g,.05,-.02,.2);
  mag=new T.Group();mag.position.set(0,-.07,-.06);g.add(mag);box(.036,.13,.07,mpo,0,-.065,0,mag);box(.04,.014,.076,mk,0,-.135,0,mag);box(.038,.004,.05,mk,0,-.05,0,mag);
  pgrip(g,-.06,.1);box(.03,.03,.24,m3,0,0,.25,g);box(.04,.11,.035,mpo,0,-.03,.38,g);box(.03,.02,.14,mpo,0,-.075,.3,g);box(.036,.024,.1,mto,0,.03,.28,g);
  o=box(.01,.01,.2,m3,.02,-.035,-.4,g);o=box(.01,.01,.2,m3,-.02,-.035,-.4,g);box(.05,.014,.02,m3,0,-.03,-.5,g);
  bolt=box(.012,.014,.05,m2,.03,.012,.02,g);
  lh=front(g,-.3);rear(g,.125);
  guns.push({g:g,mag:mag,my:-.07,lh:lh,bolt:bolt,bz:.02,fz:-.8,fy:.004,hip:[.23,-.22,-.46],ads:[0,-.095,-.22]});
  /* PDW: 손잡이 속 탄창 · 도트 사이트 · 철사형 개머리판 */
  g=new T.Group();
  box(.05,.085,.28,mpo,0,0,-.02,g);box(.046,.03,.1,m1,0,.03,-.18,g);cyl(.011,.011,.07,m3,.008,-.2,g);cyl(.016,.016,.03,m3,.008,-.24,g);
  prail(g,.047,-.15,.1);rdot(g,.052,0);
  o=box(.04,.12,.05,mpo,0,-.09,.06,g);o.rotation.x=-.12;mag=box(.03,.16,.04,m3,0,-.17,.07,g);mag.rotation.x=-.12;
  fgrip(g,-.045,-.12);box(.014,.02,.03,m3,0,-.065,0,g);box(.046,.008,.08,mpo,0,-.085,.005,g);
  box(.008,.008,.2,m3,.022,.02,.2,g);box(.008,.008,.2,m3,-.022,.02,.2,g);box(.055,.07,.014,mk,0,.005,.3,g);box(.004,.02,.08,ma,.026,.02,.06,g);
  bolt=box(.012,.012,.03,m2,.028,.02,.04,g);
  lh=front(g,-.12);rear(g,.045);
  guns.push({g:g,mag:mag,my:-.17,lh:lh,bolt:bolt,bz:.04,fz:-.26,fy:.008,hip:[.21,-.2,-.42],ads:[0,-.086,-.3]});
  /* 자동 산탄총: 굵은 총열 · 방열 덮개 · 상자 탄창 */
  g=new T.Group();
  box(.058,.085,.3,m1,0,0,0,g);box(.052,.05,.2,mpo,0,-.055,.02,g);cyl(.021,.021,.4,m3,.008,-.36,g);cyl(.026,.026,.05,m3,.008,-.57,g);
  box(.05,.03,.26,mpo,0,.012,-.3,g);for(q=0;q<5;q++)box(.054,.008,.02,mk,0,.03,-.2-q*.05,g);box(.046,.05,.24,mpo,0,-.03,-.3,g);
  prail(g,.047,-.12,.12);rdot(g,.052,.02);
  mag=new T.Group();mag.position.set(0,-.07,-.05);g.add(mag);box(.05,.17,.09,mpo,0,-.085,0,mag);box(.054,.014,.096,mk,0,-.175,0,mag);for(q=0;q<3;q++)box(.052,.004,.07,mk,0,-.04-q*.04,0,mag);
  pgrip(g,-.065,.11);tstock(g,0,.12);
  bolt=box(.014,.016,.05,m2,.032,.012,.02,g);
  lh=front(g,-.3);rear(g,.135);
  guns.push({g:g,mag:mag,my:-.07,lh:lh,bolt:bolt,bz:.02,fz:-.62,fy:.008,hip:[.23,-.22,-.45],ads:[0,-.086,-.33]});
  /* 기관권총: 연장 탄창 · 보정기 · 전방 손잡이 */
  g=new T.Group();
  bolt=new T.Group();bolt.position.set(0,.03,-.04);g.add(bolt);box(.04,.045,.2,m1,0,0,0,bolt);for(q=0;q<5;q++)box(.042,.03,.006,m3,0,0,.05+q*.012,bolt);
  box(.008,.014,.008,mrd,0,.03,-.09,bolt);box(.02,.014,.008,m3,0,.03,.09,bolt);box(.03,.012,.06,m3,.006,.01,-.02,bolt);
  box(.036,.03,.2,mpo,0,-.005,-.04,g);cyl(.012,.012,.05,m3,.03,-.16,g);box(.03,.036,.03,m3,0,.028,-.19,g);box(.03,.014,.09,mpo,0,-.028,-.1,g);
  o=box(.036,.11,.05,mpo,0,-.07,.04,g);o.rotation.x=-.18;mag=box(.028,.2,.036,m3,0,-.12,.05,g);mag.rotation.x=-.18;box(.016,.025,.04,m3,0,-.03,-.01,g);
  box(.03,.07,.03,mpo,0,-.07,-.1,g);
  lo=new T.Group();lo.position.set(-.03,-.03,0);g.add(lo);lh=front(lo,-.06);rear(g,.045);
  guns.push({g:g,mag:mag,my:-.12,lh:lh,bolt:bolt,bz:-.04,fz:-.24,fy:.03,hip:[.17,-.17,-.38],ads:[0,-.066,-.3]});
  /* 소음 권총: 소음기 · 높은 가늠자 · 조명 */
  g=new T.Group();
  bolt=new T.Group();bolt.position.set(0,.03,-.04);g.add(bolt);box(.04,.045,.2,mto,0,0,0,bolt);for(q=0;q<4;q++)box(.042,.03,.006,m3,0,0,.06+q*.012,bolt);
  box(.008,.022,.008,ma,0,.034,-.09,bolt);box(.022,.022,.008,m3,0,.034,.09,bolt);box(.03,.012,.05,m3,.006,.01,-.02,bolt);
  box(.036,.03,.19,mpo,0,-.005,-.04,g);supp(g,.03,-.14,.17,.02);box(.03,.012,.08,m3,0,-.025,-.09,g);wlight(g,0,-.045,-.09);
  o=box(.036,.11,.05,mpo,0,-.07,.04,g);o.rotation.x=-.18;mag=box(.03,.1,.04,m2,0,-.075,.042,g);mag.rotation.x=-.18;box(.016,.025,.04,m3,0,-.03,-.01,g);
  lo=new T.Group();lo.position.set(-.03,-.03,0);g.add(lo);lh=front(lo,.05);rear(g,.045);
  guns.push({g:g,mag:mag,my:-.075,lh:lh,bolt:bolt,bz:-.04,fz:-.33,fy:.03,hip:[.17,-.17,-.38],ads:[0,-.072,-.3]});
  /* 대물 저격총: 홈 가공 총열 · 대형 제퇴기 · 고배율 조준경 · 양각대 */
  g=new T.Group();
  box(.062,.09,.44,m1,0,0,.02,g);box(.056,.05,.3,m3,0,-.06,.04,g);cyl(.019,.016,.7,m3,.01,-.55,g);for(q=0;q<6;q++)cyl(.021,.021,.012,m2,.01,-.3-q*.07,g);
  box(.07,.04,.07,m3,0,.01,-.93,g);box(.09,.026,.02,mk,0,.01,-.915,g);box(.09,.026,.02,mk,0,.01,-.945,g);
  prail(g,.05,-.2,.2);lscope(g,.056,0,.26);
  mag=box(.046,.13,.13,m2,0,-.14,-.02,g);pgrip(g,-.07,.15);
  box(.03,.03,.26,m3,0,-.005,.36,g);box(.05,.13,.04,mpo,0,-.035,.5,g);box(.04,.03,.12,mpo,0,.035,.38,g);box(.012,.08,.012,m3,0,-.1,.44,g);
  o=box(.012,.22,.012,m3,.04,-.1,-.34,g);o.rotation.z=.3;o=box(.012,.22,.012,m3,-.04,-.1,-.34,g);o.rotation.z=-.3;box(.066,.012,.16,ma,0,-.03,.04,g);
  bolt=mkBolt(g,.05,.02,.12);
  lh=front(g,-.26);rear(g,.175);
  guns.push({g:g,mag:mag,my:-.14,lh:lh,sbolt:bolt,fz:-.98,fy:.01,hip:[.24,-.23,-.44],ads:[0,-.131,-.28]});
  /* 떨어지는 탄창 */
  for(q=0;q<3;q++){o=box(.044,.17,.075,m2,0,0,0,gScene);o.visible=false;DMAG.push({m:o,l:0,vx:0,vy:0,vr:0})}
  var ft=tex(function(g){var r=g.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,'#fff');r.addColorStop(.25,'#ffe7b8');r.addColorStop(.6,'rgba(255,170,80,.35)');r.addColorStop(1,'rgba(255,140,60,0)');
    g.fillStyle=r;g.fillRect(0,0,128,128);g.strokeStyle='rgba(255,240,210,.9)';g.lineWidth=5;
    for(var q=0;q<4;q++){g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.cos(q*1.57+.4)*60,64+Math.sin(q*1.57+.4)*60);g.stroke()}});
  var fm=new T.MeshBasicMaterial({map:ft,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
  flash=new T.Group();
  flash.add(new T.Mesh(new T.PlaneGeometry(.26,.26),fm));
  o=new T.Mesh(new T.PlaneGeometry(.34,.12),fm);o.rotation.y=Math.PI/2;flash.add(o);
  o=new T.Mesh(new T.PlaneGeometry(.34,.12),fm);o.rotation.set(0,Math.PI/2,Math.PI/2);flash.add(o);
  flash.visible=false;flash.userData.hand=1;
  for(q=0;q<guns.length;q++)gScene.add(guns[q].g);
})();
/* 바닥에 놓인 무기: 1인칭 모델에서 손과 총구 화염을 뺀 복제본 */
function gunProp(n){var c=guns[n].g.clone(true),rm=[],q;c.traverse(function(o){if(o.userData.hand)rm.push(o)});for(q=0;q<rm.length;q++)if(rm[q].parent)rm[q].parent.remove(rm[q]);
  c.traverse(function(o){o.visible=true});c.position.set(0,0,0);c.rotation.set(0,0,0);return c}
function showGun(n){CUR=n;for(var q=0;q<guns.length;q++)guns[q].g.visible=q===n;guns[n].g.add(flash);flash.position.set(0,guns[n].fy,guns[n].fz);hudC=''}
var CASE=[],caseI=0,caseP=0,shotN=0,flameN=0,kickY=0,melA=0,afT=0,afOn=false,
    gz=0,gzV=0,gp=0,gpV=0,gyw=0,gyV=0,gr=0,grV=0,gy=0,gyyV=0,swX=0,swY=0,lyaw=0,lpit=0,relA=0;
function eject(G){var cs=CASE[caseI];caseI=(caseI+1)%CASE.length;cs.m.position.set(G.g.position.x+.05,G.g.position.y+.04,G.g.position.z+.02);cs.m.visible=true;cs.m.scale.setScalar(WP[CUR].pel>1?1.8:WP[CUR].at==='h'?1.5:1);
  cs.vx=.9+Math.random()*.5;cs.vy=.9+Math.random()*.4;cs.vz=.2+Math.random()*.3;cs.l=.45}
(function(){var m=new T.MeshLambertMaterial({color:0xd9b25a});for(var q=0;q<5;q++){var o=box(.012,.012,.034,m,0,0,0,gScene);o.visible=false;CASE.push({m:o,l:0,vx:0,vy:0,vz:0})}})();
