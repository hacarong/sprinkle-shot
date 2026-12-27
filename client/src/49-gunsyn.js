/* ================= 발포음 합성 ================= */
/* 발진기(삐 소리) 없이 압력파와 잡음만으로 총성을 만든다. 순수 함수: Web Audio에 의존하지 않아 Node에서 검증 가능.
   구성: 초음속 충격파(아주 짧은 압력파) · 총구 폭풍(프리들랜더 파형) · 연소 가스 잡음(시간에 따라 어두워짐) · 몸통 울림(긴 압력파)
        · 작동부 금속음(짧게 감쇠하는 공명) · 초기 반사(실내는 촘촘하게, 야외는 드문 메아리) · 잔향 꼬리(좌우 다른 잡음)
   o: {len 길이(초), crk 충격파, bl 폭풍, T 폭풍 지속(ms), body 몸통, bT 몸통 지속(ms), th 저역, tT 저역 지속(ms),
       gas 가스 잡음, gd 감쇠(ms), glp 저역 통과(Hz), ghp 고역 통과(Hz), mech 작동음, md 지연(ms), mf 공명(Hz),
       tail 꼬리, td 감쇠(초), tlp 꼬리 저역 통과(Hz), er 초기 반사, drv 포화, lp 전체 저역 통과(소음기), zap 방전 잡음, zd 방전 길이(초), sw 분사음(초)} */
var GSP={
  rifle:{len:.9,crk:.7,bl:1,T:.55,body:.8,bT:2.2,th:.5,tT:9,gas:.9,gd:22,glp:5200,ghp:160,mech:.16,md:38,mf:2300,tail:.42,td:.3,tlp:3200,er:.5,drv:2.4},
  ar:{len:.85,crk:.8,bl:1,T:.45,body:.7,bT:1.9,th:.42,tT:8,gas:.85,gd:18,glp:6200,ghp:190,mech:.2,md:34,mf:2700,tail:.4,td:.27,tlp:3600,er:.5,drv:2.5},
  ar2:{len:.8,crk:.75,bl:.95,T:.5,body:.85,bT:2.4,th:.5,tT:9,gas:.8,gd:17,glp:4600,ghp:170,mech:.14,md:30,mf:1900,tail:.36,td:.25,tlp:3000,er:.55,drv:2.6},
  smg:{len:.6,crk:.25,bl:.9,T:.5,body:.6,bT:1.6,th:.3,tT:6,gas:.8,gd:13,glp:4200,ghp:260,mech:.24,md:26,mf:3100,tail:.28,td:.18,tlp:2600,er:.45,drv:2},
  pdw:{len:.55,crk:.45,bl:.85,T:.38,body:.5,bT:1.3,th:.24,tT:5,gas:.8,gd:11,glp:5600,ghp:320,mech:.26,md:22,mf:3500,tail:.26,td:.16,tlp:3000,er:.45,drv:2},
  mp:{len:.5,crk:.2,bl:.85,T:.42,body:.5,bT:1.4,th:.25,tT:5,gas:.75,gd:11,glp:4400,ghp:300,mech:.3,md:20,mf:3700,tail:.24,td:.15,tlp:2600,er:.4,drv:1.9},
  lmg:{len:.85,crk:.6,bl:1,T:.7,body:1,bT:2.8,th:.7,tT:11,gas:.95,gd:24,glp:4200,ghp:130,mech:.26,md:44,mf:1700,tail:.4,td:.28,tlp:2600,er:.5,drv:2.8},
  dmr:{len:1.3,crk:.9,bl:1,T:.8,body:1,bT:3,th:.8,tT:12,gas:1,gd:30,glp:4800,ghp:120,mech:.2,md:60,mf:1900,tail:0.48,td:.5,tlp:3000,er:.6,drv:3},
  snp:{len:1.7,crk:1,bl:1,T:.95,body:1.1,bT:3.4,th:.9,tT:14,gas:1,gd:36,glp:4400,ghp:100,mech:0,md:0,mf:1800,tail:0.55,td:.7,tlp:2800,er:.65,drv:3.2},
  amr:{len:2.2,crk:1,bl:1,T:1.4,body:1.3,bT:4.6,th:1.2,tT:18,gas:1.1,gd:55,glp:3400,ghp:70,mech:0,md:0,mf:1400,tail:0.7,td:.95,tlp:2200,er:.75,drv:3.8},
  sg:{len:1.2,crk:.1,bl:1,T:1.1,body:1.2,bT:4,th:1,tT:15,gas:1.2,gd:42,glp:3000,ghp:90,mech:0,md:0,mf:1500,tail:0.45,td:.45,tlp:2200,er:.6,drv:3.4},
  sg2:{len:1,crk:.1,bl:1,T:1,body:1.1,bT:3.6,th:.9,tT:14,gas:1.1,gd:34,glp:3200,ghp:100,mech:.3,md:48,mf:1500,tail:0.4,td:.36,tlp:2300,er:.55,drv:3.2},
  pst:{len:.65,crk:.15,bl:.95,T:.5,body:.6,bT:1.7,th:.35,tT:7,gas:.75,gd:15,glp:4000,ghp:240,mech:.32,md:30,mf:3300,tail:.32,td:.22,tlp:2600,er:.5,drv:2.1},
  hp:{len:.9,crk:.25,bl:1,T:.7,body:.9,bT:2.4,th:.65,tT:10,gas:.9,gd:22,glp:3800,ghp:150,mech:.3,md:34,mf:2600,tail:.4,td:.34,tlp:2600,er:.55,drv:2.7},
  sgs:{len:1.05,crk:.2,bl:1,T:.9,body:1.25,bT:4.4,th:1.1,tT:17,gas:1.3,gd:36,glp:3400,ghp:110,mech:0,md:0,mf:1500,tail:.5,td:.4,tlp:2400,er:.6,drv:3.6},
  shk:{len:.34,crk:.25,bl:.3,T:.25,body:.3,bT:1.3,th:.15,tT:6,gas:.4,gd:10,glp:8000,ghp:1100,mech:.2,md:18,mf:2900,tail:.16,td:.12,tlp:4600,er:.25,drv:1.7,zap:.8,zd:.09},
  rev:{len:1.2,crk:.3,bl:1,T:.85,body:1.1,bT:3,th:.9,tT:13,gas:1,gd:30,glp:3600,ghp:110,mech:0,md:0,mf:2000,tail:0.45,td:.48,tlp:2600,er:.6,drv:3.2},
  sup:{len:.45,crk:0,bl:.5,T:.7,body:.5,bT:2.2,th:.2,tT:6,gas:.6,gd:38,glp:2400,ghp:500,mech:.45,md:24,mf:3300,tail:.1,td:.12,tlp:1800,er:.25,drv:1.4,lp:1500},
  gl:{len:.8,crk:0,bl:.6,T:2.2,body:1.3,bT:6,th:1.1,tT:16,gas:.7,gd:26,glp:900,ghp:60,mech:.34,md:90,mf:900,tail:.3,td:.3,tlp:1200,er:.4,drv:2.6,lp:2600},
  rkt:{len:1.5,crk:0,bl:.5,T:2,body:1,bT:7,th:1,tT:20,gas:.5,gd:60,glp:1800,ghp:80,mech:0,md:0,mf:900,tail:.5,td:.6,tlp:1600,er:.4,drv:2.4,sw:.7},
  xbow:{len:.4,crk:0,bl:.25,T:1.6,body:.7,bT:3.2,th:.3,tT:7,gas:.5,gd:16,glp:1500,ghp:300,mech:.7,md:3,mf:820,tail:.06,td:.1,tlp:1400,er:.2,drv:1.3,lp:3200},
  rail:{len:1.5,crk:1,bl:.8,T:.3,body:.5,bT:1.6,th:.7,tT:14,gas:.6,gd:14,glp:9000,ghp:600,mech:0,md:0,mf:2000,tail:.7,td:.6,tlp:5200,er:.6,drv:3,zap:.9,zd:.3},
  arc:{len:.3,crk:.2,bl:.2,T:.2,body:.15,bT:1,th:.1,tT:5,gas:.3,gd:8,glp:9000,ghp:1500,mech:0,md:0,mf:2000,tail:.12,td:.1,tlp:5000,er:.2,drv:1.6,zap:1,zd:.11},
  /* 적 화기: 거리감이 있도록 꼬리를 조금 길게 */
  e_rifle:{len:1,crk:.6,bl:1,T:.6,body:.8,bT:2.3,th:.5,tT:9,gas:.85,gd:22,glp:4200,ghp:170,mech:0,md:0,mf:2000,tail:.55,td:.36,tlp:2600,er:.6,drv:2.2},
  e_smg:{len:.6,crk:.2,bl:.9,T:.5,body:.6,bT:1.6,th:.3,tT:6,gas:.8,gd:13,glp:3800,ghp:260,mech:0,md:0,mf:2000,tail:.32,td:.2,tlp:2200,er:.5,drv:1.9},
  e_mg:{len:.9,crk:.5,bl:1,T:.75,body:1,bT:3,th:.75,tT:12,gas:.95,gd:25,glp:3600,ghp:130,mech:0,md:0,mf:2000,tail:.45,td:.3,tlp:2200,er:.55,drv:2.7},
  e_snp:{len:1.8,crk:1,bl:1,T:1,body:1.1,bT:3.6,th:.9,tT:14,gas:1,gd:38,glp:4000,ghp:100,mech:0,md:0,mf:2000,tail:0.6,td:.8,tlp:2400,er:.7,drv:3},
  e_sg:{len:1.1,crk:.1,bl:1,T:1.1,body:1.2,bT:4,th:1,tT:15,gas:1.2,gd:40,glp:2800,ghp:90,mech:0,md:0,mf:2000,tail:0.45,td:.44,tlp:2000,er:.6,drv:3.2},
  e_pst:{len:.6,crk:.1,bl:.9,T:.5,body:.6,bT:1.7,th:.3,tT:7,gas:.7,gd:14,glp:3600,ghp:260,mech:0,md:0,mf:2000,tail:.34,td:.22,tlp:2200,er:.5,drv:2},
  e_can:{len:1.4,crk:.5,bl:1,T:1.5,body:1.4,bT:5,th:1.3,tT:20,gas:1.1,gd:44,glp:2400,ghp:70,mech:0,md:0,mf:2000,tail:0.6,td:.6,tlp:1800,er:.7,drv:3.6}};
/* env 1 실내(촘촘한 반사 · 짧고 진한 잔향) · 0 야외(드문 메아리 · 긴 꼬리). rnd: 난수 함수(시험용) */
function gunSyn(o,sr,env,rnd){
  var R=rnd||Math.random,N=Math.ceil(o.len*(env?1:1.25)*sr),D=new Float32Array(N),L=new Float32Array(N),Rr=new Float32Array(N),i,k,n,x,e,a,v,
      TAU=6.2832,pk=0,dv=o.drv||2,nrm;
  function w(){return R()*2-1}
  /* 프리들랜더 압력파: 급격한 양압 뒤의 완만한 음압. atk(초) 동안 올라가게 하면 고역이 줄어 묵직한 울림이 됨 */
  function wave(at,T,g,atk){
    var n0=Math.floor(at*sr),len=Math.floor(T*5*sr),an=Math.max(1,Math.floor((atk||0)*sr));
    for(k=0;k<len&&n0+k<N;k++){x=k/sr/T;v=g*(1-x)*Math.exp(-x*1.15);if(k<an)v*=k/an;D[n0+k]+=v}}
  if(o.crk)wave(0,.00012,o.crk*.9);                 /* 초음속 탄의 충격파 */
  if(o.bl)wave(.0004,o.T/1000,o.bl);                /* 총구 폭풍 */
  if(o.body)wave(.0006,o.bT/1000,o.body*.7,.0004);  /* 몸통 */
  if(o.th)wave(.0008,o.tT/1000,o.th*.55,.0016);     /* 저역 충격 */
  /* 연소 가스: 잡음을 두 번 저역 통과. 차단 주파수가 감쇠와 함께 내려가 '쾅' 뒤가 어두워짐 */
  if(o.gas){var l1=0,l2=0,hp=0,hx=0,gd=o.gd/1000,ha=Math.exp(-TAU*o.ghp/sr);
    n=Math.min(N,Math.floor(gd*9*sr));
    for(i=0;i<n;i++){var t=i/sr,fc=o.glp*(.22+.78*Math.exp(-t/(gd*1.6)));a=1-Math.exp(-TAU*fc/sr);
      x=w();l1+=(x-l1)*a;l2+=(l1-l2)*a;hp=ha*(hp+l2-hx);hx=l2;
      e=Math.min(1,t/.0003)*(.9*Math.exp(-t/gd)+.1*Math.exp(-t/(gd*3)));D[i]+=hp*e*o.gas*1.5}}
  /* 분사음(로켓): 서서히 커졌다 사라지는 잡음 */
  if(o.sw){var s1=0,s2=0;n=Math.min(N,Math.floor(o.sw*sr));
    for(i=0;i<n;i++){x=i/n;a=1-Math.exp(-TAU*(500+2600*x)/sr);s1+=(w()-s1)*a;s2+=(s1-s2)*a;D[i]+=s2*Math.sin(Math.PI*Math.pow(x,.6))*1.5}}
  /* 방전(레일건 · 전격포): 불규칙한 간격의 불꽃이 잡음을 끊어 지직거림 */
  if(o.zap){var zh=0,zx=0,za=Math.exp(-TAU*2200/sr),zg=0,zt=0;n=Math.min(N,Math.floor(o.zd*sr));
    for(i=0;i<n;i++){if(--zt<=0){zt=Math.floor(sr*(.0006+R()*.004));zg=.35+R()*.65}zg*=.9992;
      x=w();zh=za*(zh+x-zx);zx=x;D[i]+=zh*zg*o.zap*.8*Math.pow(1-i/n,1.4)}}
  /* 작동부: 금속 공명 두 개를 짧게 울림(수 ms 안에 감쇠해 음높이가 들리지 않음) */
  if(o.mech)for(k=0;k<2;k++){var m0=Math.floor((o.md/1000+k*.019+R()*.004)*sr),f=o.mf*(k?1.63:1)*(.94+R()*.12),
      r=Math.exp(-TAU*f/9/sr),c1=2*r*Math.cos(TAU*f/sr),c2=-r*r,y1=0,y2=0,y;
    n=Math.floor(.03*sr);
    for(i=0;i<n&&m0+i<N;i++){x=i<sr*.0015?w():0;y=x+c1*y1+c2*y2;y2=y1;y1=y;D[m0+i]+=y*o.mech*(k?.07:.1)}}
  /* 소음기 등: 전체를 어둡게 */
  if(o.lp){var q1=0,q2=0;a=1-Math.exp(-TAU*o.lp/sr);for(i=0;i<N;i++){q1+=(D[i]-q1)*a;q2+=(q1-q2)*a;D[i]=q2}}
  /* 초기 반사: 지연된 사본을 점점 어둡게 */
  var taps=[],nt=env?7:4,ch;
  for(k=0;k<nt;k++)taps.push(env?[.006+k*.0075+R()*.005,.5-k*.055,5200-k*520,R()<.5?-1:1,R()]
                                :[k===0?.0032:.07+k*.085+R()*.05,k===0?.38:.26-k*.05,k===0?6000:2300-k*420,1,R()]);
  for(ch=0;ch<2;ch++){var O=ch?Rr:L;for(i=0;i<N;i++)O[i]=D[i];
    for(k=0;k<taps.length;k++){var tp=taps[k],d0=Math.floor(tp[0]*sr),g=tp[1]*o.er*tp[3]*(ch?.55+tp[4]*.9:1.45-tp[4]*.9),lp=0;a=1-Math.exp(-TAU*tp[2]/sr);
      n=Math.min(N-d0,Math.floor(.12*sr));for(i=0;i<n;i++){lp+=(D[i]-lp)*a;O[d0+i]+=lp*g}}
    /* 잔향 꼬리 */
    if(o.tail){var t1=0,t2=0,td=o.td*(env?.8:1.25),tg=o.tail*(env?1.25:.62);
      for(i=0;i<N;i++){var tt=i/sr;fc=o.tlp*(.18+.82*Math.exp(-tt/(td*.7)));a=1-Math.exp(-TAU*fc/sr);t1+=(w()-t1)*a;t2+=(t1-t2)*a;
        O[i]+=t2*tg*Math.min(1,tt/.012)*Math.exp(-tt/td)*.55}}}
  /* 포화 · 끝 처리 · 정규화 */
  nrm=Math.tanh(dv);n=Math.floor(.03*sr);
  for(i=0;i<N;i++){e=i>N-n?(N-i)/n:1;L[i]=Math.tanh(L[i]*dv)/nrm*e;Rr[i]=Math.tanh(Rr[i]*dv)/nrm*e;a=Math.abs(L[i]);if(a>pk)pk=a;a=Math.abs(Rr[i]);if(a>pk)pk=a}
  if(pk>0){pk=.92/pk;for(i=0;i<N;i++){L[i]*=pk;Rr[i]*=pk}}
  return {l:L,r:Rr};
}

/* ================= 효과음 합성 ================= */
/* 타격 · 부품 · 금속 · 천 소리. 발진기의 지속음 대신 잡음 대역과 빠르게 사그라드는 울림으로 만든다. 순수 함수.
   d 길이(초)
   n 잡음 대역 [세기, 주파수, Q, 감쇠(초), 지연, 상승]
   m 울림(금속·뼈·나무의 고유 진동) [세기, 주파수, 감쇠, 지연] — 비정수배라 화음이 아니라 재질로 들림
   t 낮은 몸통 [세기, 차단 주파수, 감쇠] — 저역 통과 잡음 */
var FXP={
  uiTick:{d:.03,n:[[1,3200,1.2,.004]]},
  uiClick:{d:.07,n:[[1,1900,1.5,.008],[.6,5200,1,.004]],t:[.5,260,.012]},
  uiOpen:{d:.2,n:[[1,900,.8,.05,0,.02],[.5,2600,1,.03,.03,.01]]},
  uiClose:{d:.18,n:[[1,1400,.8,.04,0,.01],[.6,500,.9,.05,.03]]},
  uiDeny:{d:.24,n:[[1,220,2,.03],[.9,180,2,.04,.1]],t:[.8,140,.05]},
  uiBuy:{d:.3,m:[[.6,2140,.07],[.4,3370,.05],[.3,5210,.03],[.5,2890,.06,.07],[.3,4420,.04,.07]],n:[[.5,6000,1,.004],[.4,6000,1,.004,.07]]},
  hit:{d:.09,n:[[1,1700,1.6,.012],[.5,3800,1,.006]],t:[.7,210,.02]},
  head:{d:.16,n:[[1,2600,2,.01],[.7,5200,1.2,.006]],m:[[.5,1180,.03],[.35,1930,.022],[.2,3110,.015]],t:[.5,240,.018]},
  kill:{d:.4,n:[[.6,900,.8,.08,.03],[.4,2400,1,.02]],t:[1,150,.09]},
  hurt:{d:.3,n:[[.8,700,.9,.05],[.3,2400,1,.02]],t:[1,170,.07]},
  shield:{d:.25,m:[[.5,1460,.05],[.4,2380,.04],[.3,3890,.03],[.2,6100,.02]],n:[[.8,4200,1,.008]]},
  plate:{d:.3,m:[[.6,640,.06],[.4,1510,.05],[.3,2750,.035]],n:[[.8,1200,1,.02]],t:[.6,200,.04]},
  brass:{d:.12,m:[[.6,3900,.03],[.5,6200,.022],[.3,9100,.012]],n:[[.4,7000,1.5,.003]]},
  rico:{d:.35,m:[[.5,2600,.09],[.35,4100,.06],[.25,6900,.035]],n:[[1,3600,1.5,.01],[.4,7000,1,.03]]},
  key:{d:.3,m:[[.5,3100,.08],[.4,4700,.06],[.3,7300,.04],[.4,3650,.07,.06]],n:[[.4,8000,1,.004]]},
  chip:{d:.25,n:[[.7,2400,3,.02],[.5,5000,2,.012,.05]],m:[[.25,1870,.05,.05],[.2,2810,.04,.05]]},
  latch:{d:.08,n:[[1,1500,2.5,.009],[.6,3600,1.5,.005]],m:[[.3,820,.012],[.2,2230,.008]],t:[.4,300,.01]},
  med:{d:.25,n:[[.8,2800,.9,.05,0,.02],[.6,1200,.8,.04,.08,.01]]},
  cloth:{d:.18,n:[[1,1600,.7,.04,0,.012]],t:[.4,220,.03]},
  drum:{d:.6,n:[[.5,700,1,.03],[.3,2400,.8,.012]],t:[1,95,.16]},
  drum2:{d:.5,n:[[.6,1100,1,.03],[.3,3000,.8,.012]],t:[1,140,.12]},
  drip:{d:.12,n:[[1,2100,9,.012],[.5,3300,7,.007]]},
  ping:{d:.16,n:[[1,3000,1.5,.006],[.9,3000,1.5,.006,.07]],m:[[.2,2450,.02],[.2,2450,.02,.07]]},
  heart:{d:.3,t:[1,70,.06],n:[[.3,160,1.5,.03]]}
};
function fxSyn(s,sr,rnd){
  rnd=rnd||Math.random;var n=Math.max(8,s.d*sr|0),o=new Float32Array(n),i,t,e,pk=0,k;
  (s.n||[]).forEach(function(b){ /* 대역 잡음: 2극 공명기에 백색 잡음을 통과 */
    var f=b[1]*(1+(rnd()-.5)*.08),w=6.2832*Math.min(.45,f/sr),al=Math.sin(w)/(2*b[2]),a0=1+al,b0=al/a0,a1=-2*Math.cos(w)/a0,a2=(1-al)/a0,x1=0,x2=0,y1=0,y2=0,x,y,
        g=b[0]*Math.sqrt(b[2])*1.6,dl=(b[4]||0)*sr|0,at=Math.max(1,(b[5]||.0008)*sr);
    for(i=dl;i<n;i++){t=(i-dl)/sr;x=rnd()*2-1;y=b0*x-b0*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;o[i]+=y*g*Math.exp(-t/b[3])*Math.min(1,(i-dl)/at)}});
  (s.m||[]).forEach(function(m){var f=m[1]*(1+(rnd()-.5)*.05),ph=rnd()*6.2832,dl=(m[3]||0)*sr|0;
    for(i=dl;i<n;i++){t=(i-dl)/sr;o[i]+=m[0]*.5*Math.sin(6.2832*f*t+ph)*Math.exp(-t/m[2])*Math.min(1,t*4000)}});
  if(s.t){var l1=0,l2=0,c=1-Math.exp(-6.2832*s.t[1]/sr);for(i=0;i<n;i++){t=i/sr;l1+=((rnd()*2-1)-l1)*c;l2+=(l1-l2)*c;o[i]+=l2*s.t[0]*9*Math.exp(-t/s.t[2])*Math.min(1,t*600)}}
  for(i=0;i<n;i++){o[i]=Math.tanh(o[i]*1.4);e=o[i]<0?-o[i]:o[i];if(e>pk)pk=e}
  k=pk>0?.9/pk:1;e=Math.max(1,Math.min(n,sr*.004|0));for(i=0;i<n;i++)o[i]*=k*(i>n-e?(n-i)/e:1);
  return o;
}
