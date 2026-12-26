/* ================= 무한 맵 전술 AI ================= */
/* 아케이드의 '보이면 몰려오는' 행동 대신, 분대 단위로 초소를 지키다 소리와 시야로 상황을 파악하고 엄폐하며 싸운다.
   - 분대 상태: 0 평시(초소 · 순찰) · 1 경계(hold 제자리 엄폐 / 수색 출동) · 2 교전
   - 총성은 주변 분대를 경계시키지만 수색에 나서는 분대는 한 번에 DIR.cap개로 제한 → 첫 교전에 전원이 몰리지 않음
   - 사격권(TOK): 동시에 몸을 내밀고 쏘는 적의 수를 제한. 나머지는 엄폐 유지 · 장전 · 자리 이동
   - 엄폐: 웅크리면 가려지고 일어서면 쏠 수 있는 낮은 엄폐물(tp 0), 옆으로 한 걸음 나와 쏘는 모서리(tp 1), 숨기만 하는 곳(tp -1) */
var SQ=[],TOK=0,DTK=0,DIR={t:0,cap:1},SUP=0,PEX=0,PEXn=0,PMV=0,PST=0,PAX=0,PAZ=0,DET=0,DETn=0,AL=0,MARK=0,GCD=0,TSN=0,EYE=1.6,cvT=0,CLM={},cvD=null,cvP=null,B0={y:0},
    /* pr 선호 교전 거리 · bu 한 번에 쏘는 발수 · rof 발사 간격 · acc 명중률 · dm 피해 · cl 다음 사격까지 엄폐 시간 · mg 장전 전 사격 횟수 · adv 전진 성향 · rs 이동 속도
       aim 조준 예고 · sup 보이지 않아도 제압 사격 · push 돌입 · gl 수류탄 · fl 우회 */
    ROLE={rifle:{pr:[10,22],bu:[3,5],rof:.12,acc:.5,dm:8,cl:[1.6,2.8],mg:4,adv:.4,rs:3.9},
      flank:{pr:[6,14],bu:[5,8],rof:.075,acc:.4,dm:5,cl:[1.2,2.2],mg:3,adv:.85,rs:4.6,fl:1},
      supp:{pr:[14,30],bu:[14,22],rof:.085,acc:.24,dm:6,cl:[2.6,4],mg:2,adv:.1,rs:2.8,sup:1},
      marks:{pr:[22,48],bu:[1,1],rof:.5,acc:.9,dm:32,cl:[2.8,3.8],mg:3,adv:.2,rs:3.4,aim:1.3},
      breach:{pr:[3,9],bu:[1,1],rof:.8,acc:.78,dm:19,cl:[1,1.6],mg:5,adv:1,rs:4.4,push:1},
      gren:{pr:[12,24],bu:[2,3],rof:.16,acc:.4,dm:7,cl:[2,3],mg:4,adv:.2,rs:3.6,gl:1},
      tech:{pr:[12,22],bu:[3,4],rof:.13,acc:.45,dm:7,cl:[1.8,3],mg:4,adv:.2,rs:3.7},
      lead:{pr:[10,20],bu:[3,5],rof:.11,acc:.58,dm:9,cl:[1.4,2.4],mg:4,adv:.3,rs:3.9},
      medic:{pr:[14,24],bu:[2,3],rof:.16,acc:.35,dm:6,cl:[2.4,3.6],mg:4,adv:0,rs:4},
      pyro:{pr:[3,7.5],bu:[2,3],rof:.2,acc:.35,dm:5,cl:[1.2,2],mg:99,adv:1,rs:3.5,push:1},
      riot:{pr:[4.5,9],bu:[1,2],rof:.42,acc:.45,dm:8,cl:[.9,1.5],mg:9,adv:1,rs:1.9},
      jugg:{pr:[6,16],bu:[22,30],rof:.07,acc:.34,dm:6,cl:[1.8,2.6],mg:99,adv:1,rs:1.7,aim:.8}};
function tacReset(){SQ=[];TOK=0;DTK=0;DIR={t:9,cap:1+(Z.d>=5?1:0)+(Z.d>=11?1:0)+(Z.d>=21?1:0),q:0};CLM={};MARK=0;GCD=4;TSN=0;DET=DETn=0;AL=0;PEX=0;PST=0;PAX=P?P.x:0;PAZ=P?P.z:0}
/* ---------- 분대 ---------- */
function sqNew(x,z){var s={m:[],st:0,hold:1,px:x,pz:z,ls:0,t:0,fd:null,fn:-1,lead:null,sn:0,mv:null,hx:x,hz:z};SQ.push(s);return s}
function sqJoin(s,b){b.sq=s;s.m.push(b);b.ai='guard';b.t=1+Math.random()*4;b.hx=b.x;b.hz=b.z;b.det=0;b.kn=0;b.kA=0;b.aim=0;b.aA=0;b.mag=(ROLE[b.tc]||ROLE.rifle).mg;b.rl=0;b.rv=0;
  b.vt=Math.random()*.2;b.idle=0;b.cv=null;b.cd2=0;b.ex=0;b.ct=0;b.thr=0;b.dep=0;if(b.tc==='lead')s.lead=b}
function dirAct(){var q,n=0;for(q=0;q<SQ.length;q++)if(SQ[q].m.length&&(SQ[q].st===2||SQ[q].st===1&&!SQ[q].hold))n++;return n}
function sqAlert(s,lv,x,z){
  var q,b;if(!s||!s.m.length)return;
  if(lv===2){
    if(s.st<2){s.st=2;s.hold=0;s.ls=0;s.sn=1;if(tNow-barkT>.6){barkT=tNow;sBark(s.m[0])}
      for(q=0;q<s.m.length;q++){b=s.m[q];if(b.ai==='guard'||b.ai==='hunt'||b.ai==='walk'){b.ai='react';b.t=.2+Math.random()*.7;b.pt=null}}}
    s.px=x;s.pz=z;
  }else if(s.st===0){s.st=1;s.hold=1;s.px=x;s.pz=z;s.t=0;
    for(q=0;q<s.m.length;q++){b=s.m[q];b.ai='react';b.t=.5+Math.hypot(x-b.x,z-b.z)/30+Math.random()*.9;b.pt=null}}
  else if(s.st===1){s.px=x;s.pz=z;s.t=Math.min(s.t,8)}
}
function sqNear(s,x,z){var q,d,m=1e9;for(q=0;q<s.m.length;q++){d=Math.hypot(x-s.m[q].x,z-s.m[q].z);if(d<m)m=d}return m}
/* 수색에 나설 분대 하나를 고름: 출동 중인 분대가 상한 미만일 때만 */
function tacCall(x,z,force){
  var q,s,d,best=null,bd=1e9;if(!force&&dirAct()>=DIR.cap)return false;
  for(q=0;q<SQ.length;q++){s=SQ[q];if(!s.m.length||s.st===2||s.st===1&&!s.hold)continue;d=sqNear(s,x,z);if(d<bd){bd=d;best=s}}
  if(!best)return false;
  if(best.st===0)sqAlert(best,1,x,z);best.hold=0;best.px=x;best.pz=z;best.t=0;best.arr=0;return true;
}
/* 소리: 반경 안의 분대는 경계. 가장 가까운 분대 하나만 확인하러 옴 */
function tacNoise(r){
  var q,s,d,e;if(r<3||!SQ.length)return;e=r>20?3.5:1.5;
  for(q=0;q<SQ.length;q++){s=SQ[q];if(!s.m.length||s.st===2)continue;d=sqNear(s,P.x,P.z);if(d>r)continue;
    sqAlert(s,1,P.x+(Math.random()-.5)*e,P.z+(Math.random()-.5)*e)}
  if(r>=6)tacCall(P.x,P.z);
}
/* 깊이에 따른 상한. 24구역 뒤에도 위협이 계속 오르도록 13·19·21·25구역에서 한 단계씩 올림 */
function tokMax(){return 2+(Z.d>=5?1:0)+(Z.d>=13?1:0)+(Z.d>=25?1:0)+(Z.kind==='elite'?1:0)}
function dmgK(){return 1+(Z.d<=24?Math.min(.8,(Z.d-1)*.035):Math.min(1.4,.8+(Z.d-24)*.015))}
function tokTake(b){if(b.tk)return true;if(TOK>=tokMax())return false;TOK++;b.tk=1;return true}
function pushTake(b){if(b.pk)return true;if(DTK>=1+(Z.d>=6?1:0)+(Z.d>=19?1:0))return false;DTK++;b.pk=1;return true}
function tokFree(b){if(b.tk){b.tk=0;TOK=Math.max(0,TOK-1)}if(b.pk){b.pk=0;DTK=Math.max(0,DTK-1)}}
/* ---------- 이동 ---------- */
function tacTurn(b,rot,dt,rate){var d=rot-b.rot;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;var m=(rate||7)*dt;b.rot+=Math.max(-m,Math.min(m,d))}
function tacStep(b,tx,tz,spd,dt,nt){var x=tx-b.x,z=tz-b.z,l=Math.hypot(x,z);if(l<.14)return true;var s=Math.min(l,spd*dt);move(b,x/l*s,z/l*s,b.r);if(!nt)tacTurn(b,Math.atan2(x,z),dt,9);return false}
/* 흐름장(목표까지의 거리)을 따라 한 칸씩 내려감 */
function tacFlow(b,DD,spd,dt,nt){
  var c=nodeOf(b),bn=-1,bv=DD[c],ls=adj[c],w,cc,tx,tz,own,hx,hz;if(!ls)return false;
  for(w=0;w<ls.length;w++)if(DD[ls[w]]<bv){bv=DD[ls[w]];bn=ls[w]}
  if(bn<0)return false;
  cc=bn>>1;tx=(cc%MW+.5)*CS;tz=((cc/MW|0)+.5)*CS;own=c>>1;hx=(own%MW+.5)*CS;hz=((own/MW|0)+.5)*CS;
  if(!clearLine(b,tx,tz,b.r)&&Math.hypot(hx-b.x,hz-b.z)>.25){tx=hx;tz=hz}
  tacStep(b,tx,tz,spd,dt,nt);return true;
}
function sqFlow(s){var e={x:s.px,z:s.pz,y:0},n=nodeOf(e);if(!s.fd||s.fd.length!==NN){s.fd=new Int16Array(NN);s.fn=-1}if(n!==s.fn){s.fn=n;flow(e,s.fd)}return s.fd}
/* 엄폐 위치까지: 찾을 때 만든 경로의 칸 중심을 차례로 지나 마지막에 목표 지점으로 */
function tacPath(b,spd,dt){
  var cv=b.cv,p=cv.path,n,tx,tz;
  if(p&&b.pi<p.length){n=p[b.pi]>>1;tx=(n%MW+.5)*CS;tz=((n/MW|0)+.5)*CS;if(Math.hypot(tx-b.x,tz-b.z)<(b.pi<p.length-1?.6:.3))b.pi++;else tacStep(b,tx,tz,spd,dt);return false}
  return tacStep(b,cv.x,cv.z,spd,dt);
}
/* 엄폐 위치 탐색: 현재 칸에서 몇 칸 이내의 지상 칸마다 중심과 네 방향 지점을 검사. tx,tz 위협 위치 */
function findCover(b,tx,tz,R,adv){
  var n0=nodeOf(b),q=[n0],h=0,a,l,i,k,best=null,bs=-1e9,ty=P.y+EYE-.15,cx,cz,x,z,dT,tp,ux,uz,kx,kz,sc0,key,mid=(R.pr[0]+R.pr[1])/2,span=R.pr[1]-R.pr[0]+4,d0=Math.hypot(tx-b.x,tz-b.z)||1,px2,pz2,c;
  if(n0&1||!adj[n0])return null;
  if(!cvD||cvD.length!==NN){cvD=new Int16Array(NN);cvP=new Int32Array(NN)}cvD.fill(-1);cvD[n0]=0;cvP[n0]=-1;
  while(h<q.length){a=q[h++];if(cvD[a]>=5)continue;l=adj[a];for(i=0;i<l.length;i++)if(cvD[l[i]]<0&&!(l[i]&1)){cvD[l[i]]=cvD[a]+1;cvP[l[i]]=a;q.push(l[i])}}
  for(h=0;h<q.length;h++){a=q[h];cx=(a>>1)%MW;cz=(a>>1)/MW|0;if(MDEF.tag&&MDEF.tag[cz*MW+cx])continue; /* 연결 통로 · 숨은 방 제외 */
    for(k=0;k<5;k++){x=(cx+.5)*CS+(k===1?1:k===2?-1:0);z=(cz+.5)*CS+(k===3?1:k===4?-1:0);
      dT=Math.hypot(tx-x,tz-z);if(dT<4.5)continue;
      key=Math.round(x*2)+'_'+Math.round(z*2);c=CLM[key];if(c&&c!==b&&c.die<=0||key===b.bad)continue;
      if(!ok(B0,x,z,b.r))continue;
      if(los(x,.95,z,tx,ty,tz))continue;                 /* 웅크려도 보이면 엄폐가 아님 */
      tp=-1;
      if(los(x,1.62,z,tx,ty,tz))tp=0;                    /* 일어서면 사격 가능 */
      else{ux=(tx-x)/dT;uz=(tz-z)/dT;for(i=-1;i<2&&tp<0;i+=2){px2=x-uz*i*1.15;pz2=z+ux*i*1.15;
        if(ok(B0,px2,pz2,b.r)&&los(px2,1.5,pz2,tx,ty,tz)){B0.x=x;B0.z=z;if(clearLine(B0,px2,pz2,b.r)){tp=1;kx=px2;kz=pz2}}}}
      sc0=(tp===0?3:tp===1?2.5:.7)-Math.abs(dT-mid)/span*1.7-cvD[a]*.2+Math.random()*.5;
      if(dT<R.pr[0])sc0-=1.4;if(dT>R.pr[1]+8)sc0-=1.6;
      if(adv)sc0+=(d0-dT)*.12;                           /* 전진: 더 가까운 곳 선호 */
      if(R.fl)sc0+=(1-((x-tx)*(b.x-tx)+(z-tz)*(b.z-tz))/(dT*d0))*1.1; /* 우회: 지금과 다른 각도 선호 */
      if(sc0>bs){bs=sc0;best={x:x,z:z,tp:tp,px:kx,pz:kz,n:a,k:key}}}}
  if(!best)return null;
  best.path=[];a=best.n;while(a>=0&&a!==n0){best.path.push(a);a=cvP[a]}best.path.reverse();CLM[best.k]=b;
  return best;
}
/* ---------- 사격 ---------- */
/* aimed: 몸이 향한 방향으로만 쏘는 화기(미니건). 표적이 사선에서 벗어나 있으면 빗나감 */
function tacShot(b,R,d,see,aimed){
  var sc=b.sc,ca=Math.cos(b.rot),sa=Math.sin(b.rot),gx=b.x+(ca*.3+sa*.9)*sc,gz=b.z+(-sa*.3+ca*.9)*sc,gy=b.y+(b.kA>.5?.95:1.3)*sc,
      ty=P.y+.95-.4*P.ch,tx=P.x,tz=P.z,s=b.sq,bl,bx,by,bz,bt,ix,iy,iz,ch,off;
  b.fl=.07;sBot(b);
  if(!see&&s){tx=s.px+(Math.random()-.5)*1.8;tz=s.pz+(Math.random()-.5)*1.8}
  if(aimed){bl=Math.atan2(tx-b.x,tz-b.z)-b.rot;while(bl>Math.PI)bl-=6.2832;while(bl<-Math.PI)bl+=6.2832;if(Math.abs(bl)>.2){tx=b.x+sa*d;tz=b.z+ca*d;see=false}}
  if(!see||!los(gx,gy,gz,tx,ty,tz)){ /* 엄폐물이나 빈 곳에 박히는 탄: 가까우면 제압 효과 */
    bl=Math.hypot(tx-gx,ty-gy,tz-gz)||1;bx=(tx-gx)/bl;by=(ty-gy)/bl;bz=(tz-gz)/bl;bt=ray(gx,gy,gz,bx,by,bz,bl+6);if(bt<0)bt=bl+6;
    ix=gx+bx*bt;iy=gy+by*bt;iz=gz+bz*bt;btr(gx,gy,gz,ix,iy,iz);puff(ix,iy,iz,4,2.2,1,.85,.6,.28);
    if(Math.hypot(ix-P.x,iz-P.z)<3.2){SUP=Math.min(1,SUP+.09);if(Math.random()<.5)sRico(ix,iz)}
    return false}
  ch=R.acc*Math.max(.3,1.1-d/(R.pr[1]*1.5+12))*(.42+.58*Math.min(1,PEX))*(P.ch>.5?.82:1)*(PMV>4.6?.72:1)*(MARK>0?1.25:1)*(s&&s.lead?1.12:1)*(b.el?1.15:1)*[.8,1,1.15][CFG.diff];
  if(Math.random()<ch){btr(gx,gy,gz,P.x+(Math.random()-.5)*.3,P.y+1.2-.4*P.ch,P.z+(Math.random()-.5)*.3);SUP=Math.min(1,SUP+.14);hitBy=BT[b.tp].n;
    return hurtT(Math.round(R.dm*dmgK()),b.x,b.z)}
  off=1+Math.random()*.8;btr(gx,gy,gz,P.x+(Math.random()-.5)*off*2,P.y+1.2+(Math.random()-.5)*off,P.z+(Math.random()-.5)*off*2);
  sWhiz(sp(b.x,b.z).pan*-.6);SUP=Math.min(1,SUP+.07);return false;
}
/* 장갑 · 약점 · 기습 보정 */
function tacArmor(b,amt,src){
  var k=b.tc,s=b.sq,dx=P.x-b.x,dz=P.z-b.z,d=Math.hypot(dx,dz)||1,dot=(dx*Math.sin(b.rot)+dz*Math.cos(b.rot))/d;
  if(s&&s.st<2&&!src&&!b.boss){amt*=(melA>0?4:2.2)*MV.amb;if(tNow-invN>1){invN=tNow;note('기습 · 추가 피해')}}
  if(k==='jugg'&&!src){if(dot>.3){amt*=.45;if(tNow-invN>2.5){invN=tNow;note('중장갑 · 등 뒤 탄통 공략')}}else if(dot<-.35)amt*=1.9}
  else if(k==='b1'){if(b.vent>0)amt*=1.6;else if(src)amt*=.5;else if(dot>.2){amt*=.22;if(tNow-invN>2.5){invN=tNow;note('정면 장갑 · 후면 방열판이나 과열 때 공략')}}else amt*=dot<-.4?1.5:.6}
  else if(k==='b3'&&b.vz<=0&&b.st!==1)amt*=.5;
  else if(k==='b4'){if(b.stg>0)amt*=1.6;else if(src)amt*=.6;else if(dot>.2){amt*=.18;if(tNow-invN>2.5){invN=tNow;note('방패 정면 · 돌진을 피한 뒤나 측후면 공략')}}else amt*=dot<-.3?1.4:.85}
  else if(k==='b5'){if(!src)amt*=dot<-.35?1.6:dot>.45?.5:1}
  else if(k==='b6'){if(b.stg>0)amt*=1.6;else if(b.scr>0)amt*=1.25}
  return amt;
}
function tacDeath(b){
  var s=b.sq,q,o;tokFree(b);if(b.cv&&b.cv.k)delete CLM[b.cv.k];b.dv=Math.random()*3|0;b.ch=0;
  if(!s)return;q=s.m.indexOf(b);if(q>=0)s.m.splice(q,1);if(s.mv===b)s.mv=null;
  if(s.lead===b){s.lead=null;for(q=0;q<s.m.length;q++){o=s.m[q];tokFree(o);o.t=(o.t||0)+2.5;if(o.ai==='peek'||o.ai==='aim'||o.ai==='fire'){o.ai='back';o.ch=0}}if(s.m.length)note('분대장 제거 · 분대 동요')}
  if(s.st===0)sqAlert(s,1,b.x,b.z); /* 쓰러진 동료를 알아챔 */
}
/* ---------- 개체별 행동 ---------- */
function guardIdle(b,dt){
  b.kn=0;b.aim=0;b.t-=dt;var o,tx,tz;
  if(b.pt){b.pg+=dt;if(tacStep(b,b.pt[0],b.pt[1],1.4,dt)||b.pg>5){b.pt=null;b.t=1.5+Math.random()*4}}
  else if(b.t<=0){if(!(nodeOf(b)&1)&&Math.random()<.55){o=Math.random()*6.283;tx=b.hx+Math.cos(o)*(1+Math.random()*4);tz=b.hz+Math.sin(o)*(1+Math.random()*4);
      if(clearLine(b,tx,tz,b.r)){b.pt=[tx,tz];b.pg=0}else b.t=.5}
    else{b.lk=b.rot+(Math.random()-.5)*2.4;b.t=1.5+Math.random()*3}}
  else if(b.lk!==undefined)tacTurn(b,b.lk,dt,1.6);
}
function manTick(b,dt,d,see){
  var s=b.sq,R=ROLE[b.tc],ai=b.ai,cv=b.cv,q,o,rot=Math.atan2(P.x-b.x,P.z-b.z),trot=Math.atan2(s.px-b.x,s.pz-b.z),run=R.rs*(b.el?1.08:1),tx,tz,up=nodeOf(b)&1,sx,sy,sz,l;
  if(b.thr>0)b.thr-=dt;b.cd2-=dt;
  if(b.dep>0){ /* 공병: 포탑 설치(웅크린 채 무방비) */
    b.dep-=dt;b.kn=1;b.aim=0;if(b.dep<=0){o=addBot('sentry',[Math.floor(b.x/CS),Math.floor(b.z/CS),0],1+.06*(Z.d-1));o.x=b.x+Math.sin(b.rot)*1.1;o.z=b.z+Math.cos(b.rot)*1.1;spawnFix(o,b.x,b.z);o.idle=0;o.cd=1;TSN++;note('적 공병 · 포탑 설치');clack(0,900,.2,2)}
    return false}
  if(ai==='guard'){guardIdle(b,dt);return false}
  if(ai==='react'){b.t-=dt;b.aim=1;tacTurn(b,trot,dt,5);if(b.t<=0)b.ai=up?'hold':s.st===2||s.hold?'seek':'hunt';return false}
  if(s.st===1&&!s.hold&&(ai==='hide'||ai==='hold')&&!up)b.ai=ai='hunt';
  if(ai==='hunt'){ /* 수색: 마지막으로 파악한 위치까지 걸어가 둘러봄 */
    b.kn=0;b.aim=.6;if(s.st===2||s.hold){b.ai='seek';return false}
    o=Math.hypot(s.px-b.x,s.pz-b.z);
    if(o<4||o<13&&los(b.x,b.y+1.6,b.z,s.px,1.2,s.pz)){b.t2=(b.t2||0)+dt;tacTurn(b,trot+Math.sin(tNow*1.1+b.nid)*1.3,dt,2);if(b.t2>5){b.t2=0;s.hold=1;s.arr=1}}
    else{b.t2=0;if(!tacFlow(b,sqFlow(s),1.9+(s.m[0]===b?0:.3),dt)){s.hold=1;s.arr=1}}
    return false}
  if(ai==='seek'){b.aim=1;tacTurn(b,see?rot:trot,dt,6);
    if(cvT<=0){cvT=.06;if(cv&&cv.k)delete CLM[cv.k];cv=b.cv=findCover(b,s.px,s.pz,R,b.adv);b.adv=0;
      if(cv){b.ai='move';b.pi=0;b.mt=0}else{b.cv=null;b.ai='hold';b.t=.6+Math.random();if(s.mv===b)s.mv=null}}
    return false}
  if(ai==='move'){b.kn=0;b.aim=.5;b.mt+=dt;
    if(see&&d<6.5&&b.cd2<=0&&s.st===2&&!R.push){b.ai='aim';b.t=.25;b.ns2=0;b.cd2=2.5;return false} /* 가까이서 마주치면 즉시 응사 */
    if(tacPath(b,run,dt)){b.ai='hide';b.t=(R.cl[0]+Math.random()*(R.cl[1]-R.cl[0]))*.5;b.ct=.2;b.ex=0;b.ns=0;if(s.mv===b)s.mv=null;
      if(b.tc==='tech'&&!b.dp&&TSN<2&&s.st===2){b.dp=1;b.dep=2.2;b.rot=see?rot:trot}}
    else if(b.mt>8||b.sk>.8){b.sk=0;b.bad=cv.k;b.ai='seek'} /* 막힌 자리는 다시 고르지 않음 */
    return false}
  if(!cv)cv=b.cv={x:b.x,z:b.z,tp:0,k:''};
  if(ai==='hide'||ai==='hold'){
    b.kn=cv.tp===1?0:1;b.aim=.3;tacTurn(b,see?rot:trot,dt,5);b.t-=dt;if(b.rl>0){b.rl-=dt;if(b.rl<=0)b.mag=R.mg}
    b.ct-=dt;if(b.ct<=0){b.ct=.3; /* 엄폐가 뚫렸는지: 웅크린 높이로도 보이면 노출 */
      if(d<40&&los(P.x,P.y+EYE,P.z,b.x,b.y+.9,b.z)){b.ex+=.3;
        if(b.ex>.55&&ai!=='hold'&&s.st===2){b.ex=0;if(d<9&&b.rl<=0&&!R.push){b.ai='aim';b.t=.3;b.ns2=0}else b.ai='seek';return false}}else b.ex=0}
    if(s.st<2)return false;
    if(b.tc==='medic'){b.hc-=dt;if(b.hc<=0){b.hc=.5;b.tg=null;l=.9;for(q=0;q<bots.length;q++){o=bots[q];if(o!==b&&o.die<=0&&!o.boss&&o.tc&&o.sq&&o.hp<o.mhp*l&&Math.hypot(o.x-b.x,o.z-b.z)<12){l=o.hp/o.mhp;b.tg=o}}}
      if(b.tg){if(b.tg.die>0)b.tg=null;else b.tg.hp=Math.min(b.tg.mhp,b.tg.hp+16*dt)}}
    if(b.t<=0&&b.rl<=0){
      if(R.gl&&GCD<=0&&PST>2.2&&d>8&&d<27&&(see||s.ls<4)){GCD=6.5-Math.min(2.5,Z.d*.2);b.thr=.6;b.kn=0;b.rot=rot;lob(b);b.t=2.5+Math.random();return false}
      if(R.push){if(pushTake(b)){b.ai='rush';b.t=8;b.cd=.6;b.fp=.4;return false}b.t=.8+Math.random();if(d>R.pr[1]+4)return false}
      if((see||R.sup&&s.ls<5||s.ls<2.5&&d<R.pr[1]+14)&&tokTake(b)){b.ai='peek';b.t=.28+Math.random()*.15;b.ns=0}
      else{b.t=.35+Math.random()*.5;
        if(!see){b.ns=(b.ns||0)+1;if(b.ns>4&&!s.mv&&ai!=='hold'&&R.adv>0){b.ns=0;s.mv=b;b.adv=1;b.ai='seek'}}else b.ns=0}} /* 사선이 안 나오면 한 명씩 자리 이동 */
    return false}
  if(ai==='rush'){ /* 돌입: 사격권과 별개로 한두 명만 밀고 들어옴 */
    b.kn=0;b.aim=1;b.t-=dt;b.cd-=dt;
    if(b.tc==='pyro'){
      if(see&&d<7.8){tacTurn(b,rot,dt,5);if(d>3.5)tacFlow(b,dist,run*.5,dt);b.fp-=dt;
        if(b.fp<=0){b.ft=(b.ft||0)+dt;b.fl=.1;sx=Math.sin(b.rot);sz=Math.cos(b.rot);sy=b.y+1.25*b.sc;
          puff(b.x+sx*1.1,sy,b.z+sz*1.1,2,2.2,1,.5+Math.random()*.3,.15,.35+d*.03,sx*12,(P.y+1-sy)/Math.max(1,d)*12+.6,sz*12);
          b.fd=(b.fd||0)+dt;if(b.fd>.2){b.fd=0;o=sp(b.x,b.z);nz(.2,.16*Math.min(1,o.att*2),'bandpass',500+Math.random()*300,1400,{q:.8,pan:o.pan});SUP=Math.min(1,SUP+.1);hitBy=BT.pyro.n+' 화염';if(hurtT(5+Math.min(4,Z.d*.3),b.x,b.z))return true}
          if(b.ft>1.7){b.ft=0;b.fp=1.1}}}
      else tacFlow(b,dist,run,dt)}
    else if(see&&d<R.pr[1]){tacTurn(b,rot,dt,6);if(d>R.pr[0]+1)tacFlow(b,dist,run*.6,dt);if(b.cd<=0){b.cd=R.rof*(1+Math.random()*.4);if(tacShot(b,R,d,see))return true}}
    else tacFlow(b,dist,run,dt);
    if(b.t<=0||b.hp<b.mhp*.3){tokFree(b);b.adv=0;b.ai='seek'}
    return false}
  if(ai==='peek'){b.aim=1;b.kn=0;b.t-=dt;if(cv.tp===1)tacStep(b,cv.px,cv.pz,2.6,dt);tacTurn(b,see?rot:trot,dt,7);
    if(b.t<=0){b.ai='aim';b.t=R.aim||.3+Math.random()*.3;b.ns2=0;if(R.aim)sCharge(b,b.t)}return false}
  if(ai==='aim'){b.aim=1;b.kn=0;tacTurn(b,see?rot:trot,dt,8);b.t-=dt;if(R.aim)b.ch=Math.max(.01,1-b.t/R.aim);
    if(!see&&!R.sup){b.ns2+=dt;if(b.ns2>.8){b.ch=0;tokFree(b);b.ai='back';b.t=.5+Math.random()*.8}}
    else if(b.t<=0){b.ch=0;b.ai='fire';b.bn=R.bu[0]+(Math.random()*(R.bu[1]-R.bu[0]+1)|0);b.cd=0}
    return false}
  if(ai==='fire'){b.aim=1;tacTurn(b,see?rot:trot,dt,5);b.cd-=dt;
    if(b.cd<=0){b.cd=R.rof*(.85+Math.random()*.3);b.bn--;if(tacShot(b,R,d,see))return true;
      if(b.bn<=0){tokFree(b);b.mag--;if(b.mag<=0)b.rl=1.8+Math.random()*.8;b.ai='back';b.t=(R.cl[0]+Math.random()*(R.cl[1]-R.cl[0]))*(s.lead?.8:1);b.sn2=(b.sn2||0)+1;b.nx=null;
        if(!s.mv&&(Math.random()<R.adv*.45&&d>R.pr[0]+2||b.tc==='marks'&&b.sn2%2===0)){b.adv=b.tc==='marks'?0:1;s.mv=b;b.nx='seek'}}}
    return false}
  if(ai==='back'){b.aim=.5;if(cv.tp!==1||tacStep(b,cv.x,cv.z,2.8,dt)){b.ai=b.nx||(cv.k?'hide':'hold');b.nx=null;b.ct=.3}return false}
  b.ai='seek';return false;
}
/* 방패병 · 중장 돌격병: 엄폐 없이 정면으로 천천히 압박. 몸을 돌리는 속도가 느려 측면과 후면이 약점 */
function walkTick(b,dt,d,see){
  var s=b.sq,R=ROLE[b.tc],rot=Math.atan2(P.x-b.x,P.z-b.z);b.kn=0;
  if(s.st<2){if(b.ai==='react'){b.t-=dt;b.aim=1;if(b.t<=0)b.ai='walk'}else if(s.st===1&&!s.hold){b.aim=.6;if(!tacFlow(b,sqFlow(s),1.5,dt)){s.hold=1}}else if(s.st===1)b.aim=.6;else guardIdle(b,dt);return false}
  b.aim=1;b.cd-=dt;
  if(see){tacTurn(b,rot,dt,b.tc==='jugg'?1.4:2.1);if(d>R.pr[0])tacFlow(b,dist,R.rs,dt)}else tacFlow(b,dist,R.rs,dt);
  if(b.bn>0&&b.fr){if(b.cd<=0){b.cd=R.rof;b.bn--;if(tacShot(b,R,d,see,1))return true;if(b.bn<=0){b.fr=0;tokFree(b);b.t=R.cl[0]+Math.random()*(R.cl[1]-R.cl[0])}}}
  else{b.t-=dt;
    if(b.sp2>0){b.sp2-=dt;b.ch=Math.max(.01,1-b.sp2/R.aim);if(b.sp2<=0){b.ch=0;b.fr=1;b.bn=R.bu[0]+(Math.random()*(R.bu[1]-R.bu[0]+1)|0)}} /* 미니건 예열 */
    else if(b.t<=0&&see&&d<b.rng+8&&(d<7||tokTake(b))){if(R.aim){b.sp2=R.aim;sCharge(b,R.aim)}else{b.fr=1;b.bn=R.bu[0]+(Math.random()*(R.bu[1]-R.bu[0]+1)|0)}}}
  return false;
}
/* 추적견: 엄폐한 플레이어를 몰아내는 빠른 근접형. 동시에 달려드는 수 제한, 물고 빠짐 */
function dogTick(b,dt,d,see){
  var s=b.sq,rot=Math.atan2(P.x-b.x,P.z-b.z),ux=(P.x-b.x)/d,uz=(P.z-b.z)/d;b.cd-=dt;
  if(s.st<2){if(b.ai==='react'){b.t-=dt;if(b.t<=0)b.ai='run'}else if(s.st===1&&!s.hold){if(!tacFlow(b,sqFlow(s),2.4,dt))s.hold=1}else if(s.st===0)guardIdle(b,dt);return false}
  if(b.rt>0){b.rt-=dt;move(b,-ux*4.5*dt,-uz*4.5*dt,b.r);b.rot=rot;return false}
  if(!pushTake(b)){if(d>15)tacFlow(b,dist,3,dt);else tacTurn(b,rot,dt,4);return false}
  if(d<1.7&&Math.abs(P.y-b.y)<1.6){tacTurn(b,rot,dt,10);if(b.cd<=0){b.cd=.8;b.fl=.14;sSlash(b);hitBy=BT.k9.n;if(hurtT(9+Math.min(6,Z.d*.5),b.x,b.z))return true;if(Math.random()<.45){b.rt=.7;tokFree(b)}}}
  else if(see&&d<9&&clearLine(b,P.x-ux*.9,P.z-uz*.9,b.r))tacStep(b,P.x,P.z,6.2,dt);
  else tacFlow(b,dist,6.2,dt);
  return false;
}
/* 암살조: 플레이어가 바라보는 동안에는 멈춰 숨고, 시선이 비면 접근. 공격 직전에 모습이 드러남 */
function ghostTick(b,dt,d,see){
  var s=b.sq,rot=Math.atan2(P.x-b.x,P.z-b.z),ux=(P.x-b.x)/d,uz=(P.z-b.z)/d,look;b.cd-=dt;b.kn=0;
  if(s.st<2){if(b.ai==='react'){b.t-=dt;if(b.t<=0)b.ai='run'}else if(s.st===1&&!s.hold){if(!tacFlow(b,sqFlow(s),2,dt))s.hold=1}else if(s.st===0)guardIdle(b,dt);return false}
  if(b.rt>0){b.rt-=dt;move(b,-ux*5*dt,-uz*5*dt,b.r);return false}
  if(b.wd>0){b.wd-=dt;b.fl=.1;tacTurn(b,rot,dt,12);
    if(b.wd<=0){if(d<2.7&&Math.abs(P.y-b.y)<1.7){sSlash(b);hitBy=BT.ghost.n;if(hurtT(20+Math.min(10,Z.d),b.x,b.z))return true}b.rt=1.2}return false}
  if(d<2.2&&Math.abs(P.y-b.y)<1.7&&b.cd<=0){b.cd=2.2;b.wd=.4;sBark(b);return false}
  look=see&&d<16&&(Math.sin(P.yaw)*ux+Math.cos(P.yaw)*uz)>.82;
  if(look&&d>3){b.kn=1;return false}
  if(see&&d<7&&clearLine(b,P.x-ux*.8,P.z-uz*.8,b.r))tacStep(b,P.x,P.z,4.6,dt);else tacFlow(b,dist,3.6,dt);
  return false;
}
/* 정찰 드론: 무장은 없지만 플레이어를 포착하면 분대를 부르고 적의 명중률을 올림 */
function scoutTick(b,dt,d,see){
  var s=b.sq,rot=Math.atan2(P.x-b.x,P.z-b.z),ux=(P.x-b.x)/d,uz=(P.z-b.z)/d,fa,o,tx,tz;
  b.y+=(3.1-b.y)*Math.min(1,dt*2);b.ph+=dt*30;b.vy=0;
  if(see&&d<20){b.sp1=(b.sp1||0)+dt;b.rot=rot;b.st-=dt;if(b.st<=0){b.sd=-b.sd;b.st=1.5+Math.random()*2}
    if(b.sp1>.9){MARK=1.5;b.fl=.1;if(!b.mk){b.mk=1;note('정찰 드론에 포착 · 적 명중률 상승');sBeep(b);tacCall(P.x,P.z,1);if(s)sqAlert(s,1,P.x,P.z)}}
    fa=d>12?1:d<8?-1:0;move(b,(ux*fa-uz*b.sd*.7)*3*dt,(uz*fa+ux*b.sd*.7)*3*dt,b.r)}
  else{b.sp1=Math.max(0,(b.sp1||0)-dt);b.mk=0;
    if(s&&s.st>=1&&!s.hold){if(!tacFlow(b,sqFlow(s),3.2,dt))b.rot+=dt}
    else{o=tNow*.35+b.nid;tx=b.hx+Math.cos(o)*5;tz=b.hz+Math.sin(o)*5;tacStep(b,tx,tz,2.4,dt)}}
  return false;
}
function mineTick(b,dt,d){
  b.cd-=dt;if(b.arm>0){b.arm-=dt;if(b.cd<=0){b.cd=.09;sBeep(b)}if(b.arm<=0){b.hp=0;KW='지뢰';killBot(b,b.x,b.y+.2,b.z)}}
  else if(d<2.5&&Math.abs(P.y-b.y)<1.5){b.arm=.6;note('지뢰 작동')}
  return false;
}
function tacTick(b,dt,qi){
  var k=b.tc,s=b.sq,dx=P.x-b.x,dz=P.z-b.z,d=Math.hypot(dx,dz)||1,ox=b.x,oz=b.z,see,r,o,b2,sx,sz,sl,eng;
  if(b.sk===undefined)b.sk=0;
  /* 보스는 순환할 때마다 빨라짐: 2회차(24구역~) 공격 간격 -15%, 3회차(42구역~) -25% */
  if(b.boss)dt*=Z.d>=78?1.333:Z.d>=42?1.176:1; /* 보스 6종이 한 바퀴 돌면(42구역~) 공격 간격 -15%, 두 바퀴(78구역~) -25% */
  if(k==='b1')r=bastTick(b,dt,d);else if(k==='b2')r=hiveTick(b,dt,d);else if(k==='b3')r=phanTick(b,dt,d);
  else if(k==='b4')r=wardTick(b,dt,d);else if(k==='b5')r=moleTick(b,dt,d);else if(k==='b6')r=sirenTick(b,dt,d);
  else if(k==='mine')return mineTick(b,dt,d);else if(k==='decoy')return decoyTick(b,dt,d);
  else if(!s){b.sq=s=sqNew(b.x,b.z);sqJoin(s,b);sqAlert(s,2,P.x,P.z);r=false} /* 전투 중 합류한 증원 */
  else{
    b.vt-=dt;if(b.vt<=0){b.vt=.11+Math.random()*.06;eng=s.st===2;
      b.vs=d<(eng?48:Z.th===ZTH.dark?13:21)&&(s.st>0||d<3.5||(dx*Math.sin(b.rot)+dz*Math.cos(b.rot))/d>.2)&&los(b.x,b.y+(b.fly?.3:(b.kA>.5?1:1.62)*b.sc),b.z,P.x,P.y+EYE-.12,P.z)}
    see=b.vs;if(b.rv>0)b.rv-=dt;if(see||s.st===2&&s.ls<1.5)b.rv=2.5;
    if(s.st<2){ /* 발각 게이지: 가까울수록, 경계 중일수록 빨리 참 */
      if(see){b.det+=dt*(d<5?8:Math.max(.25,1.7-d/14))*(s.st?2.4:1)*(P.ch>.5?.5:1)*MV.det;if(b.det>=1)sqAlert(s,2,P.x,P.z)}else b.det=Math.max(0,b.det-dt*.45);
      if(b.det>DETn)DETn=b.det;
      if(b.hp<b.mhp)sqAlert(s,2,P.x,P.z);
    }else if(see){s.sn=1;s.px=P.x;s.pz=P.z;PEXn=1}
    if(k==='scout')r=scoutTick(b,dt,d,see);else if(k==='k9')r=dogTick(b,dt,d,see);else if(k==='ghost')r=ghostTick(b,dt,d,see);
    else if(k==='riot'||k==='jugg')r=walkTick(b,dt,d,see);else r=manTick(b,dt,d,see);
  }
  if(r)return true;if(b.die>0)return false;
  if(!b.fly){
    for(o=0;o<qi;o++){b2=bots[o];if(b2.die>0||b2.fly||b2.tp==='pylon'||BT[b2.tp].stat)continue;sx=b.x-b2.x;sz=b.z-b2.z;sl=Math.hypot(sx,sz);
      if(sl<.9&&sl>.001&&Math.abs(b.y-b2.y)<1){move(b,sx/sl*dt*1.5,sz/sl*dt*1.5,b.r);move(b2,-sx/sl*dt*1.5,-sz/sl*dt*1.5,b2.r)}}
    grav(b,dt,b.r)}
  r=Math.hypot(b.x-ox,b.z-oz);b.ph+=r*2.6/b.sc;
  if(r<.004&&(b.ai==='move'||b.ai==='hunt'||b.ai==='rush'))b.sk+=dt;else b.sk=Math.max(0,b.sk-dt*2);
  b.kA+=Math.max(-dt*5,Math.min(dt*5,(b.kn||0)-(b.kA||0)));b.aA+=Math.max(-dt*6,Math.min(dt*6,(b.aim||0)-(b.aA||0)));
  return false;
}
/* 매 틱: 분대 상태 전이 · 증원 지휘 · 플레이어 쪽 수치(제압 · 노출 · 발각) */
function tacDirector(dt){
  var q,s,eng=0,act=0,b,n=0,lead=0,mv=Math.hypot(P.x-(P.lx===undefined?P.x:P.lx),P.z-(P.lz===undefined?P.z:P.lz))/Math.max(dt,.001);
  P.lx=P.x;P.lz=P.z;PMV+=(mv-PMV)*Math.min(1,dt*6);
  if(Math.hypot(P.x-PAX,P.z-PAZ)>2.5){PAX=P.x;PAZ=P.z;PST=0}else PST+=dt;
  cvT-=dt;GCD-=dt;if(MARK>0)MARK-=dt;SUP=Math.max(0,SUP-dt*.32);
  PEX=Math.max(0,Math.min(1,PEX+(PEXn?dt*1.1:-dt*2.2)));PEXn=0;DET=DETn;DETn=0;
  for(q=0;q<SQ.length;q++){s=SQ[q];if(!s.m.length)continue;n+=s.m.length;
    if(s.st===2){eng++;act++;if(s.lead)lead=1;if(s.sn)s.ls=0;else s.ls+=dt;s.sn=0;
      if(s.ls>7){s.st=1;s.hold=0;s.t=0;s.arr=0;for(b=0;b<s.m.length;b++){tokFree(s.m[b]);if(s.m[b].ai!=='guard')s.m[b].ai='hunt';s.m[b].ch=0}}} /* 놓침 → 마지막 위치 수색 */
    else if(s.st===1){s.t+=dt;if(!s.hold){act++;if(s.t>26){s.hold=1;s.arr=1}}}}
  AL=eng?2:act||DET>.05?1:0;
  /* 증원: 교전이 이어지면 대기 분대를 하나씩 보냄. 분대장이 살아 있으면 더 빨리 */
  if(eng){DIR.t-=dt*(lead?1.6:1);if(DIR.t<=0){DIR.t=Math.max(Z.d>=25?8:10,16-Z.d*.4);if(tacCall(P.x,P.z)){note('증원 접근 중');sBark(P)}}}
  /* 마지막 몇 명은 숨어 있지 않고 찾아옴 */
  if(!eng&&n>0&&n<=2&&!Z.clear){DIR.q+=dt;if(DIR.q>18){DIR.q=0;tacCall(P.x,P.z,1);note('잔존 병력이 수색에 나섬')}}else DIR.q=0;
  st('sup','opacity',SUP>.02?Math.min(.85,SUP*.9).toFixed(2):'0');
}
/* ================= 보스 ================= */
/* 바스티온: 정면 장갑이 두꺼운 보행 전차. 기관포 소사(엄폐로 대응) → 박격포(이동으로 대응) → 과열(공격 기회)의 순환 */
function bastTick(b,dt,d){
  var rot=Math.atan2(P.x-b.x,P.z-b.z),p2=b.hp<b.mhp*.5,see,a,o,x,z,tr,sx,sz,gx,gy,gz,bt,df;
  if(b.st2===undefined){b.st2=0;b.tr=b.rot=rot;b.t=2.5;b.n=0;b.vent=0;b.stp=0;b.sl=3}
  b.vt-=dt;if(b.vt<=0){b.vt=.12;b.vs=los(b.x,b.y+4,b.z,P.x,P.y+EYE-.12,P.z)}see=b.vs;b.cd-=dt;b.sl-=dt;
  if(p2&&!b.p2){b.p2=1;bossPhase(b,'바스티온 2단계 · 증원 호출');for(a=0;a<3;a++){o=Z.def.spawn[Math.random()*Z.def.spawn.length|0];addBot(a?'rifle':'smg',[o[0],o[1],0],1+.08*(Z.d-1))}}
  if(b.vent>0){b.vent-=dt;if(Math.random()<dt*16)puff(b.x-Math.sin(b.rot)*2.2+(Math.random()-.5),b.y+2.9,b.z-Math.cos(b.rot)*2.2+(Math.random()-.5),1,1.2,.82,.82,.86,.9,0,2.6,0);
    if(b.vent<=0){b.t=1.2;note('방열 종료 · 장갑 복구')}return false}
  if(b.stp>0){b.stp-=dt;if(b.stp<=0){ringFx(b.x,b.y,b.z,0xffd9a0,15,.5);if(!RM)shake=Math.max(shake,1);nz(.4,.5,'lowpass',400,60,{rev:.6});nz(.5,.4,'lowpass',160,40,{br:1});
      if(d<7.5&&P.vy===0&&Math.abs(P.y-b.y)<1.6){hitBy='바스티온 충격파';if(hurtT(24,b.x,b.z))return true}}return false}
  if(p2&&d<6.5&&b.sl<=0){b.sl=4.5;b.stp=.75;note('충격파 · 점프로 회피');return false}
  a=rot-b.tr;while(a>Math.PI)a-=6.2832;while(a<-Math.PI)a+=6.2832;
  if(b.st2===0){ /* 이동 · 조준 */
    tacTurn(b,rot,dt,.7);b.tr+=Math.max(-2.2*dt,Math.min(2.2*dt,a));if(d>20||!see)tacFlow(b,dist,2.1,dt,1);
    b.t-=dt;if(b.t<=0){b.n++;
      if(b.n%3===0){b.vent=p2?3.6:4.6;note('바스티온 과열 · 후면 방열판 노출');sSteam(b.x,b.z)}
      else if(b.n%3===1||!see){b.st2=2;b.t=.4;b.k=p2?5:3;b.mc=0}
      else{b.st2=1;b.t=.9;b.sd=-b.sd;b.a0=rot-.42*b.sd;b.sw=0;sCharge(b,.9)}}}
  else if(b.st2===1){ /* 기관포 소사: 예고선 뒤 좌우로 쓸어 감 */
    if(b.t>0){b.t-=dt;a=b.a0-b.tr;while(a>Math.PI)a-=6.2832;while(a<-Math.PI)a+=6.2832;b.tr+=Math.max(-4*dt,Math.min(4*dt,a));b.ch=Math.max(.01,1-b.t/.9);if(b.t<=0)b.ch=0}
    else{b.sw+=dt/2.3;b.tr=b.a0+.84*b.sd*b.sw;
      if(b.cd<=0){b.cd=.075;b.fl=.06;sx=Math.sin(b.tr);sz=Math.cos(b.tr);gx=b.x+sx*3.4;gz=b.z+sz*3.4;gy=b.y+3.75;sBot(b);
        df=rot-b.tr;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;
        if(Math.abs(df)<.03+1/d&&los(gx,gy,gz,P.x,P.y+.95-.4*P.ch,P.z)){btr(gx,gy,gz,P.x,P.y+1.1-.4*P.ch,P.z);SUP=Math.min(1,SUP+.15);hitBy='바스티온 기관포';if(hurtT(8+Math.min(5,Z.d*.3),b.x,b.z))return true}
        else{o=(P.y+1-gy)/Math.max(4,d);x=Math.hypot(sx,o,sz);bt=ray(gx,gy,gz,sx/x,o/x,sz/x,60);if(bt<0)bt=60;btr(gx,gy,gz,gx+sx/x*bt,gy+o/x*bt,gz+sz/x*bt);puff(gx+sx/x*bt,gy+o/x*bt,gz+sz/x*bt,4,2.4,1,.85,.6,.3);
          if(Math.abs(df)<.25)SUP=Math.min(1,SUP+.06)}}
      if(b.sw>=1){b.st2=0;b.t=p2?1.3:1.9}}}
  else{ /* 박격포: 착탄 표시 뒤 폭발 */
    b.tr+=Math.max(-2.2*dt,Math.min(2.2*dt,a));b.t-=dt;
    if(b.t<=0){b.t=.34;a=Math.random()*6.283;o=b.mc?2+Math.random()*4.5:0;x=P.x+Math.cos(a)*o;z=P.z+Math.sin(a)*o;
      if(floorAt(x,z,P.y+.3)<50){tr=ring(x,P.y,z,.75);booms.push({x:x,y:P.y+.3,z:z,t:1.8,mode:1,r:tr,fall:1});sAir(x,z,.5)}
      sLob(b);b.fl=.08;b.mc++;if(b.mc>=b.k){b.st2=0;b.t=p2?1.6:2.2}}}
  return false;
}
/* 하이브: 중계기가 살아 있는 동안 방어막으로 무적. 중계기를 모두 부수면 내려앉아 무방비 */
function hiveRelay(b){
  var sp0=Z.def.spawn.filter(function(c){return c[2]===0&&Math.hypot((c[0]+.5)*CS-P.x,(c[1]+.5)*CS-P.z)>7}),q,c,o;
  for(q=0;q<3&&sp0.length;q++){c=sp0.splice(Math.random()*sp0.length|0,1)[0];o=addBot('pylon',c,.45+Z.d*.03);o.im=.4}
}
function hiveTick(b,dt,d){
  var rot=Math.atan2(P.x-b.x,P.z-b.z),ux=(P.x-b.x)/d,uz=(P.z-b.z)/d,q,o,n=0,c=0,ty,see,x,z,l,sp0,p3=b.hp<b.mhp*.35;
  if(b.st2===undefined){b.st2=0;b.t=3;b.bm=0;b.k=0;b.dn=0;hiveRelay(b)}
  for(q=0;q<bots.length;q++){if(bots[q].die>0)continue;if(bots[q].tp==='pylon')n++;else if(bots[q].tp==='flyer')c++}
  b.inv=n>0?1:0;b.ph+=dt*30;b.vy=0;
  if(!n){if(!b.dn){b.dn=9;b.bm=0;note('방어막 해제 · 모함 추락');sBreak(b.x,b.z)}b.dn-=dt;ty=2;
    if(Math.random()<dt*10)puff(b.x+(Math.random()-.5)*3,b.y+1.5,b.z+(Math.random()-.5)*3,1,1,.5,.6,.7,.8,0,2,0);
    if(b.dn<=0){b.dn=0;hiveRelay(b);note('방어막 재가동');sCharge(b,.8)}}
  else ty=ZC?4.2:7.5; /* 지붕이 있는 섹터에서는 천장(6m) 아래에 뜸 */
  b.y+=Math.max(-4*dt,Math.min(2.5*dt,ty-b.y));b.rot=rot;
  b.vt-=dt;if(b.vt<=0){b.vt=.15;b.vs=los(b.x,b.y+.4,b.z,P.x,P.y+EYE-.12,P.z)}see=b.vs;
  if(!n)return false;
  b.st-=dt;if(b.st<=0){b.sd=-b.sd;b.st=2+Math.random()*2}
  o=d>18?1:d<11?-1:0;x=b.x+(ux*o-uz*b.sd*.6)*3.2*dt;z=b.z+(uz*o+ux*b.sd*.6)*3.2*dt;
  if(x>3&&z>3&&x<MW*CS-3&&z<MH*CS-3&&!solid(x,b.y,z)&&!solid(x,b.y+1.6,z)){b.x=x;b.z=z}
  b.t-=dt;b.cd-=dt;
  if(b.bm>0){ /* 광선: 지면의 조준점이 플레이어를 뒤쫓음 */
    b.bm-=dt;if(b.bw>0)b.bw-=dt;l=Math.hypot(P.x-b.bx,P.z-b.bz)||1;sp0=b.bw>0?0:p3?5.6:4.6;b.bx+=(P.x-b.bx)/l*Math.min(l,sp0*dt);b.bz+=(P.z-b.bz)/l*Math.min(l,sp0*dt);b.by=P.y;
    if(b.bw<=0){if(Math.random()<dt*30)puff(b.bx,P.y+.2,b.bz,1,2,.8,.7,1,.3);b.bd=(b.bd||0)+dt;
      if(b.bd>.2){b.bd=0;if(l<1.5&&see){hitBy='하이브 광선';if(hurtT(11+Math.min(5,Z.d*.3),b.x,b.z))return true}}}
    if(b.bm<=0)b.t=p3?1.4:2.2}
  else if(b.t<=0){b.k++;
    if(b.k%3===1){b.bm=3.4;b.bw=1;b.bx=P.x+(Math.random()-.5)*7;b.bz=P.z+(Math.random()-.5)*7;sCharge(b,1);note('광선 조준 · 계속 이동')}
    else if(b.k%3===2){if(c<4)for(q=-1;q<2;q+=2){o=addBot('flyer',[Math.floor(b.x/CS),Math.floor(b.z/CS),0],1);o.x=b.x+q*1.8;o.z=b.z;o.y=b.y-.6;spawnFix(o,b.x,b.z)}
      nz(.3,.2,'bandpass',900,2400,{q:1.5});b.t=3.5}
    else{lob(b);lob(b);lob(b);b.t=3}}
  if(see&&b.cd<=0&&b.bm<=0){b.bn--;b.cd=b.bn>0?.13:1.6;if(b.bn<=0)b.bn=5;if(botShot(b,Math.max(.1,.3-d*.005),6,d))return true}
  return false;
}
/* 팬텀: 은신한 채 자리를 옮겨 다니는 저격수. 조준선이 보이면 엄폐. 쏜 직후 잠시 모습이 드러남. 2단계부터 암습 돌진 */
function phanMove(b){
  var sp0=Z.def.spawn,q,c,x,z,d,best=null,bs=-1,sc0;
  for(q=0;q<8;q++){c=sp0[Math.random()*sp0.length|0];if(c[2])continue;x=(c[0]+.5)*CS;z=(c[1]+.5)*CS;d=Math.hypot(x-P.x,z-P.z);if(d<10)continue;
    sc0=Math.random()+(d<32?1:0)+(los(x,1.7,z,P.x,P.y+EYE,P.z)?1.2:0)+(Math.hypot(x-b.x,z-b.z)>8?.6:0);if(sc0>bs){bs=sc0;best=c}}
  return best;
}
function phanTick(b,dt,d){
  var rot=Math.atan2(P.x-b.x,P.z-b.z),p2=b.hp<b.mhp*.45,q,c,o,see,gx,gy,gz,bl,bt,ty;
  if(b.st===undefined||b.pv===undefined){b.pv=1;b.st=0;b.t=1.5;b.n=0;b.vz=0;b.kA=0;b.aA=0}
  b.vt-=dt;if(b.vt<=0){b.vt=.1;b.vs=los(b.x,b.y+1.7*b.sc,b.z,P.x,P.y+EYE-.12,P.z)}see=b.vs;if(b.vz>0)b.vz-=dt;
  if(p2&&!b.p2){b.p2=1;bossPhase(b,'팬텀 2단계 · 암습 돌진 주의')}
  if(b.dash>0){b.dash-=dt;move(b,b.dx*22*dt,b.dz*22*dt,b.r);b.vz=.3;puff(b.x,b.y+.8,b.z,2,2,.5,.45,.6,.4);
    if(!b.dh&&d<2.5&&Math.abs(P.y-b.y)<2){b.dh=1;if(!RM)shake=Math.max(shake,.8);hitBy='팬텀 암습';if(hurtT(30,b.x,b.z))return true}
    if(b.dash<=0){b.vz=2.3;b.st=0;b.t=2.3}return false}
  if(b.st===0){b.kn=1;b.aim=0;b.t-=dt;
    if(b.t<=0){c=phanMove(b);puff(b.x,b.y+1,b.z,26,3,.5,.5,.56,1.4);
      if(c){b.x=(c[0]+.5)*CS;b.z=(c[1]+.5)*CS;b.y=0;b.px=undefined;puff(b.x,1,b.z,10,2,.5,.5,.56,.8)}
      b.n++;d=Math.hypot(P.x-b.x,P.z-b.z);rot=Math.atan2(P.x-b.x,P.z-b.z);b.rot=rot;
      if(b.n%3===0)for(q=0;q<2;q++){c=phanMove(b);if(c){o=addBot('decoy',c,1);o.t=11;o.ch=0;o.rot=Math.atan2(P.x-o.x,P.z-o.z)}}
      if(p2&&b.n%2===0&&d<24&&los(b.x,1,b.z,P.x,P.y+1,P.z)){b.st=2;b.t=.9;b.ch=.01;sCharge(b,.9)}
      else{b.st=1;b.at=b.t=p2?1:1.3;sCharge(b,b.t)}}}
  else if(b.st===1){b.kn=0;b.aim=1;tacTurn(b,rot,dt,9);b.t-=dt;b.ch=Math.max(.01,1-b.t/b.at);
    if(b.t<=0){b.ch=0;b.vz=1.9;b.fl=.1;sBot(b);gx=b.x+Math.sin(b.rot)*1.2;gz=b.z+Math.cos(b.rot)*1.2;gy=b.y+1.5*b.sc;ty=P.y+.95-.4*P.ch;b.st=0;b.t=p2?1.5:2.1;
      if(los(gx,gy,gz,P.x,ty,P.z)){btr(gx,gy,gz,P.x,ty+.2,P.z);SUP=1;hitBy=BT.phantom.n;if(hurtT(38+Math.min(12,Z.d),b.x,b.z))return true}
      else{bl=Math.hypot(P.x-gx,ty-gy,P.z-gz)||1;bt=ray(gx,gy,gz,(P.x-gx)/bl,(ty-gy)/bl,(P.z-gz)/bl,bl);if(bt<0)bt=bl;
        btr(gx,gy,gz,gx+(P.x-gx)/bl*bt,gy+(ty-gy)/bl*bt,gz+(P.z-gz)/bl*bt);puff(gx+(P.x-gx)/bl*bt,gy+(ty-gy)/bl*bt,gz+(P.z-gz)/bl*bt,8,3,1,.85,.6,.4);SUP=Math.min(1,SUP+.4)}}}
  else{b.kn=0;b.aim=0;b.t-=dt;if(b.t>.25)tacTurn(b,rot,dt,9);b.ch=Math.max(.01,1-b.t/.9);b.vz=.2;
    if(b.t<=0){b.ch=0;b.dash=.75;b.dh=0;b.dx=Math.sin(b.rot);b.dz=Math.cos(b.rot);sDash(b)}}
  b.kA+=Math.max(-dt*5,Math.min(dt*5,(b.kn||0)-b.kA));b.aA+=Math.max(-dt*6,Math.min(dt*6,(b.aim||0)-b.aA));grav(b,dt,b.r);
  return false;
}
/* 허상: 조준선만 겨누는 가짜. 맞히면 사라짐 */
function decoyTick(b,dt){
  var rot=Math.atan2(P.x-b.x,P.z-b.z);b.rot=rot;b.t-=dt;b.ch=(b.ch||0)+dt/1.5;b.aA=1;b.kA=0;
  if(b.ch>=1){b.ch=.01;b.fl=.08;btr(b.x,b.y+1.8,b.z,P.x+(Math.random()-.5)*4,P.y+1.4,P.z+(Math.random()-.5)*4)}
  if(b.t<=0){puff(b.x,b.y+1,b.z,10,2,.5,.5,.6,.6);b.ch=0;b.die=.05;b.m.sh.visible=false}
  return false;
}
