/* ================= 상태 ================= */
var seen={grunt:1},state='menu',adsA=0,adsT=false,rmb=false,swT=0,nextW=0,P,bots=[],items=[],wave,kills,pend,flowT,hurt,hitM,recoil,bobT,bloom,kick,flashT,tNow=0,best=0;
var BKEY='';
function loadBest(){BKEY='ss_best_'+MDEF.id;best=0;try{best=+localStorage.getItem(BKEY)||(MDEF.id==='inferno'?+localStorage.getItem('botarena3d_best'):0)||0}catch(e){}}
loadBest();
/* 아케이드 맵 교체: 새로고침 없이 월드를 다시 만듦 */
function setArcMap(n){if(!MAPS[n])n=0;MAPI=n;try{localStorage.setItem('ss_map',n)}catch(e){}SV=false;document.body.setAttribute('data-sv','0');loadMap(MAPS[n]);buildWorld();loadBest();arcLight();reset();flow()}
function reset(){
  var q;for(q=0;q<bots.length;q++)killMesh(bots[q]);for(q=0;q<items.length;q++)scene.remove(items[q].g);
  for(q=0;q<DC.length;q++)DC[q].visible=false;
  P={x:(MDEF.start[0]+.5)*CS,z:(MDEF.start[1]+.5)*CS,y:0,vy:0,yaw:0,pitch:0,hp:100,mhp:100,gr:3,gc:0,dc:0,ds:0,dq:0,dvx:0,dvz:0,ac:0,mc:0,rsh:0,relE:false,dm:0,air:0,did:0,am:[24,6,5,0,META.own.flame?100:0,META.own.rail?3:0],rs:[72,18,15,0,META.own.flame?100:0,META.own.rail?6:0],cd:0,rel:0,pw:0,sh:0,ov:0,vp:0,ch:0,cr:0,bq:0};
  for(q=6;q<WP.length;q++){P.am[q]=0;P.rs[q]=0}for(q=0;q<LOOT.length;q++)WG.remove(LOOT[q].g);LOOT=[];USE=null;
  for(q=0;q<DBN;q++){dbL[q]=0;debris.setMatrixAt(q,_dm.makeScale(0,0,0))}debris.instanceMatrix.needsUpdate=true;
  for(q=0;q<RF.length;q++){RF[q].l=0;RF[q].m.visible=false}for(q=0;q<PL.length;q++){PL[q].l=0;PL[q].m.visible=false}for(q=0;q<DN.length;q++){DN[q].l=0;DN[q].m.visible=false}
  tpT=0;tpLock=false;dirT=0;vpA=0;waveT=0;pkW=0;PK=newPK();MV=newMV();ST={shots:0,hits:0,heads:0,kw:{},t:0,boss:0,bonus:0,perks:[],cause:'',banked:false};KW='';hitBy='';WM=null;wmT=0;wmDone=0;if(!SV){scene.fog.near=22;scene.fog.far=104}st('wtm','display','none');
  for(q=0;q<GR.length;q++)GR[q].visible=false;for(q=0;q<WR.length;q++)WR[q].visible=false;grenades=[];booms=[];slowT=0;ets=1;comboN=0;comboT=0;bulletT=0;hbT=0;stepD=0;
  for(q=0;q<COV.length;q++)if(COV[q].kind===2){COV[q].dead=0;COV[q].fz=0;COV[q].hp=50;COV[q].g.visible=true}
  adsA=0;adsT=false;rmb=false;swT=0;nextW=0;showGun(0);setAim();
  for(q=0;q<RK.length;q++)RK[q].visible=false;rockets=[];for(q=0;q<drones.length;q++)scene.remove(drones[q].m.g);drones=[];shake=0;boomA=0;bossB=null;seen={grunt:1};
  for(q=0;q<EX.length;q++){EX[q].l=0;EX[q].g.visible=false}for(q=0;q<SC.length;q++){SC[q].l=0;SC[q].m.visible=false}
  NBT={};TG=null;
  SUP=0;st('sup','opacity','0');EYE=1.6;
  bots=[];items=[];wave=0;kills=0;pend=.01;flowT=0;hurt=0;hitM=0;recoil=0;bobT=0;bloom=0;kick=0;flashT=0;hudC='';
}
var INTRO={2:'rusher',3:'bomber',4:'sniper',5:'shield',6:'flyer',7:'stalker',8:'heavy',9:'gren',11:'medic',12:'split'},
    POOL=[['grunt',1,30],['rusher',2,16],['bomber',3,12],['sniper',4,10],['shield',5,11],['flyer',6,13],['stalker',7,10],['heavy',8,6],['gren',9,9],['medic',11,6],['split',12,8]],
    BOSSES=['boss','mother','crusher'];
function pickType(w,i){
  if(i===0&&INTRO[w])return INTRO[w];
  if(w>=10&&w%5===0&&i<2)return 'heavy';
  var t=0,q,r;for(q=0;q<POOL.length;q++)if(w>=POOL[q][1])t+=POOL[q][2];
  r=Math.random()*t;for(q=0;q<POOL.length;q++)if(w>=POOL[q][1]){r-=POOL[q][2];if(r<0)return POOL[q][0]}
  return 'grunt';
}
function bossFor(w){return w%25===0?'over':w%10===0?BOSSES[(w/10-1)%3]:null}
function addBot(tp,c,hpMul,el){
  var cf=BT[tp],hm=(hpMul||1+.06*(wave-1))*(el?2.2:1)*DFH[CFG.diff],
  b={tp:tp,sc:cf.sc*(el?1.2:1),r:cf.r,rng:cf.rng,fly:cf.fly,boss:cf.boss,el:el,x:(c[0]+.5)*CS+(Math.random()-.5)*.6,z:(c[1]+.5)*CS+(Math.random()-.5)*.6,
    y:c[2]+(cf.fly?(tp==='mother'||tp==='hive'?7.5:tp==='scout'?3:4.5):0),vy:0,hp:cf.hp*hm,mhp:cf.hp*hm,hr:cf.hr||(cf.fly?(tp==='mother'?2.3:1.15):0),tc:SV&&cf.tac||null,ls:9,cd:.6+Math.random(),
    sd:Math.random()<.5?1:-1,st:1,hit:0,fl:0,die:0,los:false,sp:Math.min(5.8,3.7+wave*.2)*cf.spd,ph:Math.random()*6,rot:0,bn:5,ch:0,sk:0,wig:0,wx:0,wz:0,pm:0,
    rc:2,sl:0,sm:8,mt:1,frz:0,inv:0,im:0,dash:0,dh:0,dx:0,dz:0,hc:0,tg:null,gc:4,kA:0,aA:0,kn:0,aim:0,vt:0,m:mkBot(tp)};
  if(el)b.m.g.scale.setScalar(1.2);
  if(tp!=='mite'&&!ZSP)pillar(b.x,c[2],b.z,cf.boss?0xc9a9ee:tp==='pylon'?0xc9a9ee:0xff8a78);
  b.nid=++NID;bots.push(b);return b;
}
/* 자리 검증: 벽 · 천장 · 엄폐물 속이 아닌지. 지상 개체는 이동 판정(ok)과 같은 기준, 비행 개체는 비행 이동과 같은 기준 */
function spotOk(b,x,y,z){
  if(b.fly)return x>1&&z>1&&x<MW*CS-1&&z<MH*CS-1&&!solid(x,y,z)&&!solid(x,y+.75,z);
  return mt(Math.floor(x/CS),Math.floor(z/CS))!=='#'&&ok({y:y},x,z,b.r||.4);
}
/* 소환 · 부화 · 증원으로 나온 개체가 벽 속이면 부른 쪽(ax,az)으로 당기고, 그래도 안 되면 주변의 빈 자리, 마지막에는 가장 가까운 배치 칸으로 옮김 */
function spawnFix(b,ax,az){
  var x=b.x,z=b.z,y=b.y,t,a,d,px,pz,q,c,l,bd=1e9,best=null;
  function hy(px,pz){var cy=ZC?ZC[Math.floor(pz/CS)*MW+Math.floor(px/CS)]:0;return b.fly&&cy?Math.min(y,cy-1.2):y} /* 실내에서는 천장 아래로 */
  function put(px,pz){var h=hy(px,pz),f;if(!spotOk(b,px,h,pz))return false;b.x=px;b.z=pz;b.y=h;if(!b.fly){f=floorAt(px,pz,h);if(f<50)b.y=f}b.px=undefined;return true}
  if(put(x,z))return true;
  if(ax!==undefined)for(t=.75;t>=0;t-=.25)if(put(ax+(x-ax)*t,az+(z-az)*t))return true;
  for(d=.5;d<=7.5;d+=.5)for(a=0;a<12;a++)if(put(x+Math.cos(a*.5236)*d,z+Math.sin(a*.5236)*d))return true;
  l=SV&&Z&&Z.def?Z.def.spawn:SPAWN;for(q=0;q<l.length;q++){c=l[q];d=Math.hypot((c[0]+.5)*CS-x,(c[1]+.5)*CS-z);if(d<bd){bd=d;best=c}}
  if(best){b.x=(best[0]+.5)*CS;b.z=(best[1]+.5)*CS;b.y=b.fly?hy(b.x,b.z):best[2];b.px=undefined}
  return false;
}
function spawnWave(){
  /* 웨이브 변형: 4웨이브부터 30% 확률(보스 웨이브 제외) */
  scene.fog.near=22;scene.fog.far=104;st('wtm','display','none');WM=null;wmDone=0;
  if(!bossFor(wave+1)&&wave+1>=4&&Math.random()<.3)WM=['fog','elite','barrel','timed'][Math.random()*4|0];
  wave++;waveT=0;var bt=bossFor(wave),alive=0,q,c,t,tp,nw='',dd;for(q=0;q<bots.length;q++)if(bots[q].die<=0)alive++;
  var n=Math.max(0,Math.min((bt?Math.min(8,3+(wave/5|0)):Math.min(14,3+wave))+Object.keys(PEER).length*2,24-alive)); /* 참가자 1명당 적 2기 추가 */
  if(bt){ /* 보스 */
    t=0;do{c=SPAWN[Math.random()*SPAWN.length|0];t++}while(t<60&&(c[2]>0||Math.hypot((c[0]+.5)*CS-P.x,(c[1]+.5)*CS-P.z)<26));
    bossB=addBot(bt,c,bt==='over'?Math.max(1,wave/25):1+(wave-10)/25);sRoar();ringFx(bossB.x,0,bossB.z,0xc9a9ee,14,.9);
  }
  if(WM==='elite')n=Math.ceil(n*.6);
  if(WM==='fog'){scene.fog.near=3;scene.fog.far=30}
  if(WM==='timed')wmT=35;
  if(WM==='barrel'){for(q=0;q<COV.length;q++)if(COV[q].kind===2&&COV[q].dead){COV[q].dead=0;COV[q].fz=0;COV[q].hp=50;COV[q].g.visible=true}
    for(q=0;q<3;q++){t=0;do{c=SPAWN[Math.random()*SPAWN.length|0];t++}while(t<40&&Math.hypot((c[0]+.5)*CS-P.x,(c[1]+.5)*CS-P.z)<14);addBot('bomber',c)}}
  for(q=0;q<n;q++){
    tp=pickType(wave,bt?q+1:q);if(!seen[tp]){seen[tp]=1;nw=BT[tp].n}
    t=0;do{c=SPAWN[Math.random()*SPAWN.length|0];t++;dd=Math.hypot((c[0]+.5)*CS-P.x,(c[1]+.5)*CS-P.z)}while(t<50&&(dd<14||dd>(t<30?46:999)||(tp==='heavy'&&c[2]>0)));
    addBot(tp,c,0,tp!=='mite'&&(WM==='elite'?Math.random()<.5:wave>=6&&Math.random()<.1));
  }
  if(wave%5===0)for(q=0;q<COV.length;q++)if(COV[q].kind===2&&COV[q].dead){COV[q].dead=0;COV[q].fz=0;COV[q].hp=50;COV[q].g.visible=true}
  say('웨이브 '+wave+(bt?(bt==='over'?' · 슈퍼 보스 ':' · 보스 ')+BT[bt].n+' 출현':WM?' · 변형: '+{fog:'짙은 안개',elite:'정예 부대',barrel:'폭발물 지대',timed:'35초 내 섬멸'}[WM]:nw?' · '+nw+' 출현':''));if(!bt)sWave();
}
var msgT=0,noteT=0;
/* 큰 알림은 가운데에서 좌우로 펼쳐지고, 작은 알림은 아래에서 올라옴 */
function say(t){var e=$('msg');e.textContent=t;msgT=1.9;if(!RM&&e.animate)e.animate([{opacity:0,clipPath:'inset(0 50% 0 50%)',letterSpacing:'.22em'},{opacity:1,clipPath:'inset(0 0 0 0)',letterSpacing:'0em'}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'})}
function note(t){var e=$('note');e.textContent=t;noteT=1.5;if(!RM&&e.animate)e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:150,easing:'ease-out'})}

