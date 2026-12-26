/* ================= 딥 섹터: 섹터 목표 ================= */
/* 섹터마다 목표가 하나. 끝내야 보스 구역 격벽이 열린다.
   gen  발전기 2기를 시동(25초). 엔진 소리를 듣고 적이 모이고, 조용한 구역이면 증원이 온다
   key  지휘관을 처치해 보안 키카드를 줍는다
   term 통제실 단말을 40초 동안 지킨다. 범위를 벗어나면 멈추고, 증원이 두 차례 온다 */
var OBK=['gen','key','term'],OBN={gen:'발전기 가동',key:'보안 키카드',term:'통제실 단말'},OBT=0,OBU={gen:1,term:1};
/* 섹터를 만들 때 목표의 종류와 자리를 정함. 시드로 뽑아 이어하기에서도 같은 자리에 놓임 */
function obPlan(n,def,R){
  var k=n===1?'gen':OBK[R()*3|0],ob={k:k,need:1,got:0,done:0,st:[],card:0},pool=[1,6,7],a;
  function put(id,kind){var s=def.stages[id-1],c=s.slots&&s.slots.length?s.slots.shift():s.center;def.objs.push({k:kind,x:c[0],z:c[1],st:id});ob.st.push(id)}
  if(k==='gen'){pool.splice(R()*3|0,1);ob.need=2;pool.forEach(function(id){put(id,'gen')})}
  else if(k==='term')put(R()<.5?6:7,'term');
  else{a=R()<.5?6:7;ob.st.push(a)}
  return ob;
}
function obLock(st){return !!SEC.ob&&!SEC.ob.done&&SEC.def.stages[st-1].kind==='boss'}
function obLamp(o,v){var c=v===2?0x7fe0a0:v===1?0xf0cc55:0xff5a4a;o.lamp.color.setHex(c);o.gl.color.setHex(c);o.gl.opacity=v?.7:.4;if(o.scr)o.scr.color.setHex(v===2?0x4fb870:v===1?0xd9a43a:0x8a3a34)}
/* 목표 장치의 모델. svBuild가 부름 */
function obBuild(d,ob,g,x,z){
  var mdk=mDk,m,o;
  if(d.k==='gen'){
    box(1.2,.1,.78,mdk,0,.05,0,g);box(.1,.5,.7,mdk,-.56,.34,0,g);box(.1,.5,.7,mdk,.56,.34,0,g);
    sh(box(.56,.5,.56,lmat(0x4a5246),-.24,.38,0,g),true,true);box(.5,.08,.5,lmat(0x2b2930),-.24,.66,0,g);
    o=new T.Mesh(GEO.gna||(GEO.gna=new T.CylinderGeometry(.25,.25,.5,12)),lmat(0x8a8f98));o.rotation.z=Math.PI/2;o.position.set(.26,.36,0);sh(o,true,true);g.add(o);
    o=new T.Mesh(GEO.gnb||(GEO.gnb=new T.CylinderGeometry(.28,.28,.06,12)),lmat(0x2b2930));o.rotation.z=Math.PI/2;o.position.set(.52,.36,0);g.add(o);
    sh(box(1.04,.16,.6,lmat(0xc98f2e),0,.8,0,g),true,true);box(.3,.05,.2,lmat(0x2b2930),-.2,.9,0,g);
    o=new T.Mesh(GEO.gnp||(GEO.gnp=new T.CylinderGeometry(.045,.045,.5,8)),lmat(0x3a3f47));o.position.set(-.44,1.02,-.2);g.add(o);
    box(.34,.3,.06,mdk,.3,1.02,.3,g);box(.26,.05,.03,lmat(0x8a8f98),.3,.94,.335,g);
    ob.lamp=new T.MeshBasicMaterial({color:0xff5a4a});svTx.push(ob.lamp);box(.08,.08,.03,ob.lamp,.3,1.08,.335,g);
    o=glow(0xff5a4a,1.1,g,1.1);o.position.set(.3,1.08,.4);ob.gl=o.material;svTx.push(ob.gl);
    ob.cov=addCov(x-.6,z-.4,x+.6,z+.4,0,.92,6);ob.run=0;if((d.x*7+d.z*3)%2)g.rotation.y=Math.PI;return true}
  if(d.k==='term'){
    sh(box(.5,.86,.36,mdk,0,.43,0,g),true,true);o=box(.86,.07,.44,lmat(0x4a4f57),0,.92,.04,g);o.rotation.x=.18;
    for(m=-2;m<3;m++)box(.1,.02,.1,lmat(0x8a8f98),m*.15,.97,.1,g);
    box(.8,.5,.06,mdk,0,1.34,-.17,g);ob.scr=new T.MeshBasicMaterial({color:0x8a3a34});svTx.push(ob.scr);box(.7,.4,.02,ob.scr,0,1.34,-.135,g);
    box(.04,.9,.04,lmat(0x8a8f98),.36,1.4,-.14,g);ob.lamp=new T.MeshBasicMaterial({color:0xff5a4a});svTx.push(ob.lamp);box(.08,.08,.08,ob.lamp,.36,1.88,-.14,g);
    o=glow(0xff5a4a,1.2,g,1.88);o.position.set(.36,1.88,-.14);ob.gl=o.material;svTx.push(ob.gl);
    ob.cov=addCov(x-.45,z-.28,x+.45,z+.28,0,.96,6);ob.run=0;return true}
  return false;
}
function obText(o){
  if(o.k==='gen')return '발전기 시동 · 25초 · 소리를 듣고 적이 모임';
  return '통제실 단말 접속 · 40초 방어';
}
function obStart(o){
  var o2=sp(o.x,o.z,.5),a=Math.min(1,o2.att*2.4);
  if(o.k==='gen'){o.run=25;o.nt=0;obLamp(o,1);note('발전기 시동 · 25초 버티기');nz(.5,.3*a,'lowpass',300,1400,{pan:o2.pan,a:.05});clack(0,420,.24*a,2);clack(.16,380,.2*a,2);clack(.3,460,.22*a,2)}
  else{o.run=40;o.in=true;o.w2=0;o.nt=0;obLamp(o,1);note('단말 해제 시작 · 40초 · 근처에서 지키기');clack(0,1800,.16*a,5);clack(.09,2300,.13*a,5);nz(.3,.1*a,'bandpass',1200,2600,{q:2,pan:o2.pan,d:.16})}
  if(Z.clear)obReinf(o.st,0);else svNoise(60);hudC='';
}
/* 증원: 목표 구역의 배치 칸 가운데 플레이어에게서 멀고 보이지 않는 곳에서 나타남 */
function obReinf(st,wv){
  var s=SEC.def.stages[st-1],sp0=s.spawn.filter(function(c){return c[2]===0}),d=secDepth(st),n=Math.min(7,3+(d/5|0)+wv),hm=1+.07*(d-1),q,t,c,v,best,bs,tp,b,cnt={},made=0;
  ZSP=1;
  for(q=0;q<n&&bots.length<20&&sp0.length;q++){best=null;bs=-1;
    for(t=0;t<10;t++){c=sp0[Math.random()*sp0.length|0];v=Math.hypot((c[0]+.5)*CS-P.x,(c[1]+.5)*CS-P.z);if(v<9)continue;
      v=Math.min(v,30)+(los((c[0]+.5)*CS,1.5,(c[1]+.5)*CS,P.x,P.y+1.5,P.z)?0:40)+Math.random()*4;if(v>bs){bs=v;best=c}}
    if(!best)continue;tp=q===0?'rifle':svPickT(d,cnt);if(tp==='lead'||tp==='marks')tp='rifle';cnt[tp]=(cnt[tp]||0)+1;
    b=addBot(tp,best,hm,0);b.rot=Math.random()*6.28;b.cd=1+Math.random();b.im=.5;made++}
  ZSP=0;
  if(made){if(Z.clear){Z.clear=0;Z.re=1;Z.t=0}note('증원 접근 중');sBark(P);hudC=''}
  return made;
}
/* 가동 중인 장치. svTick이 부름 */
function obRun(o,dt){
  var ob=SEC.ob,o2,a,k;
  if(o.k==='gen'){o.run-=dt;o.nt-=dt;
    if(o.nt<=0){o.nt=.42;svNoise(36);o2=sp(o.x,o.z,.5);a=Math.min(1,o2.att*2.4);k=1-o.run/25;
      nz(.2,.2*a,'lowpass',170+k*130,70,{pan:o2.pan,a:.01});tone('sawtooth',46+k*26,38+k*20,.2,.14*a,{pan:o2.pan,a:.01});nz(.05,.06*a,'bandpass',1500,900,{q:3,pan:o2.pan,d:.2})}
    o.g.position.y=Math.sin(tNow*41)*.007;if(Math.random()<dt*16)puff(o.x+(o.g.rotation.y?.44:-.44),1.3,o.z+(o.g.rotation.y?.2:-.2),1,.5,.32,.32,.34,.8,0,1.5,0);
    if(o.run<=0){o.run=0;o.used=1;o.g.position.y=0;obLamp(o,2);ob.got++;ringFx(o.x,0,o.z,0x7fe0a0,7,.7);
      o2=sp(o.x,o.z,.6);a=Math.min(1,o2.att*2.4);nz(.9,.2*a,'bandpass',300,2400,{q:1.2,pan:o2.pan,a:.2});tone('sawtooth',60,120,.9,.12*a,{pan:o2.pan,a:.2});
      note('발전기 가동 '+ob.got+'/'+ob.need);if(ob.got>=ob.need)obDone();hudC=''}}
  else{k=Math.hypot(P.x-o.x,P.z-o.z)<11;if(k!==o.in){o.in=k;note(k?'단말 해제 재개':'범위 이탈 · 해제 중단');obLamp(o,k?1:0);hudC=''}
    if(!k)return;o.run-=dt;o.nt-=dt;
    if(o.nt<=0){o.nt=1;o2=sp(o.x,o.z,.3);a=Math.min(1,o2.att*2.4);clack(0,1500+Math.random()*900,.1*a,5);clack(.07,1900+Math.random()*700,.07*a,5);hudC=''}
    if(!o.w2&&o.run<20){o.w2=1;obReinf(o.st,1)}
    if(o.run<=0){o.run=0;o.used=1;obLamp(o,2);ob.got++;ringFx(o.x,0,o.z,0x7fe0a0,7,.7);obDone()}}
}
function obCard(){var ob=SEC.ob;if(!ob||ob.k!=='key'||ob.done)return;ob.got=1;obDone()}
function obDone(){
  var ob=SEC.ob,q,g;if(ob.done)return;ob.done=1;INV.scrap+=10+SEC.n*2;ST.bonus+=8;
  nz(1.1,.22,'bandpass',260,2200,{q:1.1,a:.25,rev:.5});tone('sawtooth',55,110,1,.14,{a:.3,rev:.5});sfx('drum2',.34,{d:.5,rev:.5});sfx('drum',.4,{d:.72,rev:.6});
  say('목표 완료');note(OBN[ob.k]+' 완료 · 보스 구역 격벽 해제 · 고철 +'+(10+SEC.n*2));
  for(q=0;q<svGates.length;q++){g=svGates[q];if(g.id==='lnk'&&SEC.def.stages[g.st-1].kind==='boss')ringFx(g.x,0,g.z,0x7fe0a0,6,.8)}
  if(ob.k==='gen')SEC.pw=1;hudC='';mmB=null;svSave();
}
/* 잠긴 보스 격벽 앞에 섰을 때의 안내 */
function obHint(){if(tNow-OBT<3.5)return;OBT=tNow;note('격벽 잠김 · 목표: '+obShort());sUi('deny')}
function obShort(){
  var ob=SEC.ob,q,o,r=null;if(!ob||ob.done)return '';
  for(q=0;q<svObjs.length;q++){o=svObjs[q];if(OBU[o.k]&&o.run>0)r=o}
  if(ob.k==='gen')return r?'발전기 시동 '+Math.ceil(r.run)+'초':'발전기 '+ob.got+'/'+ob.need;
  if(ob.k==='term')return r?'단말 해제 '+Math.round((1-r.run/40)*100)+'%'+(r.in?'':' · 범위 이탈'):'통제실 단말 · 구역 '+secDepth(ob.st[0]);
  return ob.card?'키카드 줍기':'지휘관 처치 · 구역 '+secDepth(ob.st[0]);
}
/* 지휘관: 키카드 목표의 구역에 분대와 함께 섬 */
function obCmd(b){b.cmd=1;b.hp=b.mhp=b.hp*1.5;var o=glow(0xffd24a,1,b.m.g,2.35/b.sc);svTx.push(o.material)}
/* 이어하기: 저장해 둔 진행을 되살림 */
function obRestore(sv){
  var ob=SEC.ob,q,o;if(!ob)return;ob.got=0;
  for(q=0;q<svObjs.length;q++){o=svObjs[q];if(OBU[o.k]&&o.used){obLamp(o,2);ob.got++}}
  if(ob.k==='key'&&(sv&&sv.d||SEC.s[ob.st[0]].st===3))ob.got=1; /* 지휘관 구역을 확보한 뒤의 저장이면 카드를 가진 것으로 봄 */
  if(ob.got>=ob.need){ob.done=1;if(ob.k==='gen')SEC.pw=1}
}
