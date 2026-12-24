/* ================= 소리 ================= */
/* 모두 합성음. 경로: 효과음 버스(저역 통과) · UI 버스 · 환경음 버스 → 마스터 → 압축기. 잔향은 별도 버스 */
var AC=null,snd=true,NZ=null,NZB=null,MG=null,RV=null,DG=null,SFX=null,LPF=null,UIG=null,AMG={},ambT=4,ambK='',uiT=0;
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
    layer('room',function(g){var w=AC.createBufferSource(),f=AC.createBiquadFilter(),o=AC.createOscillator(),o2=AC.createOscillator(),of=AC.createBiquadFilter(),og=AC.createGain();
      w.buffer=NZB;w.loop=true;f.type='lowpass';f.frequency.value=220;w.connect(f);f.connect(g);w.start();
      o.type='sawtooth';o.frequency.value=55;o2.type='sawtooth';o2.frequency.value=55.6;of.type='lowpass';of.frequency.value=150;og.gain.value=.35;o.connect(of);o2.connect(of);of.connect(og);og.connect(g);o.start();o2.start()});
    layer('pad',function(g){[110,164.81,220,261.63].forEach(function(fq,n){var o=AC.createOscillator(),og=AC.createGain(),lf=AC.createOscillator(),lg=AC.createGain();
      o.type=n%2?'triangle':'sine';o.frequency.value=fq;o.detune.value=n*4-6;og.gain.value=.22-n*.03;lf.frequency.value=.07+n*.023;lg.gain.value=.1;lf.connect(lg);lg.connect(og.gain);
      o.connect(og);og.connect(g);o.start();lf.start()});var r=AC.createGain();r.gain.value=.5;g.connect(r);r.connect(RV)});
    /* 지원 드론 구동음 */
    var o=AC.createOscillator(),o2=AC.createOscillator(),of=AC.createBiquadFilter();o.type='sawtooth';o.frequency.value=92;o2.type='sawtooth';o2.frequency.value=139;
    of.type='lowpass';of.frequency.value=420;DG=AC.createGain();DG.gain.value=0;o.connect(of);o2.connect(of);of.connect(DG);DG.connect(MG);o.start();o2.start();
    ambK='';
  }catch(e){AC=null}
}
/* 환경음 배합: 타이틀 · 아케이드(야외) · 무한 맵(실내/야외) · 일시정지 */
function ambMix(){
  if(!AC||!AMG.wind)return;
  var k=state==='menu'?'m':state==='pause'||state==='dead'?'p':SV?(MDEF.roof?'i':'o'):'a';if(k===ambK)return;ambK=k;
  var v={m:[.012,0,.05],p:[.01,.01,.02],a:[.05,0,0],i:[.008,.1,0],o:[.045,.03,0]}[k],t=AC.currentTime;
  AMG.wind.gain.setTargetAtTime(v[0],t,.8);AMG.room.gain.setTargetAtTime(v[1],t,.8);AMG.pad.gain.setTargetAtTime(v[2],t,1.2);
}
/* 실내 구역의 간헐음: 금속 삐걱임 · 물방울 · 먼 충격 · 환기구 */
function ambTick(dt){
  if(!AC||!SV||state!=='play')return;ambT-=dt;if(ambT>0)return;ambT=3.5+Math.random()*7;
  var r=Math.random(),pan=Math.random()*1.6-.8;
  if(r<.3){tone('sawtooth',150+Math.random()*60,120,.9,.025,{pan:pan,rev:.9,a:.3});tone('sine',620,560,.7,.012,{pan:pan,rev:.9,a:.2})}
  else if(r<.55){tone('sine',1900,900,.05,.03,{pan:pan,rev:.9});tone('sine',1500,700,.05,.02,{pan:pan,rev:.9,d:.19})}
  else if(r<.8)nz(.7,.07,'lowpass',160,50,{br:1,pan:pan,rev:.9,a:.02});
  else nz(1.4,.02,'bandpass',2600,1800,{q:1.5,pan:pan,rev:.5,a:.5});
}
function route(g,o){
  var last=g;
  if(o.pan&&AC.createStereoPanner){var p=AC.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,o.pan));g.connect(p);last=p}
  last.connect(o.ui?UIG:SFX);if(o.rev){var r=AC.createGain();r.gain.value=o.rev;last.connect(r);r.connect(RV)}
}
function env(g,t,vol,dur,a){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0002,vol),t+(a||.004));g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
function tone(type,f0,f1,dur,vol,o){
  if(!snd||!AC||vol<.004)return;o=o||{};
  try{var t=AC.currentTime+(o.d||0),os=AC.createOscillator(),g=AC.createGain();os.type=type;
    os.frequency.setValueAtTime(Math.max(20,f0),t);os.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
    env(g,t,vol,dur,o.a);os.connect(g);route(g,o);os.start(t);os.stop(t+dur+.03)}catch(e){}
}
/* 잡음: o.br 갈색 잡음(저역), 기본 백색 */
function nz(dur,vol,ft,f0,f1,o){
  if(!snd||!AC||!NZ||vol<.004)return;o=o||{};
  try{var t=AC.currentTime+(o.d||0),sr=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();sr.buffer=o.br?NZB:NZ;sr.loop=true;
    f.type=ft;f.Q.value=o.q||.8;f.frequency.setValueAtTime(Math.max(30,f0),t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
    env(g,t,vol,dur,o.a);sr.connect(f);f.connect(g);route(g,o);sr.start(t,Math.random()*1.6);sr.stop(t+dur+.03)}catch(e){}
}
function beep(f0,f1,t,v,type){tone(type||'square',f0,f1,t,v)}
/* 금속 부품 소리: 짧은 대역 잡음 + 낮은 사각파 */
function clack(d,f,v,q){nz(.04,v||.17,'bandpass',f,f*.78,{d:d,q:q||3});tone('square',f*.16,f*.12,.03,(v||.17)*.3,{d:d})}
/* 위치 → 패닝 · 감쇠 */
function sp(x,z,rev){var dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);return {pan:d<.6?0:(dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/d*.85,att:1/(1+d/12),rev:rev||0,d:0}}
/* 총성: 타격음(고역) · 몸통(중역) · 저역 충격 · 잔향 꼬리. v는 발마다 조금씩 다른 음높이 */
var SHOTS=[
  function(v){nz(.012,.5,'highpass',5200,3000);nz(.085,.36,'bandpass',1900*v,600,{q:.7,rev:.3});nz(.24,.2,'lowpass',2600,320,{rev:.5,d:.008});tone('triangle',215*v,50,.1,.42);tone('square',2100*v,800,.018,.05)},
  function(v){nz(.014,.6,'highpass',3800,1800);nz(.3,.6,'lowpass',1500*v,150,{rev:.6});nz(.5,.3,'lowpass',420,60,{br:1,rev:.5});tone('sine',128*v,34,.28,.7);nz(.08,.3,'bandpass',1500,700,{q:.6})},
  function(v){nz(.012,.7,'highpass',6000,2600);nz(.12,.6,'bandpass',1500*v,300,{q:.6,rev:.8});nz(.7,.4,'lowpass',3200,150,{rev:.95,d:.01});nz(.6,.3,'lowpass',300,50,{br:1});tone('sine',160*v,30,.34,.7)},
  function(v){nz(.55,.44,'bandpass',260,2700,{q:1.1,rev:.5});tone('sawtooth',80*v,250,.4,.2);nz(.16,.4,'lowpass',900,170);tone('sine',72,38,.22,.5);nz(.4,.25,'lowpass',260,60,{br:1})},
  function(){},
  function(v){tone('sawtooth',400,2600*v,.06,.1);nz(.014,.6,'highpass',7000,3000,{d:.05});nz(.5,.5,'bandpass',5200,300,{q:1.4,rev:.9,d:.05});tone('sawtooth',1900*v,90,.36,.3,{rev:.7,d:.05});tone('sine',92,30,.42,.7,{d:.05});tone('square',3300,3300,.05,.08,{d:.05})},
  function(v){nz(.01,.4,'highpass',6000,3500);nz(.06,.3,'bandpass',2500*v,900,{q:.8,rev:.2});nz(.14,.12,'lowpass',3000,500,{rev:.35});tone('triangle',260*v,70,.07,.3);tone('square',2700*v,1100,.014,.04)},
  function(v){nz(.014,.55,'highpass',4600,2400);nz(.1,.42,'bandpass',1500*v,450,{q:.7,rev:.35});nz(.3,.24,'lowpass',2000,240,{rev:.5,d:.008});tone('triangle',170*v,42,.13,.55);nz(.2,.16,'lowpass',300,70,{br:1});clack(.05,2400,.06,5)},
  function(v){tone('triangle',340*v,110,.09,.3);tone('sine',900*v,300,.05,.12);nz(.05,.2,'bandpass',1400,500,{q:2});nz(.12,.1,'highpass',3500,5200,{a:.03});tone('sine',120,70,.1,.25,{d:.01})},
  function(v){nz(.01,.5,'highpass',4800,2800);nz(.07,.36,'bandpass',1700*v,650,{q:.8,rev:.3});nz(.16,.14,'lowpass',2200,400,{rev:.4});tone('triangle',240*v,60,.08,.36);clack(.06,2600,.07,5)},
  function(v){nz(.014,.65,'highpass',4200,2000);nz(.14,.55,'bandpass',1150*v,300,{q:.6,rev:.6});nz(.5,.3,'lowpass',2400,170,{rev:.8,d:.01});nz(.4,.26,'lowpass',320,55,{br:1});tone('sine',150*v,32,.3,.75)},
  function(v){tone('sine',230*v,88,.16,.55);nz(.09,.4,'lowpass',900,220);nz(.05,.2,'bandpass',420,300,{q:4});tone('triangle',500*v,180,.06,.14);clack(.1,900,.1,2)},
  function(v){tone('sawtooth',1400+Math.random()*1600,300+Math.random()*500,.09,.09,{rev:.3});tone('square',90,60,.1,.14);nz(.07,.16,'highpass',4500+Math.random()*3000,2500,{q:2});nz(.03,.2,'bandpass',2600*v,1500,{q:6,d:.02})}];
function sShot(w){(SHOTS[w]||SHOTS[0])(.95+Math.random()*.1)}
function sBoom(x,z,k){
  var o=sp(x,z,.9),a=Math.min(1,o.att*2.2)*k,q;
  nz(.02,.7*a,'highpass',3000,1200,o);nz(1.15,.7*a,'lowpass',1000,55,o);nz(1.5,.6*a,'lowpass',240,40,{br:1,pan:o.pan,rev:.6});
  tone('sine',118,23,.95,.85*a,{pan:o.pan});tone('triangle',62,27,1.15,.42*a,{pan:o.pan,rev:.5});nz(.1,.5*a,'highpass',900,300,o);
  for(q=0;q<7;q++)nz(.05,.15*a,'highpass',2400+Math.random()*2500,1500,{pan:o.pan+(Math.random()-.5)*.6,d:.14+q*.08+Math.random()*.07});
}
function sBot(b){
  var o=sp(b.x,b.z,.35),a=o.att*1.6,tp=b.tp,v=.94+Math.random()*.12;
  if(tp==='heavy'||tp==='sentry'||b.boss&&!b.fly){nz(.01,.3*a,'highpass',4000,2000,o);nz(.1,.3*a,'lowpass',900*v,300,o);tone('triangle',120*v,48,.08,.3*a,{pan:o.pan})}
  else if(tp==='sniper'){nz(.012,.4*a,'highpass',5000,2500,o);nz(.4,.4*a,'lowpass',3200,200,sp(b.x,b.z,.9));tone('sine',150,34,.25,.4*a,{pan:o.pan})}
  else if(b.fly){tone('square',(tp==='mother'?700:1500)*v,tp==='mother'?220:480,.09,.1*a,{pan:o.pan});nz(.05,.08*a,'highpass',3000,2000,o)}
  else if(tp==='shield'){nz(.07,.24*a,'lowpass',2200*v,700,o);tone('triangle',260,90,.06,.2*a,{pan:o.pan})}
  else{nz(.008,.22*a,'highpass',4500,2500,o);nz(.11,.26*a,'lowpass',1700*v,450,o);tone('triangle',180*v,58,.08,.22*a,{pan:o.pan})}
}
function sWhiz(pan){nz(.13,.11,'bandpass',3400,800,{q:7,pan:pan})}
function sRico(x,z){var o=sp(x,z);tone('sine',2300+Math.random()*1500,800,.18,.07*o.att*2,{pan:o.pan});nz(.04,.14*o.att*2,'highpass',3200,2000,o)}
/* 재장전: 무기 종류마다 다른 부품 소리 */
function sReload(w){
  var r=relT(w),W=WP[w],q;
  if(w===3){nz(.1,.16,'bandpass',600,300,{d:.25,q:2});tone('sine',150,90,.12,.2,{d:r*.55});nz(.08,.2,'bandpass',900,500,{d:r*.55,q:2});clack(r-.2,1800,.16,4)}
  else if(w===7){clack(.15,1400,.18);nz(.2,.1,'bandpass',900,1800,{d:.4,q:1});for(q=0;q<4;q++)clack(r*.4+q*.09,2600+q*120,.07,6);clack(r*.72,800,.22,2);clack(r-.3,1900,.17,4);clack(r-.16,1300,.2,4)}
  else if(w===8){for(q=0;q<6;q++)clack(.12+q*r*.1,1500+q*110,.09,6);tone('triangle',160,330,.12,.1,{d:r*.75});clack(r-.12,2100,.14,5)}
  else if(w===9){clack(.08,2100,.14,4);clack(r*.5,1300,.17,3);clack(r-.18,2600,.15,5);clack(r-.1,1700,.17,4)}
  else if(w===10){clack(.1,1500,.15,4);for(q=0;q<6;q++)tone('sine',3200+Math.random()*900,2400,.05,.025,{d:.3+q*.035});for(q=0;q<3;q++)clack(r*.45+q*.14,2300,.08,6);clack(r-.14,1200,.2,3)}
  else if(w===11){clack(.12,700,.2,2);for(q=0;q<4;q++){tone('sine',170,110,.07,.16,{d:r*.3+q*r*.13});clack(r*.3+q*r*.13,900,.08,3)}clack(r-.14,650,.22,2)}
  else if(w===12||w===5||w===4){tone('sine',520,160,.25,.07,{d:.1});clack(.14,1200,.15,3);clack(r*.55,850,.18,2.5);tone('sawtooth',120,880,.4,.05,{d:r-.45,a:.3})}
  else{clack(.12,1500,.17);clack(r*.55,950,.2,2.5);clack(r-.26,2300,.17,4);clack(r-.14,1400,.19,4);if(W&&W.cat===0)nz(.1,.05,'bandpass',500,900,{d:r*.3,q:1})}
}
function sSwitch(){nz(.09,.1,'bandpass',600,1500,{q:1});tone('square',270,200,.03,.045,{d:.09});clack(.2,1700,.1,3)}
function sHit(head){tone('sine',head?1950:1350,head?1500:1000,.06,.1);if(head){tone('triangle',2700,2700,.14,.07,{d:.03});tone('sine',3600,3600,.1,.035,{d:.05})}}
function sKill(b){var o=sp(b.x,b.z),a=Math.min(1,o.att*2);tone('sawtooth',170,40,.3,.1*a,{pan:o.pan});nz(.18,.12*a,'bandpass',900,200,{q:1.2,pan:o.pan});tone('sine',640,960,.1,.08);tone('sine',960,1280,.13,.07,{d:.07})}
function sHurt(sh){if(sh){tone('sine',1500,500,.14,.14);nz(.08,.12,'highpass',2500,1500)}else{tone('sine',150,55,.22,.42);nz(.1,.24,'lowpass',600,200);nz(.2,.1,'lowpass',220,60,{br:1});tone('sine',3400,3300,.5,.012,{a:.05})}}
/* 발소리: 좌우 교대, 금속 바닥은 울림 추가 */
var stepN=0;
function sStep(up){var pn=(stepN++%2?.18:-.18),mt=up||SV&&Z&&Z.th.step;nz(.06,.07,'lowpass',mt?700:360,120,{pan:pn});tone('sine',mt?130:84,50,.06,.08,{pan:pn});nz(.02,.03,'highpass',2600,1800,{pan:pn});if(mt)tone('triangle',520+Math.random()*90,380,.07,.02,{pan:pn,rev:.5})}
function sPick(t){
  var m={hp:[523,659,784],am:[330,330,440],pw:[440,554,740],rk:[196,262,330],dr:[660,880,1320],sl:[880,660,440],sd:[392,523,784],as:[262,392,523],ov:[587,740,988]}[t]||[523,659,784],q;
  for(q=0;q<3;q++)tone(t==='am'||t==='rk'?'square':'triangle',m[q],m[q],.16,t==='am'||t==='rk'?.05:.09,{d:q*.07,rev:.3});
}
/* 무한 맵 습득음 */
function sLoot(k){
  if(k==='ammo'){clack(0,2100,.12,5);clack(.07,1600,.12,4)}
  else if(k==='med'){nz(.12,.08,'bandpass',900,2400,{q:1});tone('triangle',659,659,.14,.07,{d:.08,rev:.3});tone('triangle',880,880,.2,.07,{d:.16,rev:.3})}
  else if(k==='scrap'){tone('sine',2400+Math.random()*500,1900,.07,.05);tone('sine',3300,2600,.06,.03,{d:.04});clack(.02,3000,.05,7)}
  else if(k==='key'){tone('triangle',1318,1318,.12,.08,{rev:.4});tone('triangle',1976,1976,.22,.07,{d:.09,rev:.4})}
  else if(k==='wp'){clack(0,900,.2,2);clack(.11,1900,.16,4);clack(.2,1300,.18,3)}
  else if(k==='plate'){clack(0,700,.2,1.5);tone('sine',300,180,.1,.12)}
  else sPick('am');
}
/* 격벽문: 유압음 + 구동음 + 끝에서 걸리는 소리 */
function sGate(x,z,open){var o=sp(x,z,.5),a=Math.min(1,o.att*2.6);o.q=1.2;nz(.7,.16*a,'bandpass',open?500:2200,open?2400:500,o);tone('sawtooth',open?70:110,open?120:64,.7,.12*a,{pan:o.pan,a:.1});
  nz(.12,.3*a,'lowpass',500,90,{br:1,pan:o.pan,d:.68,rev:.5});tone('square',150,90,.05,.1*a,{pan:o.pan,d:.68});nz(.3,.07*a,'highpass',5000,7000,{pan:o.pan,a:.05})}
function sBark(b){var o=sp(b.x,b.z,.3),a=Math.min(1,o.att*2.2),f=b.tp==='rusher'||b.tp==='stalker'||b.tp==='mite'?520:b.tp==='heavy'?160:320;tone('sawtooth',f,f*1.7,.09,.07*a,{pan:o.pan});tone('square',f*1.5,f*.8,.12,.05*a,{pan:o.pan,d:.1})}
function sHatch(x,z){var o=sp(x,z,.4),a=Math.min(1,o.att*2.4);nz(.3,.3*a,'lowpass',900,120,o);tone('sine',260,70,.25,.3*a,{pan:o.pan});nz(.2,.14*a,'bandpass',2400,900,{q:3,pan:o.pan,d:.05})}
function sSteam(x,z){var o=sp(x,z,.3),a=Math.min(1,o.att*2.4);o.a=.08;nz(1.1,.2*a,'highpass',2600,4800,o);nz(1,.1*a,'bandpass',900,1400,{q:1,pan:o.pan,a:.1})}
function sBreak(x,z){var o=sp(x,z,.7),a=Math.min(1,o.att*2.4),q;nz(.5,.5*a,'lowpass',1200,90,o);nz(.9,.4*a,'lowpass',260,50,{br:1,pan:o.pan});tone('sine',90,34,.4,.5*a,{pan:o.pan});for(q=0;q<6;q++)nz(.06,.12*a,'bandpass',900+Math.random()*1400,500,{q:2,pan:o.pan,d:.15+q*.09})}
/* UI: 이동 · 선택 · 열기 · 닫기 · 시작 · 거부 · 구매 */
function sUi(k){
  if(!AC)return;var u={ui:1};
  if(k==='hover'){if(tNow-uiT<.05)return;uiT=tNow;tone('sine',1750,1500,.03,.03,u)}
  else if(k==='click'){tone('triangle',660,880,.07,.08,u);nz(.02,.05,'highpass',4000,3000,u)}
  else if(k==='open'){nz(.16,.06,'bandpass',500,2400,{q:1,ui:1});tone('sine',392,587,.14,.06,u)}
  else if(k==='close'){nz(.14,.05,'bandpass',2200,500,{q:1,ui:1});tone('sine',587,392,.12,.05,u)}
  else if(k==='start'){nz(.5,.14,'bandpass',300,3200,{q:1.2,ui:1,rev:.5});tone('sine',110,55,.5,.3,{ui:1,d:.42});nz(.25,.2,'lowpass',900,120,{ui:1,d:.42,rev:.4});tone('triangle',440,880,.3,.08,{ui:1,d:.1,rev:.5})}
  else if(k==='deny'){tone('square',160,120,.14,.07,u);tone('square',120,100,.14,.06,{ui:1,d:.12})}
  else if(k==='buy'){tone('triangle',1318,1318,.1,.07,{ui:1,rev:.3});tone('triangle',1760,1760,.22,.07,{ui:1,d:.08,rev:.3});clack(.02,3200,.05,7)}
}
function sCharge(b,dur){var o=sp(b.x,b.z);tone('sawtooth',300,1700,dur,.06*Math.min(1,o.att*2.4),{pan:o.pan,a:dur*.6})}
function sBeep(b){var o=sp(b.x,b.z);tone('square',1850,1850,.05,.1*Math.min(1,o.att*2.5),{pan:o.pan})}
function sSlash(b){var o=sp(b.x,b.z);o.q=2;nz(.13,.24,'bandpass',2600,600,o);tone('sawtooth',700,200,.08,.06,{pan:o.pan})}
function sRoar(){tone('sawtooth',72,38,1.5,.5,{rev:.9,a:.25});tone('sawtooth',108,56,1.5,.3,{rev:.9,a:.25});nz(1.3,.3,'lowpass',420,90,{rev:.9,a:.2});nz(1.6,.3,'lowpass',200,40,{br:1,a:.2})}
function sWave(){tone('triangle',220,220,.2,.12,{rev:.4});tone('triangle',330,330,.34,.12,{d:.2,rev:.4})}
function sClear(){[392,523,659,784].forEach(function(f,q){tone('triangle',f,f,.22,.09,{d:q*.09,rev:.4})})}
function sHeart(){tone('sine',72,40,.12,.5);tone('sine',62,38,.12,.36,{d:.22})}
function sCombo(n){var f=440*Math.pow(1.19,Math.min(n,6));tone('square',f,f,.09,.06,{rev:.3});tone('square',f*1.5,f*1.5,.14,.06,{d:.08,rev:.3})}
function sSlow(on){if(on){tone('sine',900,110,.9,.2,{rev:.6});nz(.9,.12,'lowpass',2500,150,{rev:.6})}else tone('sine',130,800,.5,.14,{rev:.4})}
function sShieldHit(x,z){var o=sp(x,z);tone('sine',1700,2400,.09,.1*Math.min(1,o.att*2.5),{pan:o.pan});nz(.05,.16*Math.min(1,o.att*2.5),'highpass',3500,2500,o)}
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
