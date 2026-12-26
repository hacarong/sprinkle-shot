/* ================= 근접 무기: 전투 도끼 ================= */
/* 사격 = 빠른 휘두르기(오른쪽 위에서 왼쪽 아래로, 다음은 반대로). 조준 = 머리 위로 들어 올렸다가 내려찍기.
   동작은 준비 → 휘두름 → 마무리 → 복귀 네 구간이고, 판정은 휘두름 구간의 가운데 한 번.
   맞으면 아주 짧게 멈췄다가(타격 정지) 이어지고, 발각 전의 적에게는 근접 기습 배율이 붙는다 */
var axK=0,axT=0,axD=.44,axHit=0,axN=0,axS=0,axTr=null,axTa=0,axTk=0,axAt=[0,.41,.41,.57];
function axeNear(r){var fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),q,b,dx,dz,d;for(q=0;q<bots.length;q++){b=bots[q];if(b.die>0)continue;dx=b.x-P.x;dz=b.z-P.z;d=Math.hypot(dx,dz);if(d<r&&(d<.7||(dx*fx+dz*fz)/d>.5))return true}return false}
function axeSwing(hv){
  if(state!=='play'||axK||P.cd>0)return;var W=WP[CUR],d;
  if(!hv&&!(firing||K.fire)&&!axeNear(2.9))return; /* 자동 사격 보조: 닿을 거리에 적이 있을 때만 */
  axK=hv?3:(axN++%2?2:1);axD=(hv?.84:W.rate)/PK.rate;axT=0;axHit=0;axS=0;P.cd=axD*.97;KW=W.n;
  d=axD*(hv?.5:.3);nz(hv?.3:.2,hv?.22:.15,'bandpass',hv?500:900,hv?2600:3400,{q:1.1,d:d,a:.05});if(hv)nz(.22,.07,'lowpass',300,800,{d:d*.3,a:.1}); /* 날이 지나가는 바람 소리 */
}
function axeTick(dt){
  if(!WP[CUR].melee){axK=0;axT=0;return}
  if(axS>0){axS-=dt;return}axT+=dt/axD;
  if(!axHit&&axT>=axAt[axK]){axHit=1;axeHit(axK===3)}
  if(axT>=1){axK=0;axT=0}
}
function axeHit(hv){
  var W=WP[CUR],fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),l=bots.slice(),q,b,dx,dz,d,hit=0,dm=W.dmg*PK.dmg*(hv?2.6:1)*(P.pw>0?2:1),rg=hv?2.9:2.7,cn=hv?.72:.5,cw,w;
  melA=.3;axTa=.17;axTk=axK;KW=W.n;
  for(q=0;q<l.length&&hit<(hv?4:3);q++){b=l[q];if(b.die>0||b.tp==='mine'||b.tp==='decoy')continue;dx=b.x-P.x;dz=b.z-P.z;d=Math.hypot(dx,dz);
    if(d<rg*(b.boss?1.5:1)&&(d<.7||(dx*fx+dz*fz)/d>cn)&&Math.abs(b.y-P.y)<2.8){hit++;
      if(hv&&!b.boss&&!BT[b.tp].stat)b.frz=Math.max(b.frz||0,.55); /* 내려찍기: 맞은 적이 잠깐 굳음 */
      puff(b.x-fx*.3,b.y+(b.fly?.5:1.2*b.sc),b.z-fz*.3,hv?12:7,3.4,1,.85,.6,.3,fx,.6,fz);
      dmgBot(b,dm,b.x,b.y+(b.fly?.5:1.3*b.sc),b.z,false,0)}}
  if(SV){svNoise(hv?7:4);cw=barrelAt(P.x+fx*1.6,P.y+1.2,P.z+fz*1.6)||barrelAt(P.x+fx*2.4,P.y+1.2,P.z+fz*2.4);
    if(cw&&cw.kind===4){hit++;cw.hp-=hv?160:60;puff(P.x+fx*1.6,P.y+1.2,P.z+fz*1.6,10,3,.6,.58,.56,.5);if(cw.hp<=0)svBreak(cw)}}
  if(hit){hitM=.14;axS=hv?.09:.05;tone('sine',hv?120:170,hv?44:70,hv?.2:.11,.36);nz(.07,.26,'bandpass',hv?700:1500,300,{q:1.4});if(hv)nz(.18,.22,'lowpass',260,60,{});if(!RM)shake=Math.max(shake,hv?.5:.2)}
  else{w=ray(P.x,P.y+EYE-.2,P.z,fx,-.1,fz,1.9);if(w>=0){ /* 벽이나 상자를 침: 불꽃과 쇳소리 */
      puff(P.x+fx*w,P.y+EYE-.2-.1*w,P.z+fz*w,6,3,1,.8,.5,.25,-fx,.6,-fz);clack(0,hv?1100:1600,.2,4);tone('sine',hv?240:320,160,.07,.12);if(!RM)shake=Math.max(shake,.12)}}
}
/* 1인칭 자세. 80-view가 총의 기본 위치(흔들림 포함)를 잡은 뒤 부름 */
function axePose(G,fdt){
  var t=axT,k=axK,p=G.g.position,r=G.g.rotation,w,s,rc,a,b,e,v=[0,0,0,0,0,0],m;
  function ss(x,a0,b0){x=(x-a0)/(b0-a0);x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
  if(k){
    if(k===3){w=ss(t,0,.46);s=ss(t,.5,.64);rc=ss(t,.74,1);a=[-.15,.3,.17,1.45,.25,-.2];b=[-.17,-.27,-.3,-1.35,.3,.1]}
    else if(k===1){w=ss(t,0,.28);s=ss(t,.3,.52);rc=ss(t,.62,1);a=[.1,.15,.08,.75,-.55,-.95];b=[-.44,-.2,-.2,-.95,1,1.25]}
    else{w=ss(t,0,.28);s=ss(t,.3,.52);rc=ss(t,.62,1);a=[-.36,.1,.04,.5,1,1.05];b=[.16,-.16,-.2,-.85,-.75,-1]}
    for(e=0;e<6;e++)v[e]=(a[e]*w*(1-s)+b[e]*s)*(1-rc)}
  p.x+=v[0];p.y+=v[1];p.z+=v[2];r.set(r.x*.4-.12+v[3],r.y*.4-.3+v[4],r.z*.4+.16+v[5]);
  /* 날이 지나간 자리: 맞는 순간부터 0.17초 동안 옅어지는 호 */
  if(axTa>0){axTa-=fdt;if(!axTr)axTr=axeTrail();m=axTr.material;m.opacity=Math.max(0,Math.min(1,axTa/.17))*.5;axTr.visible=true;
    if(axTk===3){axTr.position.set(.5,-.12,-.85);axTr.rotation.z=-.75;axTr.scale.set(1.3,1.3,1)}
    else{axTr.position.set(axTk===1?.3:-.3,-.44,-.85);axTr.rotation.z=0;axTr.scale.set(axTk===1?1.5:-1.5,1.5,1)}}
  else if(axTr&&axTr.visible)axTr.visible=false;
}
function axeTrail(){
  var c=document.createElement('canvas'),g=c.getContext('2d'),q,n=26,a0=-3.5,a1=-.85,a,o;c.width=c.height=256;g.lineCap='round';
  for(q=0;q<n;q++){a=a1+(a0-a1)*(q/n);g.strokeStyle='rgba(235,242,255,'+(.03+.9*Math.pow(q/n,2.2)).toFixed(3)+')';g.lineWidth=3+15*Math.pow(q/n,1.5);g.beginPath();g.arc(128,128,92,a,a+(a0-a1)/n*1.15,true);g.stroke()}
  o=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:0,blending:T.AdditiveBlending,depthTest:false,depthWrite:false}));
  o.visible=false;o.renderOrder=9;gScene.add(o);return o;
}
