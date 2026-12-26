/* ================= 딥 섹터: 함정 · 변이 구역 ================= */
/* 함정은 구역의 장치 자리(stages[n].slots)에 놓인다. 적에게도 똑같이 통한다.
   laser 레이저 경보선: 걸리면 경보와 증원. 뛰어넘거나 발신기를 쏴서 끔
   gas   가스 누출: 3초 주기로 뿜는 구름. 밸브를 쏘면 멈춤
   shock 전기 바닥: 예고 불꽃 뒤 1.1초 통전. 뛰어 있으면 맞지 않음
   flame 화염 분사구: 밟으면 0.4초 뒤 1.5초 분사
   cam   감시 카메라: 0.9초 넘게 비치면 포착. 머리를 쏘면 꺼짐
   drop  낙하 화물: 밑을 지나면 떨어짐. 쏴서 미리 떨어뜨릴 수 있고, 떨어진 상자는 엄폐물이 됨 */
var TRN={laser:'레이저 경보선',gas:'가스 누출',shock:'전기 바닥',flame:'화염 분사구',cam:'감시 카메라',drop:'낙하 화물'},
    TRTH={depot:['drop','laser','cam','flame'],mach:['flame','shock','gas','laser'],hatch:['gas','shock','laser','drop'],dark:['laser','cam','shock','gas'],yard:['cam','drop','laser','flame']},
    /* 변이 구역: [이름, 보상 등급, 설명] */
    MUT={dark:['정전',2,'조명이 꺼짐'],swarm:['증원',2,'적 40% 증가'],elite:['정예 순찰',3,'정예 다수'],armor:['중장갑',2,'적 체력 35% 증가'],fast:['속공',2,'적이 빠름'],
         mine:['지뢰밭',1,'지뢰 추가'],haz:['위험 구역',1,'함정 추가'],hunt:['사냥꾼',3,'들어서자마자 발각'],jam:['통신 교란',1,'미니맵 불통']},
    MUTK=['dark','swarm','elite','armor','fast','mine','haz','hunt','jam'],mJam=null;
/* 섹터를 만들 때 함정과 변이를 정함 */
function hazPlan(n,def,R,thk){
  var pool=TRTH[thk]||TRTH.depot,pm=n===1?0:Math.min(.4,.1+n*.05); /* 변이 확률: 2섹터 20% → 6섹터부터 40% */
  def.stages.forEach(function(s){var k,c,t,q,nt;if(s.kind==='boss')return;
    if(R()<pm&&!(n<=2&&s.id===1)){k=MUTK[R()*MUTK.length|0];if(k==='dark'&&thk==='dark')k='swarm';s.mut=k}
    nt=(n===1?(s.id===1?0:R()<.4?1:0):(R()<Math.min(.8,.45+n*.05)?1:0)+(R()<.12?1:0))+(s.mut==='haz'?2:0); /* 구역마다 0~2개, 섹터 평균 5개 안팎 */
    for(q=0;q<nt&&s.slots.length;q++){c=s.slots.shift();t=pool[R()*pool.length|0];def.objs.push({k:'trap',e:t,x:c[0],z:c[1],st:s.id,r:R()<.5?1:0})}
    if(s.mut==='mine')for(q=0;q<4;q++){c=s.spawn[R()*s.spawn.length|0];if(c[2]===0&&Math.abs(c[0]-s.start[0])+Math.abs(c[1]-s.start[1])>5&&!def.objs.some(function(o){return o.x===c[0]&&o.z===c[1]}))def.objs.push({k:'mine',x:c[0],z:c[1],st:s.id})}});
}
function trapBuild(d,ob,g,x,z){
  var mdk=mDk,e=d.e,o,q,c,ax=d.r?0:1,az=1-ax,m;ob.e=e;ob.ax=ax;ob.t=Math.random()*4;ob.on=0;ob.ph=0;
  function em(col,op){m=new T.MeshBasicMaterial({color:col,transparent:op<1,opacity:op,depthWrite:op>=1});svTx.push(m);return m}
  function hit(x0,z0,x1,z1,b,h,hp){c=addCov(x0,z0,x1,z1,b,h,4);c.hp=hp;c.obj=ob;return c}
  if(e==='laser'){ob.em=em(0xff3a2a,.75);for(q=-1;q<2;q+=2){box(.16,.7,.16,mdk,ax*q*1.42,.35,az*q*1.42,g);box(.1,.1,.1,ob.em,ax*q*1.42,.55,az*q*1.42,g)}
    o=box(ax?2.84:.03,.03,ax?.03:2.84,ob.em,0,.55,0,g);ob.bm=o;ob.cov=hit(x-ax*1.42-.16,z-az*1.42-.16,x-ax*1.42+.16,z-az*1.42+.16,0,.75,25);ob.cv2=hit(x+ax*1.42-.16,z+az*1.42-.16,x+ax*1.42+.16,z+az*1.42+.16,0,.75,25)}
  else if(e==='gas'){o=new T.Mesh(gC(.16,.16,1.1,10),lmat(0x5d6a52));o.position.y=.55;g.add(o);o=new T.Mesh(gC(.22,.22,.1,10),mdk);o.position.y=1.1;g.add(o);
    o=new T.Mesh(GEO.vlv||(GEO.vlv=new T.TorusGeometry(.2,.035,6,14)),lmat(0xb0382e));o.position.set(0,.8,.2);g.add(o);box(.3,.06,.3,mdk,0,.03,0,g);ob.cov=hit(x-.24,z-.24,x+.24,z+.24,0,1.2,45)}
  else if(e==='shock'){box(2.6,.04,2.6,mdk,0,.02,0,g);ob.em=em(0x35506a,1);for(q=-2;q<3;q++){box(2.4,.02,.05,ob.em,0,.045,q*.55,g);box(.05,.02,2.4,ob.em,q*.55,.045,0,g)}box(.3,.3,.3,lmat(0x4a4f57),1.15,.15,1.15,g)}
  else if(e==='flame'){box(2.4,.05,2.4,lmat(0x4a4038),0,.025,0,g);ob.em=em(0x6a4a2a,1);box(1.2,.02,1.2,ob.em,0,.06,0,g);
    for(q=0;q<4;q++){o=new T.Mesh(gC(.09,.12,.3,8),mdk);o.position.set(q&1?1.05:-1.05,.15,q&2?1.05:-1.05);g.add(o)}}
  else if(e==='cam'){box(.12,2.7,.12,mdk,0,1.35,0,g);box(.3,.05,.3,mdk,0,.025,0,g);ob.hd=new T.Group();ob.hd.position.y=2.6;g.add(ob.hd);box(.26,.2,.44,lmat(0x4a4f57),0,0,.16,ob.hd);
    ob.em=em(0x7fe0a0,1);box(.1,.1,.03,ob.em,0,0,.39,ob.hd);ob.cn=new T.Mesh(GEO.cne||(GEO.cne=camCone()),em(0x7fe0a0,.1));ob.cn.material.side=T.DoubleSide;ob.cn.position.y=-2.55;ob.hd.add(ob.cn);
    ob.cov=hit(x-.3,z-.3,x+.3,z+.3,2.3,.6,35);ob.a0=d.r?Math.PI/2:0;ob.see=0;ob.cd=0}
  else{ob.cr=new T.Group();ob.cr.position.y=4.4;g.add(ob.cr);o=sh(new T.Mesh(GEO.crB||(GEO.crB=cbox(1,1.2,1)),SKIN[MDEF.skin||'city'].crate===1?mCont:mCrate),true,true);o.scale.set(1.5,1,1.5);ob.cr.add(o);
    box(.05,1.2,.05,mdk,0,1.2,0,ob.cr);box(1.7,.06,.1,lmat(0x8a8f98),0,.62,0,ob.cr);box(.1,.06,1.7,lmat(0x8a8f98),0,.62,0,ob.cr);ob.cov=hit(x-.75,z-.75,x+.75,z+.75,3.8,1.4,30);ob.fall=0}
}
function camCone(){var g=new T.BufferGeometry(),p=[0,0,0],q,a,n=10,R=13,H=.42;for(q=0;q<=n;q++){a=-H+2*H*q/n;p.push(Math.sin(a)*R,0,Math.cos(a)*R)}var ix=[];for(q=1;q<=n;q++)ix.push(0,q,q+1);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);return g}
/* 함정 피해: 플레이어와 지상의 적 모두 */
function trapHurt(x,z,r,dmg,name,burn){
  var q,b,l=bots.slice(),dead=false;
  for(q=0;q<l.length;q++){b=l[q];if(b.die>0||b.boss||b.fly||BT[b.tp].stat||Math.hypot(b.x-x,b.z-z)>r)continue;if(burn)b.burn=Math.max(b.burn||0,1.5);KW='함정';dmgBot(b,dmg*2.2,b.x,b.y+1,b.z,false,1,true)}
  if(Math.hypot(P.x-x,P.z-z)<r&&P.y<2.4){hitBy=name;dead=hurtP(dmg,x,z)}
  return dead;
}
function trapNear(o,r){var q,b;if(Math.hypot(P.x-o.x,P.z-o.z)<r&&P.y<1.2)return true;for(q=0;q<bots.length;q++){b=bots[q];if(b.die<=0&&!b.fly&&!b.boss&&!BT[b.tp].stat&&!b.idle&&Math.hypot(b.x-o.x,b.z-o.z)<r)return true}return false}
/* 쏘거나 터뜨려 무력화 */
function trapBreak(o){
  var e=o.e,o2=sp(o.x,o.z,.5),a=Math.min(1,o2.att*2.4);
  if(e==='drop'){if(!o.fall){o.fall=.01;o.cov.dead=1}return}
  if(o.used)return;o.used=1;if(o.cov)o.cov.dead=1;if(o.cv2)o.cv2.dead=1;
  puff(o.x,e==='cam'?2.6:.6,o.z,12,3,1,.8,.5,.4);clack(0,1400,.2*a,3);nz(.2,.2*a,'bandpass',2400,500,{q:1.5,pan:o2.pan});
  if(e==='laser'){o.bm.visible=false;o.em.color.setHex(0x3a2422)}else if(e==='cam'){o.cn.visible=false;o.em.color.setHex(0x2a2c30);o.hd.rotation.x=.5}
  note(TRN[e]+' 무력화');ST.bonus+=2;
}
function trapAlarm(o,txt){
  var o2=sp(o.x,o.z,.6),a=Math.min(1,o2.att*2.4),q;for(q=0;q<3;q++){nz(.3,.2*a,'bandpass',900,1900,{q:3,pan:o2.pan,d:q*.34,a:.05});tone('sawtooth',300,520,.3,.07*a,{pan:o2.pan,d:q*.34,a:.05})}
  svNoise(70);MARK=Math.max(MARK,8);note(txt);if(Z.clear||bots.length<6)obReinf(o.st,-1);
}
/* 매 틱. 반환값 true = 플레이어 사망 */
function trapTick(o,dt){
  var e=o.e,dx=P.x-o.x,dz=P.z-o.z,d=Math.hypot(dx,dz),ph,al,ac,a,c;
  if(d>46||o.used&&e!=='drop')return false;
  if(e==='laser'){o.em.opacity=.55+Math.sin(tNow*9+o.t)*.2;al=o.ax?dx:dz;ac=o.ax?dz:dx;
    if(Math.abs(al)<1.36&&Math.abs(ac)<.28&&P.y<.42){o.used=1;o.bm.visible=false;o.cov.dead=o.cv2.dead=1;o.em.color.setHex(0x3a2422);trapAlarm(o,'레이저 경보 · 증원 접근')}}
  else if(e==='gas'){o.t+=dt;ph=o.t%6;if(ph<3.2){if(!o.on){o.on=1;sSteam(o.x,o.z)}if(Math.random()<dt*22)puff(o.x+(Math.random()-.5)*3.6,.4+Math.random()*1.4,o.z+(Math.random()-.5)*3.6,1,.5,.55,.78,.4,1.4,0,.5,0);
      o.dm=(o.dm||0)+dt;if(o.dm>.5){o.dm=0;if(trapHurt(o.x,o.z,2.8,5,'가스 누출'))return true}}else o.on=0}
  else if(e==='shock'){o.t+=dt;ph=o.t%4;a=ph>2.2&&ph<2.8?1:ph>=2.8&&ph<3.9?2:0;
    if(a!==o.on){o.on=a;o.em.color.setHex(a===2?0xbfe8ff:a===1?0xf0cc55:0x35506a);if(a===2&&d<30){c=sp(o.x,o.z,.4);nz(1.1,.16*Math.min(1,c.att*2.4),'bandpass',3200,5200,{q:2,pan:c.pan,a:.02});tone('sawtooth',100,100,1.1,.05*Math.min(1,c.att*2.4),{pan:c.pan})}}
    if(a===1&&Math.random()<dt*10)puff(o.x+(Math.random()-.5)*2.4,.1,o.z+(Math.random()-.5)*2.4,1,1.5,1,.9,.5,.2);
    if(a===2){if(Math.random()<dt*26)puff(o.x+(Math.random()-.5)*2.4,.15,o.z+(Math.random()-.5)*2.4,1,2.4,.7,.9,1,.18);o.dm=(o.dm||0)+dt;
      if(o.dm>.4){o.dm=0;for(c=0;c<bots.length;c++){a=bots[c];if(a.die<=0&&!a.fly&&!a.boss&&!BT[a.tp].stat&&Math.abs(a.x-o.x)<1.3&&Math.abs(a.z-o.z)<1.3){a.frz=Math.max(a.frz||0,.5);KW='함정';dmgBot(a,26,a.x,a.y+1,a.z,false,1,true)}}
        if(Math.abs(dx)<1.3&&Math.abs(dz)<1.3&&P.y<.3){hitBy='전기 바닥';if(hurtP(12,o.x,o.z))return true}}}}
  else if(e==='flame'){if(o.on===0){if(trapNear(o,1.35)){o.on=1;o.ph=.4;o.em.color.setHex(0xffb060);c=sp(o.x,o.z,.3);clack(0,700,.2*Math.min(1,c.att*2.4),2);nz(.4,.1*Math.min(1,c.att*2.4),'highpass',3000,5000,{pan:c.pan,a:.1})}}
    else if(o.on===1){o.ph-=dt;if(o.ph<=0){o.on=2;o.ph=1.5;sSteam(o.x,o.z)}}
    else if(o.on===2){o.ph-=dt;for(c=0;c<4;c++)if(Math.random()<dt*20)puff(o.x+(c&1?1.05:-1.05),.3,o.z+(c&2?1.05:-1.05),1,3,1,.55+Math.random()*.3,.15,.45,(c&1?-1:1)*2.2,2.6,(c&2?-1:1)*2.2);
      o.dm=(o.dm||0)+dt;if(o.dm>.25){o.dm=0;if(trapHurt(o.x,o.z,1.6,9,'화염 분사구',1))return true}if(o.ph<=0){o.on=3;o.ph=3.5;o.em.color.setHex(0x3a3028)}}
    else{o.ph-=dt;if(o.ph<=0){o.on=0;o.em.color.setHex(0x6a4a2a)}}}
  else if(e==='cam'){o.t+=dt;a=o.a0+Math.sin(o.t*1.05)*.9;o.hd.rotation.y=a;if(o.cd>0){o.cd-=dt;if(o.cd<=0){o.em.color.setHex(0x7fe0a0);o.cn.material.color.setHex(0x7fe0a0)}return false}
    c=d<13&&d>.5&&(dx*Math.sin(a)+dz*Math.cos(a))/d>.914&&los(o.x,2.55,o.z,P.x,P.y+1.2-.4*P.ch,P.z);
    o.see=c?o.see+dt:Math.max(0,o.see-dt*2);al=o.see>0?0xf0cc55:0x7fe0a0;if(o.lc!==al){o.lc=al;o.em.color.setHex(al);o.cn.material.color.setHex(al)}
    if(o.see>.9){o.see=0;o.cd=12;o.em.color.setHex(0xff5a4a);o.cn.material.color.setHex(0xff5a4a);trapAlarm(o,'감시 카메라에 포착 · 위치 노출')}}
  else{ /* 낙하 화물 */
    if(o.fall===0){if(!o.used&&trapNear(o,1.5)){o.fall=-.55;c=sp(o.x,o.z,.3);nz(.5,.14*Math.min(1,c.att*2.4),'bandpass',300,180,{q:6,pan:c.pan,a:.05});clack(.3,500,.14*Math.min(1,c.att*2.4),6)}}
    else if(o.fall<0){o.fall+=dt;o.cr.rotation.z=Math.sin(tNow*40)*.03;if(o.fall>=0){o.fall=.01;o.cov.dead=1}}
    else if(o.fall<1){o.fall+=dt*3.2;a=Math.min(1,o.fall);o.cr.position.y=4.4-3.8*a*a;o.cr.rotation.z=0;
      if(o.fall>=1){o.fall=1;o.used=1;o.cr.position.y=.6;ob2crate(o);chunks(o.x,.4,o.z,14,0x8a7765,7);puff(o.x,.3,o.z,26,5,.6,.56,.5,.9);ringFx(o.x,0,o.z,0xd3bba3,5,.4);
        c=sp(o.x,o.z,.8);nz(.4,.5*Math.min(1,c.att*2.4),'lowpass',700,70,c);tone('sine',80,36,.3,.4*Math.min(1,c.att*2.4),{pan:c.pan});if(!RM&&d<14)shake=Math.max(shake,.6);svNoise(30);
        if(trapHurt(o.x,o.z,1.7,45,'낙하 화물'))return true}}}
  return false;
}
function ob2crate(o){o.cr.children[1].visible=false;addCov(o.x-.75,o.z-.75,o.x+.75,o.z+.75,0,1.2,0);if(Math.abs(P.x-o.x)<1.1&&Math.abs(P.z-o.z)<1.1){P.x=o.x+(P.x>=o.x?1.15:-1.15);P.px=undefined}}
/* ---------- 변이 구역 ---------- */
function mutPopulate(){
  var k=Z.mut,q,b;if(!k)return;
  for(q=0;q<bots.length;q++){b=bots[q];if(b.boss||BT[b.tp].stat)continue;if(k==='armor'){b.hp=b.mhp=b.hp*1.35}else if(k==='fast'){b.sp*=1.2}else if(k==='hunt'){b.idle=0}}
  if(k==='hunt'){for(q=0;q<SQ.length;q++)sqAlert(SQ[q],2,P.x,P.z);MARK=Math.max(MARK,6)}
  say('구역 '+Z.d+' · 변이: '+MUT[k][0]);note(MUT[k][0]+' · '+MUT[k][2]+' · 보상 등급 '+MUT[k][1]);
}
function mutReward(c){
  var k=Z.mut,t;if(!k)return;t=MUT[k][1];INV.scrap+=8*t;svLoot('scrap',(c[0]+.5)*CS-1,0,(c[1]+.5)*CS-1,{n:6+6*t});
  if(t>=2){svLoot('ammo',(c[0]+.5)*CS+1,0,(c[1]+.5)*CS-1);svLoot('med',(c[0]+.5)*CS-1.4,0,(c[1]+.5)*CS+.4)}
  if(t>=3)svLoot(Math.random()<.5?'kitA':'chip',(c[0]+.5)*CS+1.4,0,(c[1]+.5)*CS+.5);
  note('변이 구역 확보 · '+MUT[k][0]+' · 추가 보상');
}
/* 통신 교란: 미니맵 대신 잡음 */
function mutJam(g,S){var q;g.fillStyle='rgba(27,26,30,.9)';g.fillRect(0,0,S,S);for(q=0;q<60;q++){g.fillStyle='rgba(238,236,233,'+(Math.random()*.25).toFixed(2)+')';g.fillRect(Math.random()*S,Math.random()*S,2+Math.random()*26,1.5)}
  g.fillStyle='#EEECE9';g.font='bold 20px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('통신 교란',S/2,S/2)}
/* 이어하기: 이미 쓴 함정과 단말의 모습 */
function hazRestore(o){
  if(o.k==='evt'){o.cr.visible=false;o.gl.visible=false;o.scr.color.setHex(0x3a3540);return}
  var e=o.e;if(o.cov)o.cov.dead=1;if(o.cv2)o.cv2.dead=1;
  if(e==='laser'){o.bm.visible=false;o.em.color.setHex(0x3a2422)}else if(e==='cam'){o.cn.visible=false;o.em.color.setHex(0x2a2c30);o.hd.rotation.x=.5}
  else if(e==='drop'){o.fall=1;o.cr.position.y=.6;o.cr.children[1].visible=false;addCov(o.x-.75,o.z-.75,o.x+.75,o.z+.75,0,1.2,0)}
}
