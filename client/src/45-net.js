/* ================= 협동 멀티 (1단계) =================
   방장의 브라우저가 적·웨이브를 시뮬레이션하고 초당 12회 스냅숏을 보냅니다.
   참가자는 자기 캐릭터만 직접 움직이고, 적에게 준 피해를 방장에게 전달합니다.
   서버(/ws)는 같은 방 안에서 메시지를 중계만 합니다. */
var NET={on:false,ws:null,id:0,host:false,hostId:0,room:'',guest:false,names:{},pT:0,wT:0,tT:0,hq:{},hT:0,rev:0,bT:0,fT:0,pn:0},NIT={},
    PEER={},NBT={},NID=0,TG=null,TPN=Object.keys(BT);
function netSend(s){if(NET.ws&&NET.ws.readyState===1)try{NET.ws.send(JSON.stringify({t:'state',s:s}))}catch(e){}}
function r1(v){return Math.round(v*10)/10}
function netStatus(t){var e=$('nst');if(e)e.textContent=t}
function netList(){
  var ids=Object.keys(NET.names),l=ids.map(function(i){return NET.names[i]+(+i===NET.hostId?' (방장)':'')+(+i===NET.id?' (나)':'')}).join(', ');
  netStatus(NET.on?'방 '+NET.room+' · '+ids.length+'명 · '+l+(NET.host?' · 시작을 누르면 참가자도 함께 시작':' · 방장이 시작하면 자동 합류'):'연결 안 됨');
  $('njoin').hidden=NET.on;$('nleave').hidden=!NET.on;setL('go',NET.on&&!NET.host&&state!=='pause'?'방장 시작 대기':state==='pause'?'계속':state==='dead'?'다시 시작':'게임 시작');goSave();
  /* 멀티는 아케이드 전용 */
  var mi=document.querySelector('.mode.inf'),ii=mi.querySelector('input');ii.disabled=NET.on;mi.style.opacity=NET.on?.45:'';if(NET.on&&MODE==='inf')setMode('arc');else menuText();
}
function netJoin(){
  if(NET.ws)return;
  if(SV&&state!=='menu'){netStatus(MODN.inf+'를 진행하는 동안에는 입장할 수 없습니다. 메인 화면에서 입장하세요.');return}
  var name=($('nname').value||'').trim(),room=($('nroom').value||'').trim().toUpperCase();
  if(!/^[A-Z0-9]{4,8}$/.test(room)){netStatus('방 코드는 영문·숫자 4~8자');$('nroom').focus();return}
  CFG.name=name.slice(0,12);saveCfg();
  var ws;try{ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws')}catch(e){netStatus('이 환경에서는 멀티 서버에 연결할 수 없음');return}
  NET.ws=ws;netStatus('연결 중');
  ws.onopen=function(){ws.send(JSON.stringify({t:'join',room:room,name:CFG.name||'플레이어'}))};
  ws.onerror=function(){netStatus('멀티 서버에 연결할 수 없음')};
  ws.onclose=function(){var was=NET.on,g=NET.guest;netReset();if(was)netStatus('연결 종료');if(g&&state!=='menu'&&state!=='dead'){ST.cause='연결 종료';over()}};
  ws.onmessage=function(ev){var m;try{m=JSON.parse(ev.data)}catch(e){return}
    if(m.t==='joined'){NET.on=true;NET.id=m.id;NET.room=m.room;NET.hostId=m.host;NET.host=m.host===m.id;NET.names={};m.players.forEach(function(p){NET.names[p.id]=p.name});netList()}
    else if(m.t==='peer_join'){NET.names[m.player.id]=m.player.name;netList();note(m.player.name+' 입장')}
    else if(m.t==='peer_leave'){note((NET.names[m.id]||'참가자')+' 퇴장');delete NET.names[m.id];netDrop(m.id);
      if(m.id===NET.hostId&&!NET.host){NET.ws.close()}else netList()}
    else if(m.t==='error'){netStatus(m.reason==='full'?'방이 가득 참(최대 4명)':'방 코드가 올바르지 않음');ws.close()}
    else if(m.t==='state'&&m.s)netMsg(m.id,m.s)};
}
function netReset(){
  for(var i in PEER)netDrop(i);
  NET.on=false;NET.ws=null;NET.host=false;NET.guest=false;NET.id=0;NET.names={};netList();
}
function netLeave(){if(NET.ws)NET.ws.close()}
function netDrop(id){var p=PEER[id];if(p){scene.remove(p.g);p.m.mat.dispose();delete PEER[id]}}
/* 다른 플레이어 표시 모델 */
/* 동료가 든 화기: 간략판 지오메트리를 화기 번호별로 한 번만 만들어 공유 */
var AVG={};
function avGun(p,n){if(p.w===n||!guns[n])return;p.w=n;var a,e=AVG[n];if(!e){a=new Acc();e=AVG[n]={z:gunPut(a,n,1),g:finG(a)}}p.m.gun.children[0].geometry=e.g;p.m.fl.position.z=e.z}
function mkAvatar(name){ /* 동료: 전용 외형(모자 · 헤드셋 · 배낭)과 이름표 */
  var m=mkBot('ally'),c=document.createElement('canvas'),x;c.width=256;c.height=64;x=c.getContext('2d');
  x.font='bold 30px sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=6;x.strokeStyle='#161616';x.fillStyle='#EEECE9';x.strokeText(name,128,32);x.fillText(name,128,32);
  var sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false}));sp.scale.set(2,.5,1);sp.position.y=2.35;m.g.add(sp);m.sh.visible=false;
  return m;
}
function netMsg(from,s){
  if(s.k==='p'){ /* 플레이어 위치 */
    var p=PEER[from];if(!p){p=PEER[from]={id:from,m:mkAvatar(s.n||NET.names[from]||'플레이어'),x:s.x,y:s.y,z:s.z,yw:s.yw,ph:0};p.g=p.m.g;p.g.position.set(s.x,s.y,s.z)}
    p.nx=s.x;p.ny=s.y;p.nz=s.z;p.yw=s.yw;p.hp=s.hp;p.alive=s.hp>0;p.t=tNow;
    /* 화기 · 조준 높이 · 웅크림 · 사격. 항목이 없는 구버전은 기본 모습 그대로 */
    if(s.w!=null)avGun(p,s.w);p.pt=s.pt||0;p.cr=s.cr?1:0;if(s.f!=null){if(p.f!=null&&s.f!==p.f&&p.alive){p.fa=.07;peerShot(p)}p.f=s.f}
  }else if(s.k==='w'){if(!NET.host&&from===NET.hostId)netWorld(s)}
  else if(s.k==='h'){ /* 참가자가 준 피해 → 방장이 적용 */
    if(!NET.host||state==='dead'||state==='menu')return;
    for(var q=0;q<bots.length;q++)if(bots[q].nid===s.b){if(bots[q].die<=0){KW='동료';dmgBot(bots[q],Math.max(0,Math.min(1500,+s.d||0)),s.x,s.y,s.z,!!s.hd,s.g?1:0,s.n?true:0)}break}
  }else if(s.k==='d'){if(s.to===NET.id&&NET.guest&&state==='play'){hitBy=s.by||'적';hurtP(s.d,s.sx,s.sz)}}
  else if(s.k==='t'){tracer(s.a[0],s.a[1],s.a[2],s.b[0],s.b[1],s.b[2],s.c?0xff9f8a:0x9fe8d8)}
  else if(s.k==='dn'){ /* 동료 쓰러짐: 공용 재투입 횟수 차감 */
    if(!NET.host||state==='dead'||state==='menu')return;NET.rev--;
    if(NET.rev<0){ST.cause='재투입 횟수 소진';over()}else note((NET.names[from]||'동료')+' 쓰러짐 · 재투입 '+NET.rev+'회 남음')}
  else if(s.k==='pk'){if(NET.host)for(var w=items.length-1;w>=0;w--)if(items[w].nid===s.i){scene.remove(items[w].g);items.splice(w,1)}}
  else if(s.k==='fz'){if(NET.host)for(var f=0;f<bots.length;f++){var fb=bots[f];if(fb.die<=0&&fb.tp!=='pylon'&&Math.hypot(fb.x-s.x,fb.z-s.z)<17)fb.frz=fb.boss?1.5:4.5}}
  else if(s.k==='o'){if(NET.guest&&state!=='dead'&&state!=='menu'){ST.cause=s.c||'방장 사망';over()}}
}
/* 참가자: 방장 스냅숏으로 적 상태 갱신 */
function netWorld(s){
  if(s.m!==MAPI||MDEF!==MAPS[MAPI]){setArcMap(s.m);$('mp').value=MAPI}
  if(s.st===0)return;
  if(s.st===2&&state==='play'&&tNow-NET.pn>4){NET.pn=tNow;note('방장이 강화 선택 중 · 전투 일시 중지')}
  if(s.rv!==undefined)NET.rev=s.rv;
  if(state==='menu'||state==='dead'||!NET.guest)startGuest();
  if(s.w!==wave){var first=wave===0;wave=s.w;hudC='';if(!first){say('웨이브 '+wave);P.hp=Math.min(P.mhp,P.hp+15);for(var wi=0;wi<6;wi++)if(wi<3||P.am[wi]+P.rs[wi]>0||META.own[WP[wi].own])P.rs[wi]=Math.min(WP[wi].max,P.rs[wi]+WP[wi].add);P.gr=Math.min(5+PK.grx,P.gr+1);
      if((wave-1)%2===0&&pkW!==wave-1&&state==='play'){pkW=wave-1;openPick()}}}
  kills=s.kl;
  for(var q=0;q<s.b.length;q++){var a=s.b[q],b=NBT[a[0]];
    if(!b||bots.indexOf(b)<0){if(a[7]&1)continue;b=addBot(TPN[a[1]],[0,0,0],1,!!(a[7]&2));b.nid=a[0];NBT[a[0]]=b;b.x=a[2];b.y=a[3];b.z=a[4];b.px=undefined;if(b.boss)bossB=b}
    b.nx=a[2];b.ny=a[3];b.nz=a[4];b.nrot=a[5];b.hp=a[6]/100*b.mhp;b.nt=tNow;b.frz=a[7]&4?1:0;b.inv=a[7]&8?1:0;b.burn=a[7]&16?1:0;
    if(a[7]&1&&b.die<=0){b.die=b.tp==='bomber'||b.tp==='mite'||b.tp==='pylon'?.05:1.3;b.m.sh.visible=false;sKill(b);chunks(b.x,b.y+b.sc,b.z,b.boss?44:6,BT[b.tp].col,b.boss?10:5)}}
  /* 드롭 아이템: 방장 목록에 맞춰 만들고 지움 */
  var sn={},it;if(s.it){for(q=0;q<s.it.length;q++){a=s.it[q];sn[a[0]]=1;it=NIT[a[0]];if(!it){it={g:mkItem(a[1]),type:a[1],x:a[2],y:a[3],z:a[4],life:99,nid:a[0]};items.push(it);NIT[a[0]]=it}it.life=99}
    for(q=items.length-1;q>=0;q--){it=items[q];if(it.nid&&!sn[it.nid]){scene.remove(it.g);delete NIT[it.nid];items.splice(q,1)}}}
}
function netBots(dt){
  for(var q=bots.length-1;q>=0;q--){var b=bots[q];b.hit-=dt;b.fl-=dt;
    if(b.die>0){b.die-=dt;if(b.die<=0){killMesh(b);bots.splice(q,1)}continue}
    if(tNow-b.nt>1.5){killMesh(b);bots.splice(q,1);continue}
    var k=Math.min(1,dt*12),ox=b.x,oz=b.z;b.x+=(b.nx-b.x)*k;b.y+=(b.ny-b.y)*k;b.z+=(b.nz-b.z)*k;b.rot=b.nrot;
    b.ph+=b.fly?dt*30:Math.hypot(b.x-ox,b.z-oz)*2.6/b.sc}
}
/* 참가자의 피해는 방장에게 전달. 지속 피해는 0.1초 단위로 모아서 보냄 */
function netHit(b,amt,x,y,z,head,src,noNum){
  if(b.die>0||b.inv)return;
  if(noNum!==2)b.hit=.1;if(!noNum)dmgNum(x,y+.3,z,amt,head);
  if(noNum===2){NET.hq[b.nid]=(NET.hq[b.nid]||0)+amt;return}
  netSend({k:'h',b:b.nid,d:Math.round(amt),hd:head?1:0,g:src===1?1:0,n:1,x:r1(x),y:r1(y),z:r1(z)});
}
/* 쓰러짐: 공용 재투입 횟수를 쓰고 시작 지점에서 다시 투입. 횟수가 바닥나면 판 종료 */
function netDown(){
  if(NET.guest)netSend({k:'dn'});else NET.rev--;
  note('쓰러짐 · 시작 지점에서 재투입'+(NET.guest?'':' · '+NET.rev+'회 남음'));P.hp=P.mhp;P.x=(MDEF.start[0]+.5)*CS;P.z=(MDEF.start[1]+.5)*CS;P.y=0;P.vy=0;P.px=undefined;P.sh=40;hurt=1;hudC='';
}
/* 방장: 적마다 가장 가까운 생존 플레이어를 노림 */
function netAlive(){for(var i in PEER)if(PEER[i].alive&&tNow-PEER[i].t<2)return true;return false}
function netTarget(b){
  var best=P,bd=Math.hypot(P.x-b.x,P.z-b.z),i,p,d;
  for(i in PEER){p=PEER[i];if(!p.alive||tNow-p.t>2)continue;d=Math.hypot(p.x-b.x,p.z-b.z);if(d<bd){bd=d;best=p}}
  return best;
}
function hurtT(dmg,sx,sz){
  if(!TG||TG===P)return hurtP(dmg,sx,sz);
  netSend({k:'d',to:TG.id,d:Math.round(dmg),sx:r1(sx),sz:r1(sz),by:hitBy});return false;
}
function netBlast(x,y,z){ /* 방장: 폭발에 휘말린 참가자에게 피해 전달 */
  for(var i in PEER){var p=PEER[i],d=Math.hypot(p.x-x,p.y+1-y,p.z-z);if(p.alive&&d<4.6)netSend({k:'d',to:p.id,d:Math.round(36*(1-d/4.6)),sx:r1(x),sz:r1(z),by:'폭발'})}
}
/* 동료의 총소리: 거리에 따라 줄이고 방향을 줌 */
function peerShot(p){var W=WP[p.w],d=Math.hypot(p.x-P.x,p.z-P.z);if(!W||!W.snd||d>70)return;sGun(W.snd,(GSV[W.snd]||.5)*.8/(1+d*.09),{pan:Math.max(-1,Math.min(1,Math.sin(Math.atan2(p.x-P.x,p.z-P.z)-P.yaw+Math.PI))),lp:d>12?16000/(1+d*.05):0})}
function netFrame(dt){
  var i,p,k;
  for(i in PEER){p=PEER[i];k=Math.min(1,dt*12);p.x+=(p.nx-p.x)*k;p.y+=(p.ny-p.y)*k;p.z+=(p.nz-p.z)*k;var ox=p.g.position.x,oz=p.g.position.z,sw;p.g.position.set(p.x,p.y,p.z);p.g.rotation.y=p.yw+Math.PI;p.g.visible=p.alive&&tNow-p.t<3;
    var m=p.m,cr=p.cA=(p.cA||0)+((p.cr||0)-(p.cA||0))*Math.min(1,dt*10),pt=p.pA=(p.pA||0)+((p.pt||0)-(p.pA||0))*Math.min(1,dt*10);
    p.ph+=Math.hypot(p.x-ox,p.z-oz)*2.6;sw=Math.sin(p.ph)*.7*(1-cr*.55);
    /* 웅크림: 몸을 낮추고 무릎을 굽힘. 조준 높이: 상체와 팔, 총을 함께 기울임 */
    m.u.position.y=-.36*cr;m.thL.rotation.x=sw-cr*1.15;m.thR.rotation.x=-sw-cr*.5;m.knL.rotation.x=Math.max(0,Math.sin(p.ph+1.3))*.84*(1-cr)+cr*1.5;m.knR.rotation.x=Math.max(0,Math.sin(p.ph+4.44))*.84*(1-cr)+cr*1.6;
    m.up.rotation.x=-pt*.35+cr*.18;m.aR.rotation.x=-1.15-pt*.5;m.aL.rotation.x=-1.15-pt*.5;m.gun.rotation.x=-pt*.55;
    if(p.fa>0)p.fa-=dt;m.fl.visible=p.fa>0}
  if(!NET.on)return;
  var live=state==='play'||state==='pick'||state==='pause';
  NET.pT+=dt;if(NET.pT>=.08&&live){NET.pT=0;netSend({k:'p',x:r1(P.x),y:r1(P.y),z:r1(P.z),yw:Math.round(P.yaw*100)/100,hp:Math.max(0,Math.round(P.hp)),n:CFG.name||'플레이어',w:CUR,pt:Math.round(P.pitch*20)/20,cr:P.ch>.5?1:0,f:shotN&255})}
  if(NET.guest){NET.hT+=dt;if(NET.hT>=.1){NET.hT=0;for(i in NET.hq){if(NET.hq[i]>=1)netSend({k:'h',b:+i,d:Math.round(NET.hq[i]),n:1});delete NET.hq[i]}}}
  /* 방장: 참가자별 흐름장을 0.3초마다 갱신해 적이 각자의 표적으로 길을 찾게 함 */
  if(NET.host&&state==='play'){NET.fT+=dt;if(NET.fT>=.3){NET.fT=0;for(i in PEER){p=PEER[i];if(!p.dd||p.dd.length!==NN)p.dd=new Int16Array(NN);flow(p,p.dd)}}}
  if(NET.host){NET.wT+=dt;if(NET.wT>=.085){NET.wT=0;var arr=[],q,b,its=[];
    if(live)for(q=0;q<bots.length;q++){b=bots[q];arr.push([b.nid,TPN.indexOf(b.tp),r1(b.x),r1(b.y),r1(b.z),Math.round(b.rot*100)/100,Math.max(0,Math.round(b.hp/b.mhp*100)),(b.die>0?1:0)|(b.el?2:0)|(b.frz>0?4:0)|(b.inv?8:0)|(b.burn>0?16:0)])}
    if(live)for(q=0;q<items.length;q++){b=items[q];if(!b.nid)b.nid=++NID;its.push([b.nid,b.type,r1(b.x),r1(b.y),r1(b.z)])}
    netSend({k:'w',m:MAPI,w:wave,kl:kills,st:state==='pick'?2:live?1:0,rv:NET.rev,b:arr,it:its})}}
}
function startGuest(){
  initAudio();if(AC&&AC.state==='suspended'){try{AC.resume()}catch(e){}}
  bank();cap=null;closeSheet(1);arcWorld();reset();NIT={};$('wvl').textContent='웨이브';NET.guest=true;state='play';$('ov').hidden=true;$('rst').hidden=true;$('pk').hidden=true;$('inv').hidden=true;firing=false;K={};acc=0;pend=1e9;
  ST.sw=0;P.x+=(NET.id%3-1)*1.5;tipOn=false;$('tip').textContent='';note('협동 합류 · 적 피해는 방장이 판정');try{cv.focus()}catch(e){}
}
(function(){
  $('nname').value=CFG.name||'';
  $('njoin').addEventListener('click',netJoin);$('nleave').addEventListener('click',netLeave);
  $('nroom').addEventListener('keydown',function(e){if(e.key==='Enter')netJoin()});
})();
