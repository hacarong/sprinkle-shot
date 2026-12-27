/* ================= 화면 반영 ================= */
/* 고정 간격 시뮬레이션(60Hz) 사이를 화면 주사율에 맞춰 보간 */
function ip(o){
  var px=o.px;
  if(px===undefined||Math.abs(o.x-px)>4||Math.abs(o.z-o.pz)>4){IX=o.x;IY=o.y;IZ=o.z}
  else{IX=px+(o.x-px)*ALPHA;IY=o.py+(o.y-o.py)*ALPHA;IZ=o.pz+(o.z-o.pz)*ALPHA}
}
function savePrev(){
  var q,o;P.px=P.x;P.py=P.y;P.pz=P.z;
  for(q=0;q<bots.length;q++){o=bots[q];o.px=o.x;o.py=o.y;o.pz=o.z}
  for(q=0;q<drones.length;q++){o=drones[q];o.px=o.x;o.py=o.y;o.pz=o.z}
}
function sync(){
  var q,b,m;
  ip(P);cam.position.set(IX,IY+EYE+(RM?0:Math.sin(bobT*2)*.025),IZ);cam.rotation.set(P.pitch+kick,P.yaw+kickY,0);
  /* 타이틀 화면: 전장 위를 천천히 도는 시점 */
  if(state==='menu'){var ma=RM?.6:tNow*.045,mcx=MW*CS/2,mcz=MH*CS/2,mr=Math.max(15,Math.min(MW,MH)*CS*.44);cam.position.set(mcx+Math.cos(ma)*mr,13.5,mcz+Math.sin(ma)*mr);cam.lookAt(mcx-Math.cos(ma)*mr*.25,1,mcz-Math.sin(ma)*mr*.25)}
  mLight.position.copy(cam.position);if(SV){svLight(fdt);svSync()}
  if(shake>0){var sk=shake*CFG.shk;cam.rotation.x+=(Math.random()-.5)*sk*.07;cam.rotation.y+=(Math.random()-.5)*sk*.05;cam.rotation.z=(Math.random()-.5)*sk*.07}
  dome.position.copy(cam.position);clouds.position.copy(cam.position);clouds.rotation.y=tNow*.004;sun.position.set(P.x+10,P.y+24,P.z+26);sun.target.position.set(P.x,P.y,P.z);sun.target.updateMatrixWorld();
  st('boom','opacity',boomA>0?(boomA*CFG.fls).toFixed(2):'0');st('slow','opacity',slowT>0?Math.min(1,slowT*2).toFixed(2):'0');
  if(DG&&AC)DG.gain.setTargetAtTime(state==='play'?Math.min(.03,drones.length*.011):0,AC.currentTime,.3);
  st('dir','opacity',dirT>0?Math.min(1,dirT).toFixed(1):'0');if(dirT>0)st('dir','transform','rotate('+dirA.toFixed(2)+'rad)');
  for(q=0;q<bots.length;q++){
    b=bots[q];m=b.m;ip(b);m.g.position.set(IX,IY,IZ);m.g.rotation.y=b.rot;m.sh.visible=!SHD&&b.die<=0;
    /* 먼 적은 그림자 생략 */
    var md1=Math.abs(b.x-P.x)+Math.abs(b.z-P.z);
    if(m.far){var fr=md1>46&&b.die<=0&&!b.boss;if(fr!==m.fv){m.fv=fr;m.far.visible=fr;m.u.visible=!fr}}
    if(m.cm){var nr=md1<45;if(nr!==m.nr){m.nr=nr;for(var cq=0;cq<m.cm.length;cq++)m.cm[cq].castShadow=nr}}
    m.mat.emissive.setHex(b.hit>0?0x8a8a8a:b.frz>0?0x2a5a9a:b.inv?0x5a3a8a:b.burn>0?0x5a2408:b.el?0x3a1f52:b.tp==='pylon'||b.tp==='pod'?0x2a1a44:HLC[CFG.hl]);
    if(m.clk){var vis=b.die>0||b.hit>0||b.fl>0||b.frz>0||b.vz>0||b.wd>0||Math.hypot(P.x-b.x,P.z-b.z)<(b.tc==='ghost'?4:6.5)?.95:b.tc==='b3'&&b.st===1?.4:b.tc==='decoy'?.45:b.tc&&b.kn?.03:.06;m.mat.opacity+=(vis-m.mat.opacity)*Math.min(1,fdt*9)}
    if(b.die>0){var p=Math.min(1,(1.3-b.die)/.35); /* 쓰러지는 방향 세 가지: 뒤 · 앞 · 옆 */
      if(b.dv===1)m.g.rotation.x=p*p*1.45;else if(b.dv===2){m.g.rotation.z=p*p*1.45*(b.sd||1);m.g.rotation.x=-p*.2}else m.g.rotation.x=-p*p*1.5;
      if(b.die<.4)m.g.position.y=b.y-(.4-b.die)*1.2*b.sc;m.fl.visible=false;if(m.lz)m.lz.visible=false;if(m.wv)m.wv[0].visible=m.wv[1].visible=m.wv[2].visible=false}
    else if(m.cus){var w3,lg,ph3;
      if(m.cus===1){var pu=1+Math.sin(tNow*3+q)*.05;m.u.scale.set(pu,2-pu,pu)}
      else if(m.cus===4){ /* 추적견: 대각선 다리가 짝을 이뤄 달림 */
        for(w3=0;w3<4;w3++){lg=m.legs[w3];ph3=b.ph*1.6+(w3===0||w3===3?0:Math.PI);lg[0].rotation.x=Math.sin(ph3)*.8;lg[1].rotation.x=Math.max(0,-Math.cos(ph3))*1.1}
        m.u.position.y=Math.abs(Math.sin(b.ph*1.6))*.05;m.head.rotation.x=-.1+Math.sin(b.ph*.8)*.05+(b.fl>0?-.5:0)}
      else if(m.cus===8){ /* 부화체: 다리 셋씩 번갈아 딛고, 등 주머니가 맥박처럼 부풂 */
        for(w3=0;w3<6;w3++){lg=m.legs[w3];ph3=b.ph*2.2+(w3%2?Math.PI:0);lg[0].rotation.z=(w3<3?-1:1)*(.35+Math.sin(ph3)*.3);lg[0].rotation.y=Math.cos(ph3)*.45}
        m.u.position.y=Math.abs(Math.sin(b.ph*2.2))*.03;m.head.rotation.x=b.fl>0?-.5:Math.sin(tNow*6+q)*.06;m.sac.scale.setScalar(1+Math.sin(tNow*5+q)*.1)}
      else if(m.cus===5)m.led.color.setHex(b.arm>0?((tNow*16|0)%2?0xffffff:0xff2a1a):((tNow*1.4+q|0)%2?0xff5a4a:0x3a1512));
      else if(m.cus===6){ /* 바스티온: 포탑은 차체와 따로 회전, 다리는 대각선 교대, 과열 때 방열판 발광 */
        m.tur.rotation.y=(b.tr===undefined?b.rot:b.tr)-b.rot;m.hull.position.y=2.05+Math.sin(b.ph*.5)*.05-(b.stp>0?.3*Math.sin((1-b.stp/.75)*Math.PI):0)-(b.vent>0?.16:0);
        for(w3=0;w3<4;w3++){lg=m.legs[w3];ph3=b.ph*.5+(w3===0||w3===3?0:Math.PI);lg[0].rotation.x=Math.sin(ph3)*.3;lg[1].rotation.x=Math.max(0,Math.cos(ph3))*.4-Math.sin(ph3)*.2}
        m.rad.color.setHex(b.vent>0?((tNow*8|0)%2?0xffc070:0xff7a3a):0x7a3a2a);m.fl.visible=b.fl>0;
        if(b.ch>0){var ta=b.tr,tsx=Math.sin(ta),tsz=Math.cos(ta);beam(m.lz,b.x+tsx*3.4,b.y+3.75,b.z+tsz*3.4,b.x+tsx*42,b.y+1.1,b.z+tsz*42,2+b.ch*6)}else m.lz.visible=false}
      else if(m.cus===9||m.cus===10)boss2View(b,m);
      else if(m.cus===7){ /* 하이브: 방어막 · 회전 날개 · 지면을 훑는 광선 */
        m.u.position.y=1.5+Math.sin(tNow*1.3)*.12;m.g.rotation.z=Math.sin(tNow*.7)*.03+(b.dn>0?.13:0);m.g.rotation.x=b.dn>0?.09:0;for(w3=0;w3<3;w3++)m.rot[w3].rotation.y=b.dn>0?w3:tNow*30+w3;
        m.shd.visible=!!b.inv;m.gm.opacity=.13+Math.sin(tNow*3)*.04;m.fl.visible=b.fl>0;
        if(b.bm>0)beam(m.lz,b.x,b.y+.5,b.z,b.bx,(b.by||0)+.05,b.bz,b.bw>0?1.2:5+Math.sin(tNow*30)*1.5);else m.lz.visible=false}
      else m.fl.visible=b.fl>0}
    else if(b.tp==='pylon'){m.cr.rotation.y=tNow*1.5;m.cr.position.y=1.9+Math.sin(tNow*2+q)*.12;
      if(bossB&&bossB.die<=0)beam(m.lz,b.x,b.y+2,b.z,bossB.x,bossB.y+bossB.sc*1.3,bossB.z,2.5+Math.sin(tNow*9)*.6);else m.lz.visible=false}
    else if(b.fly){var mo=b.tp==='mother';m.u.position.y=(mo?1.4:.4)+Math.sin(b.ph*.12)*.06;m.g.rotation.x=mo?.04:.12;m.g.rotation.z=Math.sin(b.ph*.07)*(mo?.04:.1);m.fl.visible=b.fl>0;
      if(b.frz<=0)for(var w2=0;w2<4;w2++)m.rot[w2].rotation.y=b.ph+w2}
    else{var kd=BT[b.tp].geo||b.tp,am=kd==='rusher'||kd==='bomber'?.95:kd==='heavy'||kd==='boss'?.45:.7,sw2=Math.sin(b.ph)*am;
      m.thL.rotation.x=sw2;m.thR.rotation.x=-sw2;m.knL.rotation.x=Math.max(0,Math.sin(b.ph+1.3))*am*1.2;m.knR.rotation.x=Math.max(0,Math.sin(b.ph+1.3+Math.PI))*am*1.2;
      var pt=Math.max(-.5,Math.min(.5,-Math.atan2(P.y-b.y,Math.hypot(P.x-b.x,P.z-b.z))));
      m.up.position.y=1+Math.abs(Math.sin(b.ph))*.035;m.up.rotation.x=(kd==='rusher'||kd==='bomber'?.2:0)+(b.dash>0?.45:0)+pt*.55;m.up.rotation.y=Math.sin(b.ph)*.06;m.head.rotation.x=pt*.45;
      m.fl.visible=b.fl>0;
      if(kd==='rusher'){var lu=b.fl>0?-.5:b.ch>0?.6:Math.sin(b.ph)*.12;m.aR.rotation.x=-1.35+lu;m.aL.rotation.x=-1.35-(b.ch>0?-lu:lu)}
      else if(kd==='boss'&&b.sl>1.2){m.aR.rotation.x=m.aL.rotation.x=-2.4+(1.6-b.sl)*3}
      else if(kd==='boss'){m.aR.rotation.x=m.aL.rotation.x=-1.15}
      if(b.tc){ /* 전술 동작: 엄폐물 뒤로 웅크림 · 총을 내린 경계 자세 · 장전 · 투척 · 피격 움찔 */
        var kn=b.kA,aa=b.aA,gA=m.thL.rotation.x,gB=m.knL.rotation.x,gC=m.knR.rotation.x;
        m.u.position.y=-kn*.62*m.u.scale.y;m.thL.rotation.x=gA*(1-kn)-kn*1.5;m.knL.rotation.x=gB*(1-kn)+kn*2.35;m.thR.rotation.x=-gA*(1-kn)-kn*1.1;m.knR.rotation.x=gC*(1-kn)+kn*2.25;
        m.up.rotation.x+=kn*.7+(1-aa)*.05*(1-kn);m.head.rotation.x-=kn*.45;m.up.rotation.z=b.hit>0?.13*(b.sd||1):0;
        if(kd!=='rusher'&&m.gun){m.aR.rotation.x=-1.15+(1-aa)*.5;m.aL.rotation.x=-1.15+(1-aa)*.45+(b.rl>0?Math.sin(tNow*9)*.22-.2:0);m.gun.rotation.x=(1-aa)*.7;
          if(b.thr>0)m.aR.rotation.x=-2.7+(1-b.thr/.6)*2.2}
        else if(kd==='rusher'){var lu2=b.wd>0?-.9:Math.sin(b.ph)*.12;m.aR.rotation.x=-1.35+lu2;m.aL.rotation.x=-1.35-lu2}
        if(m.lz){var ca2=Math.cos(b.rot),sa2=Math.sin(b.rot);
          if(b.tc==='medic'){if(b.tg)beam(m.lz,b.x,b.y+1.4-kn*.5,b.z,b.tg.x,b.tg.y+b.tg.sc*1.1,b.tg.z,1.6+Math.sin(tNow*12)*.5);else m.lz.visible=false}
          else if(b.tc==='b3'&&b.st===2&&b.ch>0)beam(m.lz,b.x,b.y+.6,b.z,b.x+sa2*24,b.y+.6,b.z+ca2*24,4+b.ch*9);
          else if(b.ch>0)beam(m.lz,b.x+(ca2*.3+sa2*1.2)*b.sc,b.y+1.3*b.sc,b.z+(-sa2*.3+ca2*1.2)*b.sc,P.x,P.y+EYE-.45,P.z,.3+b.ch*.5);
          else m.lz.visible=false}
      }
      if(m.halo)m.halo.rotation.z=tNow*1.5;
      if(m.lz&&!b.tc){var ca=Math.cos(b.rot),sa=Math.sin(b.rot);
        if(b.tp==='sniper'&&b.ch>0)beam(m.lz,b.x+(ca*.3+sa*1.2)*b.sc,b.y+1.28*b.sc,b.z+(-sa*.3+ca*1.2)*b.sc,P.x,P.y+1.1,P.z,.3+b.ch*.5);
        else if(b.tp==='crusher'&&b.ch>0)beam(m.lz,b.x,b.y+.5,b.z,b.x+sa*24,b.y+.5,b.z+ca*24,4+b.ch*10);
        else if(b.tp==='medic'&&b.tg)beam(m.lz,b.x,b.y+1.4,b.z,b.tg.x,b.tg.y+(b.tg.fly?.5:b.tg.sc*1.2),b.tg.z,1.6+Math.sin(tNow*12)*.5);
        else m.lz.visible=false}
    }
  }
  for(q=0;q<drones.length;q++){var dr=drones[q],dm=dr.m;
    if(dr.tur){dm.g.position.set(dr.x,dr.y,dr.z);dm.head.rotation.y=dr.yaw}
    else{ip(dr);dm.g.position.set(IX,IY+Math.sin(tNow*4+q*1.7)*.05,IZ);dm.g.rotation.y=dr.yaw;dm.g.rotation.z=Math.sin(tNow*2+q)*.06+(dr.hp<dr.mhp*.4?Math.sin(tNow*17+q)*.08:0);
      for(var w=0;w<4;w++)dm.rot[w].rotation.y=tNow*40+w}}
  for(q=0;q<items.length;q++){var it=items[q],g=it.g;g.position.set(it.x,it.y+.6+Math.sin(tNow*3+q)*.08,it.z);g.rotation.y=tNow*1.8;
    g.userData.ring.rotation.z=-tNow*1.8;g.visible=it.life>4||(tNow*6|0)%2===0}
  /* ---- 1인칭 총 모션 ---- */
  var W=WP[CUR],G=guns[CUR],e0=adsA,a=e0*e0*(3-2*e0),dtg=Math.min(.033,fdt),rT=CUR===1?shellT():relT(CUR),
      rp=P.rel>0?Math.max(0,Math.min(1,(rT-P.rel)/rT)):0,sw=swT>0?Math.sin((1-swT/.26)*Math.PI):0,bk=RM?0:1-a,sc=W.scope&&a>.85,
      rate=W.rate/PK.rate,cyc=Math.max(0,Math.min(1,1-P.cd/rate));
  function ss(x,a0,b0){x=(x-a0)/(b0-a0);x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
  /* 반동 스프링 */
  gzV+=(-190*gz-19*gzV)*dtg;gz+=gzV*dtg;gpV+=(-170*gp-17*gpV)*dtg;gp+=gpV*dtg;
  gyV+=(-150*gyw-16*gyV)*dtg;gyw+=gyV*dtg;grV+=(-150*gr-15*grV)*dtg;gr+=grV*dtg;gyyV+=(-140*gy-15*gyyV)*dtg;gy+=gyyV*dtg;
  /* 시점 이동에 따른 총 흔들림 */
  var dyw=P.yaw-lyaw,dpt=P.pitch-lpit;lyaw=P.yaw;lpit=P.pitch;if(dyw>3)dyw-=6.283;if(dyw<-3)dyw+=6.283;
  var k1=Math.min(1,fdt*9);swX+=(Math.max(-.07,Math.min(.07,dyw*.8))-swX)*k1;swY+=(Math.max(-.06,Math.min(.06,dpt*.8))-swY)*k1;
  kickY*=Math.max(0,1-fdt*7);if(melA>0)melA=Math.max(0,melA-fdt*3.4);
  var air=Math.max(-.03,Math.min(.03,-P.vy*.004)),ml2=melA>0?Math.sin(melA*Math.PI):0,
      tl=0,magD=0,boltB=0,lhY=0;
  if(P.rsh||CUR===1&&relA>.01){relA+=((P.rsh?1:0)-relA)*Math.min(1,fdt*9);tl=relA}
  else if(rp>0){tl=ss(rp,0,.14)*(1-ss(rp,.7,.9));
    magD=rp<.16?0:rp<.3?ss(rp,.16,.3):rp<.4?1:1-ss(rp,.4,.58);lhY=magD;
    if(P.relE)boltB=ss(rp,.8,.87)*(1-ss(rp,.87,.96));
    if(!P.dm&&rp>.24&&G.mag&&CUR!==3){P.dm=1;var dg=DMAG[dmI];dmI=(dmI+1)%DMAG.length;dg.m.position.set(G.g.position.x,G.g.position.y+G.my-.2,G.g.position.z+(G.mag.position.z||0));
      dg.m.rotation.set(.2,0,-.4);dg.m.visible=true;dg.l=.7;dg.vx=-.15;dg.vy=-.2;dg.vr=3}
    if(rp>.58&&P.dm===1){P.dm=2;gyyV-=.35;gpV+=.6}} /* 탄창 결합 충격 */
  else if(relA>0)relA=0;
  for(q=0;q<DMAG.length;q++){var dg2=DMAG[q];if(dg2.l>0){dg2.l-=fdt;dg2.vy-=4.5*fdt;dg2.m.position.x+=dg2.vx*fdt;dg2.m.position.y+=dg2.vy*fdt;dg2.m.rotation.x+=dg2.vr*fdt;if(dg2.l<=0)dg2.m.visible=false}}
  G.g.position.set(G.hip[0]+(G.ads[0]-G.hip[0])*a+Math.sin(bobT)*.006*bk-swX*.35*(1-a*.6)-tl*.03+ml2*.1,
    G.hip[1]+(G.ads[1]-G.hip[1])*a+Math.abs(Math.cos(bobT))*.006*bk-sw*.3+gy+air+swY*.3-tl*.04,
    G.hip[2]+(G.ads[2]-G.hip[2])*a+gz*(1-a*.35)-ml2*.28);
  G.g.rotation.set(gp*(1-a*.5)-sw*.9-swY+tl*.28+(P.ds>0?-.12:0),gyw*(1-a*.5)+swX+tl*.2+ml2*.9,gr*(1-a*.4)-tl*.5-swX*.6-ml2*.5);G.g.visible=!sc&&state!=='menu';
  if(W.melee)axePose(G,fdt);else if(axTr&&axTr.visible)axTr.visible=false;
  if(G.msk)for(var mq=0;mq<G.msk.length;mq++)G.msk[mq].visible=a>.6; /* 조준경 깊이 가림막은 조준할 때만 */
  if(G.mag){G.mag.position.y=G.my-magD*.24;G.mag.visible=!(rp>.3&&rp<.4)}
  if(G.lh){ /* 왼손: 탄창으로 옮겨 가 잡고, 뽑아 내리고, 새 탄창을 끼운 뒤 돌아옴 */
    var lr=rp>0&&G.lm?ss(rp,.03,.15)*(1-ss(rp,.6,.76)):0;G.lh.position.set(G.lm?G.lm[0]*lr:0,-lhY*.2+(G.lm?G.lm[1]*lr:0),lhY*.05+(G.lm?G.lm[2]*lr:0))}
  if(G.bolt)G.bolt.position.z=G.bz+Math.max(recoil*.045,boltB*.05); /* 소총 노리쇠 */
  if(G.core)G.core.scale.z=1+recoil*.8+(cyc<1?(1-cyc)*.6:0);
  if(G.war){var wr=P.rel>0?ss(rp,.4,.8):1;G.war.visible=P.am[CUR]>0||P.rel>0&&rp>.4;G.war.position.z=G.wz-(1-wr)*.3}
  if(G.drum)G.drum.rotation.y+=(shotN*1.0472-G.drum.rotation.y)*Math.min(1,fdt*14); /* 회전 탄창 */
  if(G.pump){var pb2=cyc>.15&&cyc<.75?Math.sin((cyc-.15)/.6*Math.PI):0;G.pump.position.z=-.32+pb2*.09;
    if(caseP&&cyc>.38&&P.rel<=0){caseP=0;eject(G);sPump()}
    G.shell.visible=!!P.rsh;if(P.rsh){var sp3=ss(rp,.1,.8);G.shell.position.set(.03*(1-sp3),-.2+sp3*.13,.06-sp3*.04)}}
  if(G.sbolt){ /* 저격총 볼트: 들기 → 당기기 → 밀기 → 내리기 */
    var up2=ss(cyc,.14,.3)*(1-ss(cyc,.74,.9)),bk2=ss(cyc,.3,.48)*(1-ss(cyc,.52,.72));
    if(P.rel>0&&P.relE){up2=ss(rp,.78,.84)*(1-ss(rp,.93,.99));bk2=ss(rp,.84,.88)*(1-ss(rp,.89,.93))}
    G.sbolt.rotation.z=up2*.9;G.sbolt.position.z=.1+bk2*.07;G.g.rotation.z+=up2*.06;G.g.rotation.x+=bk2*.03;
    if(caseP&&cyc>.44&&P.rel<=0){caseP=0;eject(G);nz(.04,.12,'bandpass',2500,2100,{q:4})}}
  var tf=BF+(W.ads*BF/70-BF)*a;if(Math.abs(cam.fov-tf)>.01){cam.fov=tf;cam.updateProjectionMatrix()}
  st('scope','opacity',sc?'1':'0');st('hud','visibility',sc?'hidden':'');var cc=sc?'sc':a>.5?'ads':'';if(_sv.chc!==cc){_sv.chc=cc;$('ch').className=cc}
  flash.visible=flashT>0;if(flashT>0){flash.rotation.z=Math.random()*6.3;var s=.8+Math.random()*.7;flash.scale.set(s,s,s)}
  var cg=Math.round(6+bloom*14+(W.pel>1?10:W.scope?8:CUR===4?12:0));if(_sv.chg!==cg){_sv.chg=cg;$('ch').style.setProperty('--g',cg+'px')}st('hm','opacity',hitM>0?'1':'0');
}
var WM=null,wmT=0,wmDone=0;
function autoOn(dt){if(!CFG.auto||!touchAim)return false;afT-=dt;if(afT<=0){afT=.07;afOn=P.am[CUR]>0&&aimHit()}return afOn}
/* 첫 실행 안내 */
var tipOn=false,tipI=0,tipT=0,TIPS=[],tipK='ss_tut';
function tipTick(dt){if(!tipOn)return;tipT-=dt;if(tipT>0)return;tipI++;
  if(tipI>=TIPS.length){tipOn=false;$('tip').textContent='';try{localStorage.setItem(tipK,'1')}catch(e){}}else{$('tip').textContent=TIPS[tipI];tipT=5.5}}
var hudC='',mmT=0,mmB=null,MMS=132;
/* 미니맵: 북쪽 고정. 플레이어 삼각형 · 적 원 · 보스 사각형 · 아이템 마름모 */
/* 딥 섹터: 가 본 곳만 지도에 나타남. 구역은 들어서야, 곁방은 붙어 있는 구역에 들어서야, 숨은 방은 찾아야 보임 */
function secSeen(id){
  var r;if(!id)return false;if(id>=100&&id<200||id===99){r=SEC.rm[id];return !!r&&(r.hid?!!SEC.hid[id]:SEC.all||SEC.s[r.st].st>=2)}
  if(SEC.all||id===250)return true;if(id<=8)return SEC.s[id].st>=2;if(id===251)return SEC.s[8].st>=2;
  if(id>=201&&id<=208){r=SEC.def.links[id-201];return SEC.s[r.a].st>=2}return false;
}
function secCell(h,x,z,cs,ox,oz,sn){
  var t=MAP[z][x],id,tv;if(t==='#')return;id=SEC.def.own[z*MW+x];if(sn[id]===undefined)sn[id]=secSeen(id)?1:0;if(!sn[id])return;tv=MDEF.tag[z*MW+x];
  h.fillStyle=tv===1?'#5b6370':id>=99&&id<200?'#57525e':id<=8&&SEC.s[id].st===3?'#4b5750':t==='.'?'#4a464e':t==='U'?'#7d7686':'#635d6b';h.fillRect(ox+x*cs,oz+z*cs,cs+.5,cs+.5);
}
/* 문 표시: 초록 열림 · 노랑 다가가면 열림 · 빨강 잠김. 아직 열지 않은 문에는 다음 구역의 종류 머리글자 */
function secGates(g,k,ox,oz,cs){
  var q,gt,c;for(q=0;q<svGates.length;q++){gt=svGates[q];if(gt.sealed||gt.id==='lnk'&&SEC.s[gt.src].st<2||gt.id==='out'&&SEC.s[8].st<2)continue;
    c=gt.tg?'#7fe0a0':gt.id==='lnk'&&SEC.s[gt.src].st===3&&Z.clear?'#f0cc55':'#ff5a4a';g.fillStyle=c;if(gt.dx)g.fillRect(ox+gt.x*k-cs*.2,oz+gt.z*k-cs*gt.w/2,cs*.4,cs*gt.w);else g.fillRect(ox+gt.x*k-cs*gt.w/2,oz+gt.z*k-cs*.2,cs*gt.w,cs*.4);
    if(!gt.tg&&gt.kind&&cs>=5){g.fillStyle=ZKC[gt.kind];g.font='bold '+Math.round(cs*1.5)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ZKN[gt.kind].charAt(0),ox+gt.x*k+gt.dx*cs*1.1,oz+gt.z*k+gt.dz*cs*1.1)}}
  /* 섹터 목표: 가 본 구역의 장치와 떨어진 키카드 */
  for(q=0;q<svObjs.length;q++){gt=svObjs[q];if(!OBU[gt.k]||SEC.s[gt.st].st<2)continue;obMark(g,ox+gt.x*k,oz+gt.z*k,cs,gt.used?'#7fe0a0':gt.run>0?'#f0cc55':'#ff8a78')}
  for(q=0;q<LOOT.length;q++)if(LOOT[q].k==='card')obMark(g,ox+LOOT[q].x*k,oz+LOOT[q].z*k,cs,'#ffd24a');
  /* 관측실을 찾았으면 아직 열지 않은 숨은 입구에 물음표 */
  if(SEC.all){g.fillStyle='#8fb8ff';g.font='bold '+Math.round(Math.max(11,cs*2.2))+'px sans-serif';g.textAlign='center';g.textBaseline='middle';for(q=0;q<svObjs.length;q++){gt=svObjs[q];if(gt.k==='hid'&&!gt.used)g.fillText('?',ox+gt.x*k,oz+gt.z*k)}}
}
function obMark(g,x,z,cs,col){var r=Math.max(5,cs*.9);g.fillStyle='#131216';g.beginPath();g.moveTo(x,z-r-2);g.lineTo(x+r+2,z);g.lineTo(x,z+r+2);g.lineTo(x-r-2,z);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(x,z-r);g.lineTo(x+r,z);g.lineTo(x,z+r);g.lineTo(x-r,z);g.fill()}
var jamT=0;
function drawMini(){
  var c=$('mm'),g=c.getContext('2d'),sv=SV&&SEC&&MDEF.own,k=sv?6/CS:MMS*2/Math.max(MW,MH)/CS,ox=(MMS*2-MW*CS*k)/2,oz=(MMS*2-MH*CS*k)/2,q,b,x,z,cs=CS*k,tg=MDEF.tag,o,sn={};
  if(!mmB&&sv){ /* 섹터 전체를 칸당 6px로 그려 두고 플레이어 주변 44칸만 잘라 보여 줌 */
    mmB=document.createElement('canvas');mmB.width=MW*6;mmB.height=MH*6;var h2=mmB.getContext('2d');for(z=0;z<MH;z++)for(x=0;x<MW;x++)secCell(h2,x,z,6,0,0,sn)}
  else if(!mmB){mmB=document.createElement('canvas');mmB.width=mmB.height=MMS*2;var h=mmB.getContext('2d');
    h.fillStyle='rgba(27,26,30,.8)';h.fillRect(0,0,MMS*2,MMS*2);
    for(z=0;z<MH;z++)for(x=0;x<MW;x++){var t=MAP[z][x],tv=tg?tg[z*MW+x]:0;if(t==='#')continue;
      h.fillStyle=tv===1?'#5b6370':t==='.'?'#4a464e':t==='U'?'#7d7686':'#635d6b';h.fillRect(ox+x*cs,oz+z*cs,cs+.5,cs+.5)}
    h.strokeStyle='#C1BDC6';h.lineWidth=2;for(q=0;q<PORT.length;q++)for(b=0;b<2;b++){h.beginPath();h.arc(ox+(PORT[q][b][0]+.5)*cs,oz+(PORT[q][b][1]+.5)*cs,cs*.4,0,6.3);h.stroke()}}
  if(sv&&Z.mut==='jam'&&!Z.clear){jamT=(jamT||0)+1;if(jamT%6===1)mutJam(g,MMS*2);return} /* 변이 '통신 교란' */
  if(sv){ox=MMS-P.x*k;oz=MMS-P.z*k;g.clearRect(0,0,MMS*2,MMS*2);g.fillStyle='rgba(27,26,30,.8)';g.fillRect(0,0,MMS*2,MMS*2);g.drawImage(mmB,Math.round(ox),Math.round(oz));secGates(g,k,ox,oz,cs)}
  else{g.clearRect(0,0,MMS*2,MMS*2);g.drawImage(mmB,0,0)}

  g.fillStyle='#d3bba3';for(q=0;q<items.length;q++){x=ox+items[q].x*k;z=oz+items[q].z*k;g.beginPath();g.moveTo(x,z-5);g.lineTo(x+5,z);g.lineTo(x,z+5);g.lineTo(x-5,z);g.fill()}
  if(SV){for(q=0;q<LOOT.length;q++){o=LOOT[q];if(sv&&!secSeen(MDEF.own[Math.floor(o.z/CS)*MW+Math.floor(o.x/CS)]))continue;x=ox+o.x*k;z=oz+o.z*k;b=o.k==='wp'||o.k==='chip'?6:3.5;g.fillStyle=o.k==='wp'?'#F0CC55':o.k==='chip'?'#8FB8FF':'#d3bba3';g.beginPath();g.moveTo(x,z-b);g.lineTo(x+b,z);g.lineTo(x,z+b);g.lineTo(x-b,z);g.fill()}
    g.strokeStyle='#EEECE9';g.lineWidth=2;for(q=0;q<svObjs.length;q++){o=svObjs[q];if(o.used||o.k!=='box'&&o.k!=='lock'&&o.k!=='stall'&&o.k!=='perk')continue;g.strokeRect(ox+o.x*k-5,oz+o.z*k-5,10,10)}}
  for(q=0;q<bots.length;q++){b=bots[q];if(b.die>0||SV&&!b.boss&&(b.idle||b.sq&&!(b.rv>0)&&!(MV.scan&&Math.hypot(b.x-P.x,b.z-P.z)<MV.scan)||b.tp==='mine'||b.tp==='decoy'))continue;x=ox+b.x*k;z=oz+b.z*k;
    if(b.boss){g.fillStyle='#EEECE9';g.fillRect(x-8,z-8,16,16);g.fillStyle='#d9776c';g.fillRect(x-6,z-6,12,12)}
    else{g.fillStyle=b.tp==='pylon'||b.tp==='pod'?'#c9a9ee':'#e89088';g.beginPath();g.arc(x,z,b.el?6:4,0,6.3);g.fill()}}
  /* 멀티: 동료는 청록 삼각형 */
  for(q in PEER){b=PEER[q];if(!b.alive)continue;g.save();g.translate(ox+b.x*k,oz+b.z*k);g.rotate(-(b.yw||0));g.fillStyle='#52CDB6';g.strokeStyle='#222';g.lineWidth=2;g.beginPath();g.moveTo(0,-9);g.lineTo(6,7);g.lineTo(-6,7);g.closePath();g.fill();g.stroke();g.restore()}
  x=ox+P.x*k;z=oz+P.z*k;g.save();g.translate(x,z);g.rotate(-P.yaw);g.fillStyle='#EEECE9';g.strokeStyle='#222';g.lineWidth=2;
  g.beginPath();g.moveTo(0,-11);g.lineTo(7,8);g.lineTo(0,4);g.lineTo(-7,8);g.closePath();g.fill();g.stroke();g.restore();
}
/* ---------- 섹터 지도 ----------
   섹터 전체를 한 화면에. 구역은 처음부터 테두리와 종류가 보이고(경로를 고를 수 있게), 안쪽 지형은 들어선 뒤에 그려짐.
   지도 아래의 구역 목록은 같은 내용을 글자로 제공 */
var SMC={3:'#7fe0a0',2:'#F0806C',1:'#f0cc55',0:'#8a8690'},SMN={3:'확보',2:'교전 중',1:'열 수 있음',0:'잠김'},LNN=['','북쪽 길','남쪽 길'];
function mapOpen(){
  if(!SV||state!=='play')return;state='map';firing=false;rmb=false;K={};joyId=lookId=null;jx=jy=0;$('joy').style.display='none';
  try{if(document.exitPointerLock)document.exitPointerLock()}catch(e){}
  $('smap').hidden=false;mapDraw();sUi('open');$('smx').focus();
}
function mapClose(){if(state!=='map')return;$('smap').hidden=true;state='play';acc=0;hudC='';sUi('close');try{cv.focus()}catch(e){}relock()}
function mapDraw(){
  var c=$('smc'),dpr=Math.min(2,window.devicePixelRatio||1),cw=Math.max(280,c.clientWidth||c.parentNode.clientWidth),cs=Math.max(2,Math.min(8,Math.floor(cw/MW*dpr*10)/10)),W=Math.ceil(MW*cs),H=Math.ceil(MH*cs),g,x,z,q,s,r,sn={},k=cs/CS,
      st=SEC.def.stages,base=(SEC.n-1)*6,n3=0,li=[],e,t,ob=SEC.ob;
  c.width=W;c.height=H;c.style.aspectRatio=W+' / '+H;g=c.getContext('2d');g.fillStyle='#1b1a1e';g.fillRect(0,0,W,H);
  for(z=0;z<MH;z++)for(x=0;x<MW;x++)secCell(g,x,z,cs,0,0,sn);
  g.textAlign='center';g.textBaseline='middle';
  for(q=0;q<st.length;q++){s=st[q];r=SEC.s[s.id].st;if(r===3)n3++;
    g.strokeStyle=SMC[r];g.lineWidth=Math.max(1.5,cs*.3);if(r<2)g.setLineDash([cs,cs*.7]);g.strokeRect((s.x0+.5)*cs,(s.z0+.5)*cs,(s.x1-s.x0)*cs,(s.z1-s.z0)*cs);g.setLineDash([]);
    if(r<2){g.fillStyle='rgba(238,236,233,.05)';g.fillRect((s.x0+.5)*cs,(s.z0+.5)*cs,(s.x1-s.x0)*cs,(s.z1-s.z0)*cs)}
    x=(s.x0+s.x1+1)/2*cs;z=(s.z0+s.z1+1)/2*cs;g.fillStyle=ZKC[s.kind];g.font='bold '+Math.round(Math.max(11,cs*3.2))+'px sans-serif';g.fillText(String(base+s.col+1),x,z-cs*1.6);
    g.fillStyle='#EEECE9';g.font='bold '+Math.round(Math.max(9,cs*2))+'px sans-serif';g.fillText(ZKN[s.kind],x,z+cs*1.8);
    if(s.mut&&cs>=4){g.fillStyle='#B98CF5';g.font='bold '+Math.round(Math.max(9,cs*1.7))+'px sans-serif';g.fillText('변이 · '+MUT[s.mut][0],x,z-cs*4.4)}
    t=ob&&!ob.done&&ob.st.indexOf(s.id)>=0?OBN[ob.k]:s.kind==='boss'&&ob&&!ob.done?'목표 필요':'';if(t&&cs>=4){g.fillStyle='#f0cc55';g.font='bold '+Math.round(Math.max(9,cs*1.7))+'px sans-serif';g.fillText(t,x,z+cs*4.2)}
    li.push('<li><b>구역 '+(base+s.col+1)+'</b><span>'+ZKN[s.kind]+(s.lane?' · '+(SEC.def.lanes||LNN)[s.lane]:'')+(s.mut?' · 변이: '+MUT[s.mut][0]+'(보상 '+MUT[s.mut][1]+')':'')+(t?' · 목표: '+t:'')+'</span><i class="s'+r+'">'+SMN[r]+(s.id===Z.sid?' · 현재':'')+'</i></li>')}
  SEC.def.rooms.forEach(function(rm){if(!secSeen(rm.id))return;s=st[rm.st-1];
    if(rm.kind!=='h_cut'){g.fillStyle=ZKC[rm.kind];g.font='bold '+Math.round(Math.max(9,cs*1.9))+'px sans-serif';g.fillText(ZKN[rm.kind],(rm.x0+rm.x1+1)/2*cs,(rm.z0+rm.z1+1)/2*cs)}
    li.push('<li><b>'+ZKN[rm.kind]+'</b><span>구역 '+(base+s.col+1)+(s.lane?' · '+(SEC.def.lanes||LNN)[s.lane]:'')+' 옆'+(rm.hid?' · 숨은 방':'')+'</span><i class="s3">발견</i></li>')});
  secGates(g,k,0,0,cs);
  /* 승강장 */
  e=SEC.def.exits[0];t=SEC.s[8].st===3;g.fillStyle=t?'#7fe0a0':'#8a8690';g.font='bold '+Math.round(Math.max(9,cs*1.9))+'px sans-serif';g.textAlign='right';g.fillText(TRV[SEC.trv],(e.x+SEC.def.len)*cs,(e.z+4)*cs);
  li.push('<li><b>'+TRV[SEC.trv]+'</b><span>보스 구역 동쪽 · 다음 섹터</span><i class="s'+(t?3:0)+'">'+(t?'개방':'잠김')+'</i></li>');
  /* 현재 위치 */
  g.save();g.translate(P.x*k,P.z*k);g.rotate(-P.yaw);g.fillStyle='#EEECE9';g.strokeStyle='#131216';g.lineWidth=2;t=Math.max(7,cs*1.6);g.beginPath();g.moveTo(0,-t);g.lineTo(t*.65,t*.75);g.lineTo(0,t*.4);g.lineTo(-t*.65,t*.75);g.closePath();g.fill();g.stroke();g.restore();
  $('sms').textContent='섹터 '+SEC.n+' · '+Z.th.n+(GEN_TPN[SEC.def.tpl]?' · '+GEN_TPN[SEC.def.tpl]:'')+' · 구역 '+(base+1)+'~'+(base+6)+' · 확보 '+n3+'/'+st.length+(ob?ob.done?' · 목표 완료':' · 목표: '+obShort():'');$('sml').innerHTML=li.join('');
}
function chip(i,t,c){return '<span class="chip'+(c?' '+c:'')+'">'+ic(i)+(t===''?'':'<span>'+t+'</span>')+'</span>'}
/* 값이 바뀌는 순간의 짧은 강조. 줄어들 때만(피해 · 사격) */
function pop(e,k){if(!RM&&e.animate)e.animate(k||[{transform:'translateY(-2px) scale(1.14)'},{transform:'none'}],{duration:120,easing:'ease-out'})}
/* 보스 체력 막대 표시. 막대가 보이는 동안 구역 안내 문구를 아래로 내림 */
function bossVis(v){$('boss').hidden=!v;document.body.classList.toggle('bs',!!v)}
function hud(){
  var pw=P.pw>0?Math.ceil(P.pw):0,dn=drones.length,vp=P.vp>0?Math.ceil(P.vp):0,sl=slowT>0?Math.ceil(slowT):0,ov=P.ov>0?Math.ceil(P.ov):0,W=WP[CUR],e,
      s=META.cur+'|'+(P.ac>0)+'|'+P.gr+'|'+(P.dc>0)+'|'+P.mhp+'|'+vp+'|'+P.sh+'|'+sl+'|'+ov+'|'+P.hp+'|'+CUR+'|'+P.am[CUR]+'|'+P.rs[CUR]+'|'+wave+'|'+kills+'|'+(P.rel>0)+'|'+pw+'|'+dn+
        (SV?'|'+INV.med+'|'+INV.plate+'|'+INV.key+'|'+INV.scrap+'|'+INV.sl.join()+'|'+Z.alive+'|'+Z.clear+'|'+Z.sw+'|'+P.am.join()+'|'+AL+'|'+(MARK>0)+'|'+(P.ch>.5):'');
  if(s!==hudC){hudC=s;
    if(_sv.hpv!==P.hp){e=$('hp');if(P.hp<_sv.hpv)pop(e,[{color:'#ff8a78',transform:'scale(1.16)'},{color:'#EEECE9',transform:'none'}]);_sv.hpv=P.hp;e.textContent=P.hp}
    st('hpb','width',Math.max(0,P.hp/P.mhp*100)+'%');st('hpl','width',Math.max(0,P.hp/P.mhp*100)+'%');e=P.hp<P.mhp*.3?'hv low':'hv';if(_sv.hvc!==e){_sv.hvc=e;$('hp').parentNode.className=e}
    if(_sv.shv!==P.sh){_sv.shv=P.sh;$('shw').hidden=P.sh<=0;$('shv').textContent=P.sh;st('shb','width',Math.min(100,P.sh/1.2)+'%')}
    if(_sv.wn!==CUR){_sv.wn=CUR;$('wn').textContent=W.n;$('wi').innerHTML=ic('w-'+WIC[CUR],'wic')}
    if(_sv.amv!==P.am[CUR]||_sv.amw!==CUR){e=$('am');if(_sv.amw===CUR&&P.am[CUR]<_sv.amv)pop(e);_sv.amv=P.am[CUR];_sv.amw=CUR;e.textContent=W.melee?'근접':P.am[CUR]}
    e=P.am[CUR]<W.low&&P.rel<=0?'low':'';if(_sv.amc!==e){_sv.amc=e;$('am').className=e}
    e=W.melee?'—':P.rs[CUR];if(_sv.arv!==e){_sv.arv=e;$('ar').textContent=e}
    if(_sv.wvv!==wave){_sv.wvv=wave;$('wv').textContent=Math.max(1,wave)}
    if(_sv.klv!==kills){e=$('kl');if(kills>_sv.klv)pop(e,[{transform:'scale(1.3)',color:'#F0CC55'},{transform:'none',color:'#EEECE9'}]);_sv.klv=kills;e.textContent=kills}
    var h='';
    if(P.rel>0)h+=chip('reload','재장전','rl');else if(P.am[CUR]<W.low)h+=chip('alert','탄약 부족','wr');
    if(pw)h+=chip('pw','강화탄 '+pw+'초','bf');if(vp)h+=chip('hp','흡혈 '+vp+'초','bf');if(sl)h+=chip('time','감속 '+sl+'초','bf');if(ov)h+=chip('pw','과열 '+ov+'초','bf');
    if(dn)h+=chip('drone',dn);h+=chip('gren',P.gr);
    if(SV){h+=chip('med',INV.med)+chip('plate',INV.plate)+(INV.key?chip('key',INV.key):'')+chip('scrap',INV.scrap);if(INV.mods.length)h+=chip('chip',INV.mods.length+'/'+INV.mslot)}
    if(SV&&P.ch>.5)h+=chip('crouch','웅크림','bf');
    if(CUR===0)h+=chip('alt',P.ac<=0?'유탄':'',P.ac<=0?'':'dim');h+=chip('dash','',P.dc>0?'dim':'');
    if(_sv.rlh!==h){_sv.rlh=h;$('rl').innerHTML=h}
    if(SV)svHud();if(LPF&&AC)LPF.frequency.setTargetAtTime(P.hp<25?1500:SV&&SUP>.6?5200:20000,AC.currentTime,.25); /* 빈사 · 제압 상태에서는 소리가 먹먹해짐 */
  }
  st('hurt','opacity',hurt>0?(hurt*.8).toFixed(2):'0');
  /* 재장전 진행: 조준점 둘레의 고리 */
  var rl=P.rel>0&&swT<=0,rt=P.rsh?shellT()+.22:relT(CUR);st('rr','opacity',rl?'1':'0');if(rl)st('rrp','strokeDashoffset',(119.4*Math.max(0,Math.min(1,P.rel/rt))).toFixed(1));
  if(SV)st('alf','width',(AL===2?100:Math.round(DET*100))+'%');
  if(CFG.mini&&tNow-mmT>.1){mmT=tNow;drawMini()}
  var bo=!!(bossB&&bossB.die<=0);if($('boss').hidden===bo)bossVis(bo);
  if(bo){var bw=Math.max(0,bossB.hp/bossB.mhp*100).toFixed(1)+'%';st('bbi','width',bw);st('bbl','width',bw);var bt=BT[bossB.tp].n+(bossB.inv?' · 방어막':bossB.vent>0?' · 과열':bossB.stg>0?' · 빈틈':bossB.bur>.9?' · 잠행':bossB.scr>0?' · 비명 충전':'')+' · '+Math.max(0,Math.ceil(bossB.hp));if(_sv.bn!==bt){_sv.bn=bt;$('bn').textContent=bt;$('boss').className=bossB.inv?'inv':bossB.vent>0?'vent':''}}
}

