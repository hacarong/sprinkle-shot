/* ================= 소리 ================= */
/* 모두 합성음. 경로: 효과음 버스(저역 통과) · UI 버스 · 환경음 버스 → 마스터 → 압축기. 잔향은 별도 버스 */
var AC=null,snd=true,NZ=null,NZB=null,MG=null,RV=null,DG=null,SFX=null,LPF=null,UIG=null,ERV=null,AMG={},ambT=4,ambK='',uiT=0,FXB={};
function initAudio(){
  if(AC)return;
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    var sr=AC.sampleRate,q,d,l=0,cmp=AC.createDynamicsCompressor();
    cmp.threshold.value=-15;cmp.knee.value=18;cmp.ratio.value=5;cmp.attack.value=.003;cmp.release.value=.16;
    /* 백색 잡음(타격·금속) · 갈색 잡음(저역 울림) */
    NZ=AC.createBuffer(1,sr*2,sr);d=NZ.getChannelData(0);for(q=0;q<d.length;q++)d[q]=Math.random()*2-1;
    NZB=AC.createBuffer(1,sr*2,sr);d=NZB.getChannelData(0);for(q=0;q<d.length;q++){l=(l+.02*(Math.random()*2-1))/1.02;d[q]=l*3.5}
    MG=AC.createGain();MG.gain.value=snd?.9*CFG.vol:0;MG.connect(cmp);cmp.connect(AC.destination);
    LPF=AC.createBiquadFilter();LPF.type='lowpass';LPF.frequency.value=20000;SFX=AC.createGain();SFX.connect(LPF);LPF.connect(MG);
    UIG=AC.createGain();UIG.gain.value=.8;UIG.connect(MG);
    /* 잔향 임펄스: 초기 반사 몇 개 + 점점 어두워지는 꼬리, 좌우를 다르게 */
    var il=sr*2.2|0,ib=AC.createBuffer(2,il,sr),c2,cvn=AC.createConvolver(),rf=AC.createBiquadFilter(),lp,t,p;
    for(c2=0;c2<2;c2++){d=ib.getChannelData(c2);lp=0;for(q=0;q<il;q++){t=q/il;lp+=((Math.random()*2-1)*Math.pow(1-t,3.2)-lp)*(.55-.42*t);d[q]=lp*1.7}
      for(q=0;q<7;q++){p=(sr*(.011+q*.013+Math.random()*.006))|0;d[p]+=(.55-q*.07)*(q%2?1:-1)}}
    cvn.buffer=ib;rf.type='highpass';rf.frequency.value=170;RV=AC.createGain();RV.gain.value=.5;RV.connect(rf);rf.connect(cvn);cvn.connect(MG);
    /* 환경음 층: 바람(야외) · 실내 저음 · 타이틀 화음. ambMix()로 섞음 */
    function layer(k,build){var g=AC.createGain();g.gain.value=0;g.connect(MG);build(g);AMG[k]=g}
    layer('wind',function(g){var w=AC.createBufferSource(),f=AC.createBiquadFilter(),lf=AC.createOscillator(),lg=AC.createGain();w.buffer=NZ;w.loop=true;f.type='bandpass';f.frequency.value=340;f.Q.value=.5;
      lf.frequency.value=.13;lg.gain.value=140;lf.connect(lg);lg.connect(f.frequency);w.connect(f);f.connect(g);w.start();lf.start()});
    /* 실내 저음: 갈색 잡음의 저역과 60Hz 근처의 좁은 대역. 발진기 없이 기계실의 낮은 울림을 냄 */
    layer('room',function(g){var w=AC.createBufferSource(),f=AC.createBiquadFilter(),w2=AC.createBufferSource(),f2=AC.createBiquadFilter(),g2=AC.createGain();
      w.buffer=NZB;w.loop=true;f.type='lowpass';f.frequency.value=220;w.connect(f);f.connect(g);w.start();
      w2.buffer=NZB;w2.loop=true;w2.playbackRate.value=.7;f2.type='bandpass';f2.frequency.value=62;f2.Q.value=5;g2.gain.value=2.2;w2.connect(f2);f2.connect(g2);g2.connect(g);w2.start(0,.7)});
    /* 타이틀: 화음 대신 느리게 숨 쉬는 공기 소리(낮은 대역 + 높은 대역)와 잔향 */
    layer('pad',function(g){[[NZB,150,.7,1.6,.06],[NZ,520,.6,.5,.045],[NZ,1700,.8,.16,.031]].forEach(function(a,n){var w=AC.createBufferSource(),f=AC.createBiquadFilter(),og=AC.createGain(),lf=AC.createOscillator(),lg=AC.createGain();
      w.buffer=a[0];w.loop=true;f.type='bandpass';f.frequency.value=a[1];f.Q.value=a[2];og.gain.value=a[3];lf.frequency.value=a[4];lg.gain.value=a[3]*.6;lf.connect(lg);lg.connect(og.gain); /* lf는 소리가 아니라 느린 세기 변화 */
      w.connect(f);f.connect(og);og.connect(g);w.start(0,n*.37);lf.start()});var r=AC.createGain();r.gain.value=.6;g.connect(r);r.connect(RV)});
    /* 지원 드론 구동음: 회전 날개가 끊어 내는 잡음을 1초 길이로 만들어 반복 */
    var db=AC.createBuffer(1,sr,sr),dd=db.getChannelData(0),dl=0,dw=AC.createBufferSource(),of=AC.createBiquadFilter();
    for(q=0;q<sr;q++){dl+=((Math.random()*2-1)-dl)*.2;dd[q]=dl*Math.pow(Math.abs(Math.sin(Math.PI*46*q/sr)),3)*2.4}
    dw.buffer=db;dw.loop=true;of.type='bandpass';of.frequency.value=380;of.Q.value=.7;DG=AC.createGain();DG.gain.value=0;dw.connect(of);of.connect(DG);DG.connect(MG);dw.start();
    /* 공간 잔향: 모든 효과음의 일부를 잔향으로 보냄. 실내에서 크게, 야외에서 작게(ambMix) */
    ERV=AC.createGain();ERV.gain.value=0;SFX.connect(ERV);ERV.connect(RV);
    setTimeout(function fw(){var k;if(!AC)return;for(k in FXP)if(!FXB[k]){try{fxBuf(k)}catch(e){}setTimeout(fw,14);return}},250);setTimeout(gunWarmAll,400);
    ambK='';
  }catch(e){AC=null}
}
/* 환경음 배합: 타이틀 · 아케이드(야외) · 무한 맵(실내/야외) · 일시정지 */
function ambMix(){
  if(!AC||!AMG.wind)return;
  var k=state==='menu'?'m':state==='pause'||state==='dead'?'p':SV?(MDEF.roof?'i':'o'):'a';if(k===ambK)return;ambK=k;
  var v={m:[.012,0,.05],p:[.01,.01,.02],a:[.05,0,0],i:[.008,.1,0],o:[.045,.03,0]}[k],t=AC.currentTime;
  AMG.wind.gain.setTargetAtTime(v[0],t,.8);AMG.room.gain.setTargetAtTime(v[1],t,.8);AMG.pad.gain.setTargetAtTime(v[2],t,1.2);
  if(ERV)ERV.gain.setTargetAtTime({m:0,p:.04,a:.05,i:.16,o:.06}[k],t,.5);
}
/* 실내 구역의 간헐음: 금속 삐걱임 · 물방울 · 먼 충격 · 환기구 */
function ambTick(dt){
  if(!AC||!SV||state!=='play')return;ambT-=dt;if(ambT>0)return;ambT=3.5+Math.random()*7;
  var r=Math.random(),pan=Math.random()*1.6-.8;
  if(r<.3){tone('sawtooth',150+Math.random()*60,120,.9,.025,{pan:pan,rev:.9,a:.3});tone('sine',620,560,.7,.012,{pan:pan,rev:.9,a:.2})}
  else if(r<.55){sfx('drip',.07,{pan:pan,rev:.9});sfx('drip',.05,{pan:pan,rev:.9,d:.19,rate:.8})}
  else if(r<.8)nz(.7,.07,'lowpass',160,50,{br:1,pan:pan,rev:.9,a:.02});
  else nz(1.4,.02,'bandpass',2600,1800,{q:1.5,pan:pan,rev:.5,a:.5});
}
function route(g,o){
  var last=g;
  if(o.pan&&AC.createStereoPanner){var p=AC.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,o.pan));g.connect(p);last=p}
  last.connect(o.ui?UIG:SFX);if(o.rev){var r=AC.createGain();r.gain.value=o.rev;last.connect(r);r.connect(RV)}
}
function env(g,t,vol,dur,a){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0002,vol),t+(a||.004));g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
/* 발진기 없이 '음높이가 느껴지는 잡음'을 냄: 좁은 대역 잡음이라 삐 소리 대신 툭 · 틱 · 쉭으로 들림.
   낮은 음(230Hz 미만)은 갈색 잡음의 저역으로 몸통 울림을 만듦. type은 대역의 좁기만 정함 */
function tone(type,f0,f1,dur,vol,o){
  if(!snd||!AC||vol<.004)return;o=o||{};var lo=f0<230;
  nz(dur,vol*(lo?2.6:2.4),lo?'lowpass':'bandpass',lo?f0*1.6:f0,lo?Math.max(34,f1*1.4):f1,{d:o.d,pan:o.pan,rev:o.rev,a:o.a,ui:o.ui,br:lo,q:lo?1:type==='sine'||type==='triangle'?4.5:2.6});
}
/* 미리 합성한 효과음(타격 · 부품 · 금속 · 천). 종류마다 2가지를 만들어 번갈아 쓰고 재생 속도를 조금씩 달리함 */
function fxBuf(k){var a=FXB[k],s,b,q;if(a)return a;a=FXB[k]=[];for(q=0;q<2;q++){s=fxSyn(FXP[k]||FXP.hit,AC.sampleRate);b=AC.createBuffer(1,s.length,AC.sampleRate);b.getChannelData(0).set(s);a.push(b)}return a}
function sfx(k,vol,o){
  if(!snd||!AC||vol<.004)return;o=o||{};
  try{var l=fxBuf(k),sr=AC.createBufferSource(),g=AC.createGain();sr.buffer=l[Math.random()*l.length|0];sr.playbackRate.value=(o.rate||1)*(.96+Math.random()*.08);g.gain.value=vol;sr.connect(g);route(g,o);sr.start(AC.currentTime+(o.d||0))}catch(e){}
}
/* 잡음: o.br 갈색 잡음(저역), 기본 백색 */
function nz(dur,vol,ft,f0,f1,o){
  if(!snd||!AC||!NZ||vol<.004)return;o=o||{};
  try{var t=AC.currentTime+(o.d||0),sr=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();sr.buffer=o.br?NZB:NZ;sr.loop=true;
    f.type=ft;f.Q.value=o.q||.8;f.frequency.setValueAtTime(Math.max(30,f0),t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
    env(g,t,vol,dur,o.a);sr.connect(f);f.connect(g);route(g,o);sr.start(t,Math.random()*1.6);sr.stop(t+dur+.03)}catch(e){}
}
function beep(f0,f1,t,v,type){tone(type||'square',f0,f1,t,v)}
/* 금속 부품 소리: 짧은 대역 잡음 + 낮은 몸통 */
function clack(d,f,v,q){nz(.04,v||.17,'bandpass',f,f*.78,{d:d,q:q||3});tone('square',f*.16,f*.12,.03,(v||.17)*.3,{d:d})}
/* 위치 → 패닝 · 감쇠 */
function sp(x,z,rev){var dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);return {pan:d<.6?0:(dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/d*.85,att:1/(1+d/12),rev:rev||0,d:0}}
/* 총성: 49-gunsyn.js가 만든 파형을 버퍼로 재생. 화기 · 환경(실내/야외)마다 3가지 변형을 두고 무작위로 골라 반복감을 줄임.
   첫 변형만 즉시 만들고 나머지는 한가할 때 채움 */
var GSB={},GSQ=[],GSV={rifle:.55,ar:.55,ar2:.55,smg:.42,pdw:.42,mp:.4,lmg:.56,dmr:.7,snp:.8,amr:.95,sg:.75,sg2:.68,pst:.46,rev:.7,sup:.4,gl:.6,rkt:.7,xbow:.42,rail:.8,arc:.3};
function gunMake(k,env){var s=gunSyn(GSP[k]||GSP.rifle,AC.sampleRate,env),b=AC.createBuffer(2,s.l.length,AC.sampleRate);b.getChannelData(0).set(s.l);b.getChannelData(1).set(s.r);return b}
/* 합성은 작업자 스레드에서 돌려 화면이 끊기지 않게 함. 작업자를 만들 수 없으면 기존처럼 틈틈이 합성 */
var GW=null,GWP={},GENE=['e_rifle','e_smg','e_mg','e_snp','e_sg','e_pst','e_can'];
function gunWorker(){
  if(GW!==null)return GW;
  try{var src='var GSP='+JSON.stringify(GSP)+';'+gunSyn.toString()+';onmessage=function(e){var d=e.data,s=gunSyn(GSP[d.k]||GSP.rifle,d.sr,d.env);postMessage({k:d.k,env:d.env,l:s.l,r:s.r},[s.l.buffer,s.r.buffer])}';
    GW=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
    GW.onmessage=function(e){var d=e.data,id=d.k+d.env,a,b;GWP[id]=Math.max(0,(GWP[id]||1)-1);if(!AC||d.env===GFREE)return;a=GSB[id]||(GSB[id]=[]);if(a.length>=3)return;
      b=AC.createBuffer(2,d.l.length,AC.sampleRate);b.getChannelData(0).set(d.l);b.getChannelData(1).set(d.r);a.push(b)};
    GW.onerror=function(){GW=0}}catch(e){GW=0}
  return GW;
}
var GFREE=-1;
function gunAsk(k,env,n){var id=k+env,w=gunWorker(),q;if(!w)return false;n=n-(GSB[id]?GSB[id].length:0)-(GWP[id]||0);for(q=0;q<n;q++){GWP[id]=(GWP[id]||0)+1;w.postMessage({k:k,env:env,sr:AC.sampleRate})}return true}
function gunBuf(k,env){
  var id=k+env,a=GSB[id];if(a&&a.length)return a;a=GSB[id]=[gunMake(k,env)]; /* 아직 준비되지 않은 소리: 이번 한 번만 바로 합성 */
  if(!gunAsk(k,env,3)){GSQ.push([a,k,env],[a,k,env]);gunIdle()}return a;
}
function gunIdle(){if(gunIdle.on||!GSQ.length)return;gunIdle.on=1;setTimeout(function(){gunIdle.on=0;var j=GSQ.shift();if(j&&AC){try{j[0].push(gunMake(j[1],j[2]))}catch(e){}}gunIdle()},120)}
/* 쓸 화기의 소리를 미리 만들어 첫 발의 끊김을 막음 */
function gunWarm(l){if(!AC)return;var env=SV&&MDEF.roof?1:0,q=0;if(gunWorker()){for(;q<l.length;q++)gunAsk(l[q],env,l[q].charAt(1)==='_'?2:3);return} /* 적의 총성은 2가지, 내 화기는 3가지 */
  (function nx(){if(q>=l.length)return;var k=l[q++];if(!GSB[k+env]){try{gunBuf(k,env)}catch(e){}}setTimeout(nx,30)})()}
/* 이번 판에 쓸 소리를 준비: 블리츠는 쓰는 화기 전부, 딥 섹터는 든 화기(주운 화기는 바닥에 놓일 때 준비)와 적의 총성.
   지금 쓰지 않는 환경(실내·실외)의 소리는 내려놓음 */
function gunWarmAll(){
  if(!AC)return;var sv=typeof SV!=='undefined'&&SV,env=sv&&MDEF.roof?1:0,k,l=GENE.slice();GFREE=1-env;for(k in GSB)if(+k.slice(-1)!==env)delete GSB[k];GSQ=GSQ.filter(function(j){return j[2]===env});
  if(sv&&typeof INV!=='undefined')INV.sl.forEach(function(w){if(w>=0&&WP[w].snd)l.push(WP[w].snd)});else for(k=0;k<6;k++)if(WP[k].snd)l.push(WP[k].snd);
  l.push('gl');gunWarm(l);
}
/* o: pan 좌우 · lp 저역 통과(거리감) · d 지연 · rev 잔향 */
function sGun(k,vol,o){
  if(!snd||!AC||vol<.004)return;o=o||{};
  try{var l=gunBuf(k,SV&&MDEF.roof?1:0),s=AC.createBufferSource(),g=AC.createGain(),last=g,t=AC.currentTime+(o.d||0),f,p,r;
    s.buffer=l[Math.random()*l.length|0];s.playbackRate.value=.965+Math.random()*.07;g.gain.value=vol;s.connect(g);
    if(o.lp&&o.lp<15000){f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp;f.Q.value=.3;g.connect(f);last=f}
    if(o.pan&&AC.createStereoPanner){p=AC.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,o.pan));last.connect(p);last=p}
    last.connect(SFX);if(o.rev){r=AC.createGain();r.gain.value=o.rev;last.connect(r);r.connect(RV)}
    s.start(t)}catch(e){}
}
function sShot(w){var k=WP[w]&&WP[w].snd||'rifle';sGun(k,GSV[k]||.55,{rev:k==='sup'||k==='xbow'?0:.1})}
function sBoom(x,z,k){
  var o=sp(x,z,.9),a=Math.min(1,o.att*2.2)*k,q;
  nz(.02,.7*a,'highpass',3000,1200,o);nz(1.15,.7*a,'lowpass',1000,55,o);nz(1.5,.6*a,'lowpass',240,40,{br:1,pan:o.pan,rev:.6});
  tone('sine',118,23,.95,.85*a,{pan:o.pan});tone('triangle',62,27,1.15,.42*a,{pan:o.pan,rev:.5});nz(.1,.5*a,'highpass',900,300,o);
  for(q=0;q<7;q++)nz(.05,.15*a,'highpass',2400+Math.random()*2500,1500,{pan:o.pan+(Math.random()-.5)*.6,d:.14+q*.08+Math.random()*.07});
}
/* 적의 총성: 거리에 따라 작아지고 어두워지며, 소리가 닿는 시간만큼 늦게 들림 */
function sBot(b){
  var dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz),c=BT[b.tp],k=c.snd||(b.boss&&!b.fly||b.tp==='heavy'||b.tp==='sentry'?'e_mg':b.tp==='sniper'?'e_snp':b.tp==='shield'?'e_pst':b.fly?'e_smg':'e_rifle');
  sGun(k,Math.min(.62,1.25/(1+d/10))*(k==='e_snp'||k==='e_can'?1.25:1),{pan:d<.6?0:(dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/d*.85,lp:Math.max(900,17000/(1+d/9)),d:Math.min(.25,d/343),rev:Math.min(.5,.12+d/90)});
}
function sWhiz(pan){nz(.13,.11,'bandpass',3400,800,{q:7,pan:pan})}
function sRico(x,z){var o=sp(x,z),a=Math.min(1,o.att*2);sfx('rico',.2*a,{pan:o.pan,rate:.8+Math.random()*.5});nz(.04,.12*a,'highpass',3200,2000,o)}
/* 재장전: 무기 종류마다 다른 부품 소리 */
function sReload(w){
  var r=relT(w),W=WP[w],q;
  if(w===3){nz(.1,.16,'bandpass',600,300,{d:.25,q:2});tone('sine',150,90,.12,.2,{d:r*.55});nz(.08,.2,'bandpass',900,500,{d:r*.55,q:2});clack(r-.2,1800,.16,4)}
  else if(w===7){clack(.15,1400,.18);nz(.2,.1,'bandpass',900,1800,{d:.4,q:1});for(q=0;q<4;q++)clack(r*.4+q*.09,2600+q*120,.07,6);clack(r*.72,800,.22,2);clack(r-.3,1900,.17,4);clack(r-.16,1300,.2,4)}
  else if(w===8){for(q=0;q<6;q++)clack(.12+q*r*.1,1500+q*110,.09,6);tone('triangle',160,330,.12,.1,{d:r*.75});clack(r-.12,2100,.14,5)}
  else if(w===9){clack(.08,2100,.14,4);clack(r*.5,1300,.17,3);clack(r-.18,2600,.15,5);clack(r-.1,1700,.17,4)}
  else if(w===10){clack(.1,1500,.15,4);for(q=0;q<6;q++)sfx('brass',.07,{d:.3+q*.035,rate:.8+Math.random()*.3});for(q=0;q<3;q++)clack(r*.45+q*.14,2300,.08,6);clack(r-.14,1200,.2,3)}
  else if(w===11){clack(.12,700,.2,2);for(q=0;q<4;q++){tone('sine',170,110,.07,.16,{d:r*.3+q*r*.13});clack(r*.3+q*r*.13,900,.08,3)}clack(r-.14,650,.22,2)}
  else if(w===12||w===5||w===4){tone('sine',520,160,.25,.07,{d:.1});clack(.14,1200,.15,3);clack(r*.55,850,.18,2.5);tone('sawtooth',120,880,.4,.05,{d:r-.45,a:.3})}
  else{clack(.12,1500,.17);clack(r*.55,950,.2,2.5);clack(r-.26,2300,.17,4);clack(r-.14,1400,.19,4);if(W&&W.cat===0)nz(.1,.05,'bandpass',500,900,{d:r*.3,q:1})}
}
function sSwitch(){nz(.09,.1,'bandpass',600,1500,{q:1});sfx('cloth',.1);sfx('latch',.13,{d:.2})}
function sHit(head){sfx(head?'head':'hit',head?.34:.26,{ui:1})} /* 명중 확인: 둔탁한 타격음, 머리는 더 날카롭게 */
function sKill(b){var o=sp(b.x,b.z),a=Math.min(1,o.att*2);sfx('kill',.32*a,{pan:o.pan});sfx('hit',.12,{ui:1,d:.03,rate:.7})}
function sHurt(sh){if(sh){sfx('shield',.3);nz(.08,.12,'highpass',2500,1500)}else{sfx('hurt',.5);nz(.2,.1,'lowpass',220,60,{br:1})}}
/* 발소리: 좌우 교대, 금속 바닥은 울림 추가 */
var stepN=0;
function sStep(up){var pn=(stepN++%2?.18:-.18),mt=up||SV&&Z&&Z.th.step;nz(.06,.07,'lowpass',mt?700:360,120,{pan:pn});tone('sine',mt?130:84,50,.06,.08,{pan:pn});nz(.02,.03,'highpass',2600,1800,{pan:pn});if(mt)tone('triangle',520+Math.random()*90,380,.07,.02,{pan:pn,rev:.5})}
function sPick(t){ /* 블리츠 습득음: 물건의 재질로 구분 */
  if(t==='hp')sfx('med',.22);else if(t==='am'){sfx('latch',.2);sfx('brass',.12,{d:.06})}else if(t==='rk'){sfx('plate',.24);sfx('latch',.14,{d:.09})}
  else if(t==='sd'){sfx('shield',.2);sfx('cloth',.12)}else if(t==='dr'||t==='as')sfx('chip',.2);
  else{nz(.22,.1,'bandpass',t==='sl'?2400:500,t==='sl'?500:2600,{q:1.2,rev:.3});sfx('cloth',.14)}
}
/* 무한 맵 습득음 */
function sLoot(k){
  if(k==='ammo'){sfx('latch',.18);sfx('brass',.1,{d:.07})}else if(k==='med')sfx('med',.22);else if(k==='scrap'){sfx('brass',.14,{rate:.7});sfx('brass',.1,{d:.05,rate:.9})}
  else if(k==='key')sfx('key',.2,{rev:.2});else if(k==='wp'){sfx('cloth',.16);sfx('latch',.2,{d:.1});sfx('latch',.16,{d:.2,rate:.8})}
  else if(k==='plate')sfx('plate',.24);else if(k==='chip')sfx('chip',.22);else sPick('am');
}
/* 격벽문: 유압음 + 구동음 + 끝에서 걸리는 소리 */
function sGate(x,z,open){var o=sp(x,z,.5),a=Math.min(1,o.att*2.6);o.q=1.2;nz(.7,.16*a,'bandpass',open?500:2200,open?2400:500,o);tone('sawtooth',open?70:110,open?120:64,.7,.12*a,{pan:o.pan,a:.1});
  nz(.12,.3*a,'lowpass',500,90,{br:1,pan:o.pan,d:.68,rev:.5});tone('square',150,90,.05,.1*a,{pan:o.pan,d:.68});nz(.3,.07*a,'highpass',5000,7000,{pan:o.pan,a:.05})}
/* 적의 무전: 짧은 잡음 두 번(송신 딸깍 · 잡음 낀 말소리) */
function sBark(b){var o=sp(b.x,b.z,.2),a=Math.min(1,o.att*2.2);nz(.03,.1*a,'bandpass',2400,1900,{q:4,pan:o.pan});nz(.16,.07*a,'bandpass',700+Math.random()*500,1300+Math.random()*600,{q:2.5,pan:o.pan,d:.05,a:.02});nz(.03,.08*a,'bandpass',2100,1700,{q:4,pan:o.pan,d:.24})}
function sHatch(x,z){var o=sp(x,z,.4),a=Math.min(1,o.att*2.4);nz(.3,.3*a,'lowpass',900,120,o);tone('sine',260,70,.25,.3*a,{pan:o.pan});nz(.2,.14*a,'bandpass',2400,900,{q:3,pan:o.pan,d:.05})}
function sSteam(x,z){var o=sp(x,z,.3),a=Math.min(1,o.att*2.4);o.a=.08;nz(1.1,.2*a,'highpass',2600,4800,o);nz(1,.1*a,'bandpass',900,1400,{q:1,pan:o.pan,a:.1})}
function sBreak(x,z){var o=sp(x,z,.7),a=Math.min(1,o.att*2.4),q;nz(.5,.5*a,'lowpass',1200,90,o);nz(.9,.4*a,'lowpass',260,50,{br:1,pan:o.pan});tone('sine',90,34,.4,.5*a,{pan:o.pan});for(q=0;q<6;q++)nz(.06,.12*a,'bandpass',900+Math.random()*1400,500,{q:2,pan:o.pan,d:.15+q*.09})}
/* UI: 이동 · 선택 · 열기 · 닫기 · 시작 · 거부 · 구매 */
function sUi(k){
  if(!AC)return;
  if(k==='hover'){if(tNow-uiT<.05)return;uiT=tNow;sfx('uiTick',.07,{ui:1})}
  else if(k==='click')sfx('uiClick',.2,{ui:1});else if(k==='open')sfx('uiOpen',.16,{ui:1});else if(k==='close')sfx('uiClose',.14,{ui:1});
  else if(k==='start'){nz(.5,.14,'bandpass',300,3200,{q:1.2,ui:1,rev:.5});sfx('drum',.5,{ui:1,d:.42,rev:.3})}
  else if(k==='deny')sfx('uiDeny',.22,{ui:1});else if(k==='buy')sfx('uiBuy',.2,{ui:1,rev:.2});
}
function sCharge(b,dur){var o=sp(b.x,b.z);tone('sawtooth',300,1700,dur,.06*Math.min(1,o.att*2.4),{pan:o.pan,a:dur*.6})}
function sBeep(b){var o=sp(b.x,b.z);sfx('ping',.3*Math.min(1,o.att*2.5),{pan:o.pan})} /* 정찰 드론 포착: 셔터가 두 번 끊기는 소리 */
function sSlash(b){var o=sp(b.x,b.z);o.q=2;nz(.13,.24,'bandpass',2600,600,o);tone('sawtooth',700,200,.08,.06,{pan:o.pan})}
function sRoar(){tone('sawtooth',72,38,1.5,.5,{rev:.9,a:.25});tone('sawtooth',108,56,1.5,.3,{rev:.9,a:.25});nz(1.3,.3,'lowpass',420,90,{rev:.9,a:.2});nz(1.6,.3,'lowpass',200,40,{br:1,a:.2})}
function sWave(){sfx('drum',.45,{rev:.4});sfx('drum',.38,{d:.26,rev:.4,rate:1.18})} /* 웨이브 시작: 북 두 번 */
function sClear(){sfx('drum2',.4,{rev:.4});sfx('drum2',.32,{d:.14,rev:.4,rate:1.2});sfx('drum',.42,{d:.3,rev:.5})}
function sHeart(){sfx('heart',.6);sfx('heart',.45,{d:.22,rate:.9})}
function sCombo(n){n=Math.min(n,6);sfx('hit',.14+n*.012,{ui:1,rate:1+n*.07});sfx('uiTick',.08,{ui:1,d:.06})}
function sSlow(on){if(on){tone('sine',900,110,.9,.2,{rev:.6});nz(.9,.12,'lowpass',2500,150,{rev:.6})}else tone('sine',130,800,.5,.14,{rev:.4})}
function sShieldHit(x,z){var o=sp(x,z),a=Math.min(1,o.att*2.5);sfx('shield',.26*a,{pan:o.pan});nz(.05,.16*a,'highpass',3500,2500,o)}
function sAir(x,z,d){var o=sp(x,z);tone('sine',2600,420,1,.09*Math.min(1,o.att*2.5),{pan:o.pan,d:d,a:.3})}
function sLob(b){var o=sp(b.x,b.z);tone('sine',320,110,.14,.24*Math.min(1,o.att*2),{pan:o.pan});nz(.08,.2*Math.min(1,o.att*2),'lowpass',900,300,o)}
function sPad(){tone('sine',220,900,.26,.2);tone('triangle',330,1350,.26,.1);nz(.2,.1,'bandpass',500,2500,{q:1.5})}
function sTele(){nz(.45,.2,'bandpass',300,3200,{q:2,rev:.6});tone('sine',1300,180,.4,.14,{rev:.6});tone('sine',180,1300,.35,.08,{d:.1,rev:.6})}
function sFreeze(){tone('sine',2300,3400,.5,.1,{rev:.8});tone('triangle',3100,4200,.6,.06,{d:.05,rev:.8});nz(.6,.16,'highpass',6000,3000,{rev:.8})}
function sDash(b){var o=sp(b.x,b.z,.5);o.q=1;nz(.8,.5*Math.min(1,o.att*2.5),'bandpass',200,1800,o);tone('sawtooth',60,180,.7,.3*Math.min(1,o.att*2.5),{pan:o.pan})}
function sDrone(x,z){var o=sp(x,z);tone('square',1250,700,.06,.045,{pan:o.pan});nz(.04,.05,'highpass',3000,2200,o)}
document.addEventListener('visibilitychange',function(){if(!AC)return;try{if(document.hidden)AC.suspend();else AC.resume()}catch(e){}});
/* 첫 입력에서 오디오를 깨움: 타이틀 화면의 화음과 UI 음이 바로 들리도록 */
(function(){function wake(){initAudio();if(AC&&AC.state==='suspended'){try{AC.resume()}catch(e){}}}addEventListener('pointerdown',wake,true);addEventListener('keydown',wake,true)})();
