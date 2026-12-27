/* ================= 딥 섹터: 보스 3종 (0.9.2) ================= */
/* 워든   방패를 든 진압 지휘관. 정면은 거의 막힘. 돌진을 피하면 1.7초 동안 빈틈
   몰     땅속으로 다니는 굴착기. 솟구칠 자리에 예고 원. 올라와 있는 동안만 맞음. 뒤쪽 배기구가 약점
   사이렌 떠 있는 공명 포탑. 공명파(점프나 엄폐로 회피) → 회전 음파 광선(엄폐) → 비명 충전(충전 중에 몰아치면 끊김) */
BT.warden={n:'진압 지휘관 워든',col:0x3f4a5a,vest:0x262c36,sc:1.9,w:1.05,hp:2700,spd:1,rng:40,r:.7,fam:'sec',geo:'shield',boss:1,tac:'b4',snd:'e_sg'};
BT.mole={n:'굴착기 몰',col:0x7a6238,sc:1,w:1,hp:2900,spd:1,rng:30,r:1.2,boss:1,tac:'b5',hr:2.6,snd:'e_can'};
BT.siren={n:'공명 포탑 사이렌',col:0x5a4a72,sc:1,w:1,hp:2500,spd:1,rng:60,r:.9,fly:1,boss:1,tac:'b6',hr:2.4,snd:'e_mg'};
/* 단계 전환 연출: 충격 고리 · 흔들림 · 포효 */
function bossPhase(b,txt){ringFx(b.x,b.y,b.z,0xc9a9ee,18,.7);ringFx(b.x,b.y,b.z,0xffffff,9,.4);if(!RM)shake=Math.max(shake,.9);sRoar();note(txt);b.im=Math.max(b.im,.8)}
function bossSummon(b,tp,n){var sp0=Z.def.spawn.filter(function(c){return c[2]===0}),q,c,o;for(q=0;q<n&&sp0.length&&bots.length<20;q++){c=sp0.splice(Math.random()*sp0.length|0,1)[0];o=addBot(tp,c,1+.07*(Z.d-1));o.im=.5;spawnFix(o,b.x,b.z)}}
/* ---------- 워든 ---------- */
function wardTick(b,dt,d){
  var rot=Math.atan2(P.x-b.x,P.z-b.z),p2=b.hp<b.mhp*.5,p3=b.hp<b.mhp*.25,see,q;
  if(b.st2===undefined){b.st2=0;b.t=2.2;b.stg=0;b.sl=0;b.cd=1.2;b.n=0}
  b.vt-=dt;if(b.vt<=0){b.vt=.12;b.vs=los(b.x,b.y+2.4,b.z,P.x,P.y+EYE-.12,P.z)}see=b.vs;b.cd-=dt;b.sl-=dt;
  if(p2&&!b.p2){b.p2=1;bossPhase(b,'워든 2단계 · 방패병 호출');bossSummon(b,'riot',2)}
  if(p3&&!b.p3){b.p3=1;bossPhase(b,'워든 3단계 · 돌입조 호출');bossSummon(b,'breach',2)}
  if(b.stg>0){b.stg-=dt;b.kn=1;b.aim=0;if(b.stg<=0){b.kn=0;b.t=.8;note('워든 자세 회복')}return false} /* 빈틈: 방패가 내려가 있음 */
  if(b.st2===0){ /* 방패를 들고 접근 · 산탄 사격 */
    tacTurn(b,rot,dt,2.6);b.aim=1;if(d>5.5||!see)tacFlow(b,dist,p2?3.3:2.7,dt,1);
    if(see&&d<18&&b.cd<=0){b.cd=p2?1.1:1.5;b.fl=.08;sBot(b);if(botShot(b,Math.max(.25,.62-d*.02),10+Math.min(6,Z.d*.25),d))return true}
    b.t-=dt;if(b.t<=0){b.n++;
      if(d<7&&b.sl<=0){b.st2=2;b.t=.75;b.sl=4;ringFx(b.x,b.y,b.z,0xffd9a0,5,.75);note('워든 내려찍기 · 점프로 회피')}
      else if(see&&d<30){b.st2=1;b.t=p2?.65:.9;b.dx=Math.sin(rot);b.dz=Math.cos(rot);b.rot=rot;sCharge(b,b.t);note('워든 돌진 · 옆으로 회피');for(q=1;q<5;q++)ringFx(b.x+b.dx*q*3.4,b.y,b.z+b.dz*q*3.4,0xff8a78,2.2,b.t)}
      else b.t=.8}}
  else if(b.st2===1){ /* 돌진: 예고 뒤 곧게 달림 */
    if(b.t>0){b.t-=dt;b.aim=1;if(b.t<=0){b.dash=.72;b.dh=0;sDash(b)}}
    else{b.dash-=dt;move(b,b.dx*21*dt,b.dz*21*dt,b.r);b.ph+=dt*26;if(Math.random()<dt*30)puff(b.x,b.y+.3,b.z,1,2,.6,.58,.56,.5);
      if(!b.dh&&d<2.4&&Math.abs(P.y-b.y)<2.2){b.dh=1;if(!RM)shake=Math.max(shake,.9);move(P,b.dx*2.6,b.dz*2.6,.35);P.vy=Math.max(P.vy,4.5);hitBy='워든 돌진';if(hurtT(32+Math.min(10,Z.d*.4),b.x,b.z))return true}
      if(b.dash<=0){b.st2=0;b.t=p2?1.5:2.1;b.stg=b.dh?.7:1.7;if(!b.dh)note('워든 빈틈 · 지금 공격')}}}
  else{ /* 내려찍기: 주변 6.5m 충격파 */
    b.t-=dt;b.kn=1;if(b.t<=0){b.kn=0;b.st2=0;b.t=p2?1.4:2;ringFx(b.x,b.y,b.z,0xffd9a0,14,.5);if(!RM)shake=Math.max(shake,.9);nz(.4,.5,'lowpass',400,60,{rev:.6});nz(.5,.4,'lowpass',160,40,{br:1});
      if(d<6.5&&P.vy===0&&Math.abs(P.y-b.y)<1.6){hitBy='워든 충격파';if(hurtT(22+Math.min(8,Z.d*.3),b.x,b.z))return true}
      if(p2&&!b.sl2){b.sl2=1;b.st2=2;b.t=.6;ringFx(b.x,b.y,b.z,0xffd9a0,5,.6)}else b.sl2=0}}
  return false;
}
/* ---------- 몰 ---------- */
function moleTick(b,dt,d){
  var rot=Math.atan2(P.x-b.x,P.z-b.z),p2=b.hp<b.mhp*.5,q,o,a;
  if(b.st2===undefined){b.st2=3;b.t=1;b.bur=0;b.k=0;b.cd=1;b.rb=0}
  if(p2&&!b.p2){b.p2=1;bossPhase(b,'몰 2단계 · 연속 굴착')}
  b.cd-=dt;
  if(b.st2===0){ /* 땅속 이동: 흙먼지가 따라옴 */
    b.im=.25;b.bur=1;tacFlow(b,dist,p2?7.5:6.2,dt,1);b.t-=dt;if(Math.random()<dt*26)puff(b.x+(Math.random()-.5)*1.4,.1,b.z+(Math.random()-.5)*1.4,1,1.6,.55,.46,.36,.7,0,1.4,0);
    b.rb-=dt;if(b.rb<=0){b.rb=.34;o=sp(b.x,b.z,.4);nz(.3,.22*Math.min(1,o.att*2.4),'lowpass',160,60,{pan:o.pan,br:1})}
    if(b.t<=0||d<2.6){b.st2=1;b.t=p2?.7:.9;b.tx=P.x;b.tz=P.z;b.ty=P.y;b.wr=ring(b.tx,b.ty,b.tz,1.15);sAir(b.tx,b.tz,0);note('몰 굴착 · 원 밖으로 이동')}}
  else if(b.st2===1){ /* 솟구침 예고 */
    b.im=.25;b.bur=1;b.t-=dt;if(Math.random()<dt*40)puff(b.tx+(Math.random()-.5)*4,.1,b.tz+(Math.random()-.5)*4,1,2,.55,.46,.36,.6,0,2,0);
    if(b.t<=0){if(b.wr)b.wr.visible=false;b.x=b.tx;b.z=b.tz;b.y=floorAt(b.x,b.z,b.ty+.4);if(b.y>50)b.y=b.ty;b.px=undefined;spawnFix(b);b.bur=0;b.rot=rot;
      chunks(b.x,b.y+.5,b.z,26,0x7d6a52,9);puff(b.x,b.y+1,b.z,40,6,.55,.46,.36,1.2);ringFx(b.x,b.y,b.z,0xd3bba3,10,.5);if(!RM)shake=Math.max(shake,1);o=sp(b.x,b.z,.8);nz(.6,.55*Math.min(1,o.att*2.4),'lowpass',600,60,o);tone('sine',70,30,.5,.4*Math.min(1,o.att*2.4),{pan:o.pan});
      if(Math.hypot(P.x-b.x,P.z-b.z)<3.6&&Math.abs(P.y-b.y)<2.4){P.vy=Math.max(P.vy,6.5);hitBy='몰 굴착';if(hurtT(30+Math.min(10,Z.d*.4),b.x,b.z))return true}
      if(p2&&bots.length<16)for(q=0;q<3;q++){o=addBot('hatch',[Math.floor(b.x/CS),Math.floor(b.z/CS),0],1+.07*(Z.d-1));o.x=b.x+Math.cos(q*2.1)*1.6;o.z=b.z+Math.sin(q*2.1)*1.6;o.im=.4;o.idle=0;spawnFix(o,b.x,b.z)}
      b.k++;if(p2&&b.k%2===1){b.st2=3;b.t=.9}else{b.st2=2;b.t=p2?3.8:4.8;b.cd=.8}}}
  else if(b.st2===2){ /* 지상: 드릴 돌진과 파편 투척 */
    tacTurn(b,rot,dt,1.7);b.t-=dt;
    if(d<2.3&&Math.abs(P.y-b.y)<2.6){move(P,(P.x-b.x)/d*(2.3-d),(P.z-b.z)/d*(2.3-d),.35);P.px=undefined} /* 차체와 겹치지 않게 밀어냄 */
    if(b.dash>0){b.dash-=dt;move(b,b.dx*13*dt,b.dz*13*dt,b.r);if(!b.dh&&d<2.9&&Math.abs(P.y-b.y)<2.2){b.dh=1;if(!RM)shake=Math.max(shake,.6);hitBy='몰 드릴';if(hurtT(22+Math.min(8,Z.d*.3),b.x,b.z))return true}}
    else if(b.cd<=0){a=rot-b.rot;while(a>Math.PI)a-=6.2832;while(a<-Math.PI)a+=6.2832;
      if(d<6.5&&Math.abs(a)<.5){b.cd=1.9;b.dash=.42;b.dh=0;b.dx=Math.sin(b.rot);b.dz=Math.cos(b.rot);sDash(b)}
      else{b.cd=1.5;lob(b);if(p2)lob(b)}}
    if(b.t<=0&&b.dash<=0){b.st2=3;b.t=.9;note('몰 잠행')}}
  else{ /* 파고듦 */
    b.t-=dt;b.bur=Math.min(1,1-b.t/.9);if(Math.random()<dt*30)puff(b.x+(Math.random()-.5)*2,.2,b.z+(Math.random()-.5)*2,1,2,.55,.46,.36,.6,0,1.6,0);
    if(b.t<=0){b.st2=0;b.t=p2?2:2.8;b.bur=1;b.rb=0}}
  return false;
}
/* ---------- 사이렌 ---------- */
function sirenTick(b,dt,d){
  var p2=b.hp<b.mhp*.5,c=Z.def.center,cx=(c[0]+.5)*CS,cz=(c[1]+.5)*CS,see,q,o,a,w,r;
  if(b.st2===undefined){b.st2=0;b.t=2;b.k=0;b.wv=[0,0,0];b.stg=0;b.ba=0;b.bm=0;b.scr=0;b.y=3.1;b.hp0=b.hp;b.or=Math.random()*6.28}
  b.vt-=dt;if(b.vt<=0){b.vt=.12;b.vs=los(b.x,b.y,b.z,P.x,P.y+EYE-.12,P.z)}see=b.vs;b.ph+=dt*20;b.vy=0;
  if(p2&&!b.p2){b.p2=1;bossPhase(b,'사이렌 2단계 · 공명 증폭')}
  /* 구역 가운데 둘레를 천천히 돎 */
  b.or+=dt*.22;a=cx+Math.cos(b.or)*4.5;w=cz+Math.sin(b.or)*4.5;q=Math.hypot(a-b.x,w-b.z)||1;r=Math.min(q,2.2*dt);if(!solid(b.x+(a-b.x)/q*r,b.y,b.z+(w-b.z)/q*r)){b.x+=(a-b.x)/q*r;b.z+=(w-b.z)/q*r}
  b.y+=Math.max(-2*dt,Math.min(2*dt,(b.stg>0?1.5:3.1)-b.y));b.rot=Math.atan2(P.x-b.x,P.z-b.z);
  /* 공명파: 바닥을 따라 퍼지는 고리. 뛰어넘거나 엄폐물 뒤에 있으면 맞지 않음 */
  for(q=0;q<3;q++)if(b.wv[q]>0){w=b.wv[q];b.wv[q]+=dt*9;
    if(w<d&&b.wv[q]>=d&&P.vy===0&&P.y<1.2&&los(b.x,.7,b.z,P.x,P.y+.7,P.z)){hitBy='사이렌 공명파';if(hurtT(16+Math.min(8,Z.d*.3),b.x,b.z))return true}
    if(b.wv[q]>30)b.wv[q]=0}
  if(b.stg>0){b.stg-=dt;b.bm=0;if(b.stg<=0){b.t=1;note('사이렌 재가동')}return false}
  if(b.bm>0){ /* 회전 음파 광선 */
    b.bm-=dt;b.ba+=dt*(p2?1.25:.9)*b.sd;a=Math.atan2(P.x-b.x,P.z-b.z)-b.ba;while(a>Math.PI)a-=6.2832;while(a<-Math.PI)a+=6.2832;
    b.bd=(b.bd||0)-dt;if(b.bd<=0&&Math.abs(a)<Math.atan(.9/Math.max(1.5,d))&&d<32&&los(b.x,b.y-.4,b.z,P.x,P.y+.95-.4*P.ch,P.z)){b.bd=.2;hitBy='사이렌 음파 광선';if(hurtT(9+Math.min(5,Z.d*.2),b.x,b.z))return true}
    if(b.bm<=0){b.st2=0;b.t=1.2}return false}
  if(b.scr>0){ /* 비명 충전: 충전 중에 체력의 8%를 깎으면 끊김 */
    b.scr-=dt;if(b.hp0-b.hp>b.mhp*.08){b.scr=0;b.stg=3;note('비명 차단 · 사이렌 무방비');sBreak(b.x,b.z);ringFx(b.x,b.y,b.z,0x7fe0a0,8,.5);return false}
    if(b.scr<=0){ringFx(b.x,0,b.z,0xc9a9ee,30,.6);if(!RM)shake=Math.max(shake,1.1);nz(1,.4,'bandpass',1800,400,{q:1.2,rev:.7});tone('sawtooth',900,200,1,.2,{rev:.7});SUP=1;MARK=Math.max(MARK,6);
      if(bots.length<16)for(q=-1;q<2;q+=2){o=addBot('flyer',[Math.floor(b.x/CS),Math.floor(b.z/CS),0],1);o.x=b.x+q*1.8;o.z=b.z;o.y=b.y;spawnFix(o,b.x,b.z)}
      b.st2=0;b.t=1.6;if(see){hitBy='사이렌 비명';if(hurtT(14+Math.min(8,Z.d*.3),b.x,b.z))return true}}
    return false}
  b.t-=dt;
  if(b.t<=0){b.k++;q=b.k%5;
    if(q===4){b.scr=p2?1.7:2.1;b.hp0=b.hp;sCharge(b,b.scr);note('사이렌 비명 충전 · 집중 사격으로 차단')}
    else if(q===3){b.bm=p2?5.5:4.6;b.sd=Math.random()<.5?1:-1;b.ba=Math.atan2(P.x-b.x,P.z-b.z)-b.sd*1.2;b.bd=.4;sCharge(b,.5);note('음파 광선 · 엄폐물 뒤로')}
    else{for(a=0;a<3;a++)if(!b.wv[a]){b.wv[a]=.5;break}o=sp(b.x,b.z,.6);nz(.5,.3*Math.min(1,o.att*2.4),'bandpass',240,900,{q:1.5,pan:o.pan,a:.02});tone('sine',180,60,.5,.25*Math.min(1,o.att*2.4),{pan:o.pan});
      b.t=p2?1.5:2.2;if(p2&&!b.dbl){b.dbl=1;b.t=.5;b.k--}else b.dbl=0}}
  return false;
}
/* ---------- 모델 ---------- */
/* 몰: 낮은 궤도 차체 · 앞쪽 원뿔 드릴 · 뒤쪽 배기구(약점) */
function mkMole(){
  var mat=botMat(BT.mole.col,{sh:40}),md=mDk||(mDk=PM(0x2b2930)),mr=new T.MeshBasicMaterial({color:0x7a3a2a}),g=new T.Group(),u=new T.Group(),dr=new T.Group(),q,o;
  g.rotation.order='YXZ';g.add(u);
  o=box(2.2,1.1,3.2,mat,0,.95,0,u);o.castShadow=true;box(2.5,.5,3.4,md,-0,.38,0,u);box(.5,.76,3.5,md,-1.25,.38,0,u);box(.5,.76,3.5,md,1.25,.38,0,u);
  for(q=0;q<6;q++){box(.54,.06,.3,mat,-1.25,.78,-1.4+q*.56,u);box(.54,.06,.3,mat,1.25,.78,-1.4+q*.56,u)}
  o=box(1.6,.6,1.4,mat,0,1.7,-.5,u);o.castShadow=true;box(1.2,.2,.9,md,0,2.06,-.5,u);box(.6,.2,.06,mRed,0,1.76,.22,u);
  box(1.3,.7,.14,mr,0,1.05,-1.64,u);for(q=0;q<5;q++)box(1.36,.05,.18,md,0,.78+q*.14,-1.66,u); /* 배기구 */
  dr.position.set(0,.95,1.6);u.add(dr);o=new T.Mesh(gC(.02,.95,1.9,10),md);o.rotation.x=Math.PI/2;o.position.z=.95;o.castShadow=true;dr.add(o);
  for(q=0;q<4;q++){o=box(.1,1.5,.14,mat,0,0,.5+q*.34,dr);o.rotation.z=q*.8;o.scale.y=1-q*.2}o=new T.Mesh(gC(1,1,.3,12),mat);o.rotation.x=Math.PI/2;dr.add(o);
  var fl=box(.5,.5,.5,mFlash,0,1.9,.6,u);fl.visible=false;
  scene.add(g);return {g:g,u:u,dr:dr,rad:mr,fl:fl,sh:{visible:false},mat:mat,lz:null,cus:10,gm:mr};
}
/* 사이렌: 떠 있는 중심핵 · 스피커 접시 3개 · 고리. 공명파 고리 3개와 광선은 따로 둠 */
function mkSiren(){
  var mat=botMat(BT.siren.col,{sh:60}),md=mDk||(mDk=PM(0x2b2930)),mw=new T.MeshBasicMaterial({color:0xc9a9ee,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide}),g=new T.Group(),u=new T.Group(),sp3=new T.Group(),wv=[],q,o,a;
  g.rotation.order='YXZ';g.add(u);u.add(sp3);
  o=new T.Mesh(gS(.9,14,10),mat);o.castShadow=true;u.add(o);var core=new T.Mesh(gS(.5,12,10),mCore);core.position.z=.62;u.add(core);
  o=new T.Mesh(gT(1.35,.07,8,24),md);o.rotation.x=Math.PI/2;u.add(o);o=new T.Mesh(gC(.5,.2,.9,10),md);o.position.y=-1.1;u.add(o);o=new T.Mesh(gC(.3,.5,.5,10),md);o.position.y=1;u.add(o);
  for(q=0;q<3;q++){a=q*2.094;o=new T.Mesh(gC(.62,.2,.5,12,1,true),mat);o.material.side=T.DoubleSide;o.rotation.z=Math.PI/2;o.rotation.y=-a;o.position.set(Math.cos(a)*1.7,0,Math.sin(a)*1.7);sp3.add(o);box(.5,.1,.1,md,Math.cos(a)*1.2,0,Math.sin(a)*1.2,sp3).rotation.y=-a}
  for(q=0;q<3;q++){o=new T.Mesh(GEO.swv||(GEO.swv=new T.RingGeometry(.93,1,48)),mw);o.rotation.x=-Math.PI/2;o.visible=false;o.frustumCulled=false;scene.add(o);wv.push(o)}
  var fl=box(.4,.4,.4,mFlash,0,0,1.1,u);fl.visible=false;
  var lz=new T.Mesh(trG,mBeam);lz.visible=false;lz.frustumCulled=false;scene.add(lz);
  scene.add(g);return {g:g,u:u,sp3:sp3,core:core,wv:wv,fl:fl,sh:{visible:false},mat:mat,lz:lz,cus:9,gm:mw};
}
/* 1인칭 화면 갱신에서 부름 */
function boss2View(b,m){
  var q,r;
  if(m.cus===10){m.u.position.y=-b.bur*2.6;m.u.visible=b.bur<.97;m.dr.rotation.z+=(b.st2===2||b.st2===3?.5:.12);m.rad.color.setHex(b.st2===2?((tNow*6|0)%2?0xffc070:0xff7a3a):0x7a3a2a);m.fl.visible=b.fl>0;m.u.rotation.x=b.dash>0?-.12:0}
  else{m.u.position.y=Math.sin(tNow*1.7)*.1;m.sp3.rotation.y=tNow*(b.bm>0?4:b.scr>0?9:1.2);m.core.scale.setScalar(b.scr>0?1+(1-b.scr/2.1)*.8+Math.sin(tNow*30)*.08:b.stg>0?.6:1+Math.sin(tNow*3)*.06);m.g.rotation.z=b.stg>0?.25:0;m.fl.visible=b.fl>0;
    for(q=0;q<3;q++){r=b.wv?b.wv[q]:0;m.wv[q].visible=r>0;if(r>0){m.wv[q].position.set(b.x,.12,b.z);m.wv[q].scale.set(r,r,1)}}
    if(b.bm>0)beam(m.lz,b.x,b.y-.4,b.z,b.x+Math.sin(b.ba)*32,1,b.z+Math.cos(b.ba)*32,4+Math.sin(tNow*40)*1.2);else m.lz.visible=false}
}
