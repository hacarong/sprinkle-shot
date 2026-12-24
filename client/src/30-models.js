/* ================= 모델 ================= */
var GEO={},trG=new T.BoxGeometry(.03,.03,1);
/* 같은 치수의 지오메트리는 한 번만 만들어 공유(개체를 만들 때마다 새로 만들면 GPU 메모리가 계속 늘어남) */
function gC(a,b,c,d,e,f){var k='c'+[a,b,c,d,e,f].join('_');return GEO[k]||(GEO[k]=new T.CylinderGeometry(a,b,c,d,e,f))}
function gS(a,b,c){var k='s'+[a,b,c].join('_');return GEO[k]||(GEO[k]=new T.SphereGeometry(a,b,c))}
function gK(a,b,c){var k='k'+[a,b,c].join('_');return GEO[k]||(GEO[k]=new T.ConeGeometry(a,b,c))}
function gT(a,b,c,d){var k='t'+[a,b,c,d].join('_');return GEO[k]||(GEO[k]=new T.TorusGeometry(a,b,c,d))}
function gO(a){var k='o'+a;return GEO[k]||(GEO[k]=new T.OctahedronGeometry(a))}
function gR(a,b,c){var k='r'+[a,b,c].join('_');return GEO[k]||(GEO[k]=new T.RingGeometry(a,b,c))}
function box(w,h,d,m,px,py,pz,par){
  var key=w+'_'+h+'_'+d,o=new T.Mesh(GEO[key]||(GEO[key]=Math.min(w,h,d)<.018?new T.BoxGeometry(w,h,d):cbox(w,h,d)),m);
  o.position.set(px,py,pz);par.add(o);return o;
}
var mVisor=new T.MeshBasicMaterial({color:0xf3dfc4}),mFlash=new T.MeshBasicMaterial({color:0xffe2b0}),
    mShadow=new T.MeshBasicMaterial({color:0,transparent:true,opacity:.32,depthWrite:false}),gShadow=new T.CircleGeometry(.55,14);
var mRed=new T.MeshBasicMaterial({color:0xff8a78}),mLaser=new T.MeshBasicMaterial({color:0xff6a5a,transparent:true,opacity:.75,depthWrite:false}),
    mCore=new T.MeshBasicMaterial({color:0xc9a9ee}),
    BT={grunt:{n:'보병',col:0xb8707c,sc:1,w:1,hp:100,spd:1,rng:26,r:.36},
        rusher:{n:'돌격병',col:0xd9a05a,sc:.86,w:.9,hp:60,spd:1.8,rng:0,r:.32},
        heavy:{n:'중장갑병',col:0x6f7f9a,sc:1.3,w:1.15,hp:340,spd:.55,rng:30,r:.4},
        sniper:{n:'저격병',col:0x7fa08a,sc:1.06,w:.84,hp:70,spd:.8,rng:60,r:.34},
        bomber:{n:'자폭병',col:0xcdbf58,sc:.9,w:1.05,hp:45,spd:1.55,rng:0,r:.34},
        shield:{n:'방패병',col:0x5f8f9a,sc:1.05,w:1,hp:150,spd:.7,rng:24,r:.38},
        gren:{n:'유탄병',col:0x8a8a52,sc:1,w:1,hp:110,spd:.85,rng:30,r:.36},
        flyer:{n:'말벌 드론',col:0xb05a5a,sc:.4,w:1,hp:36,spd:1.35,rng:44,r:.3,fly:1},
        medic:{n:'치유병',col:0xe6ebe6,sc:.98,w:.95,hp:80,spd:.9,rng:20,r:.34,geo:'grunt'},
        stalker:{n:'은신병',col:0x6a5a8a,sc:1,w:.9,hp:70,spd:1.55,rng:0,r:.32,geo:'rusher'},
        split:{n:'분열체',col:0x6fae5a,sc:1.3,w:1.3,hp:170,spd:.8,rng:0,r:.4,geo:'rusher'},
        mite:{n:'유충',col:0x9fd07a,sc:.55,w:1,hp:22,spd:1.9,rng:0,r:.25,geo:'rusher'},
        pylon:{n:'동력 첨탑',col:0xc9a9ee,sc:1.5,w:1,hp:170,spd:0,rng:0,r:.4},
        boss:{n:'거신',col:0x9a3e48,sc:2,w:1.1,hp:2600,spd:.42,rng:46,r:.42,boss:1},
        mother:{n:'모선',col:0x8a4a6a,sc:1.6,w:1,hp:2300,spd:.5,rng:64,r:.3,fly:1,boss:1},
        crusher:{n:'분쇄자',col:0x4a5a72,sc:2.3,w:1.1,hp:3000,spd:.9,rng:0,r:.42,geo:'rusher',boss:1},
        over:{n:'종말 군주',col:0x3a2a52,sc:2.8,w:1.1,hp:6500,spd:.4,rng:64,r:.42,geo:'boss',boss:1},
        /* 무한 맵 전용 고정형 */
        ally:{n:'동료',col:0x52cdb6,sc:1,w:1,hp:100,spd:1,rng:0,r:.36,geo:'grunt'},
        pod:{n:'부화낭',col:0x9a7fae,sc:.7,w:1,hp:70,spd:0,rng:0,r:.5,stat:1},
        sentry:{n:'경비 포탑',col:0x8f5a5a,sc:.72,w:1,hp:150,spd:0,rng:38,r:.4,stat:1}},
    mDk=null,mPodC=new T.MeshBasicMaterial({color:0xe6b8ff}),mScan=new T.MeshBasicMaterial({color:0x7fd8ff}),mGog=new T.MeshBasicMaterial({color:0x8fb4aa}),
    BGEO={},_m4=new T.Matrix4(),_eu=new T.Euler(),_qt=new T.Quaternion(),_v3=new T.Vector3(),_s3=new T.Vector3(1,1,1),_cl=new T.Color();
/* 부위별 상자·원통을 하나의 지오메트리로 병합(정점 색) → 적 1기당 드로콜 최소화 */
function Acc(){this.p=[];this.n=[];this.c=[];this.u=[]}
function pushG(acc,geo,px,py,pz,col,rx,ry,rz,sc){
  _eu.set(rx||0,ry||0,rz||0);_qt.setFromEuler(_eu);if(sc)_s3.set(sc[0],sc[1],sc[2]);else _s3.set(1,1,1);_m4.compose(_v3.set(px,py,pz),_qt,_s3);geo.applyMatrix4(_m4);
  var g=geo.index?geo.toNonIndexed():geo,A=g.attributes.position.array,N=g.attributes.normal.array,U=g.attributes.uv?g.attributes.uv.array:null,q,j=0,k,
      tv=.93+((acc.p.length/9+col)%13)/13*.12; /* 부위마다 색을 조금씩 달리함 */
  _cl.setHex(col);
  /* 아래를 향한 면은 어둡게: 하늘빛이 닿지 않는 곳의 그늘 */
  for(q=0;q<A.length;q+=3,j+=2){k=tv*(.82+.18*N[q+1]);acc.p.push(A[q],A[q+1],A[q+2]);acc.n.push(N[q],N[q+1],N[q+2]);acc.c.push(_cl.r*k,_cl.g*k,_cl.b*k);acc.u.push(U?U[j]:.5,U?U[j+1]:.5)}
  geo.dispose();if(g!==geo)g.dispose();
}
function finG(acc){if(!acc.p.length)return null;var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(acc.p,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(acc.n,3));g.setAttribute('color',new T.Float32BufferAttribute(acc.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(acc.u,2));return g}
/* 적 전용 재질: 피격 발광을 개체별로 바꾸므로 개체마다 생성 */
function botMat(col,o){
  o=o||{};var p={map:tPlate,shininess:o.sh||34,specular:0x26262a,bumpMap:HQ?tPlate:null,bumpScale:.014,envMap:HQ?ENV:null,reflectivity:.1,combine:T.AddOperation};
  if(col===null)p.vertexColors=true;else p.color=col;return new T.MeshPhongMaterial(p);
}
/* 모서리를 깎은 상자: 면 6 · 모서리 12 · 꼭짓점 8. 깎인 면은 질감의 밝은 테두리를 받아 마모된 모서리처럼 보임 */
function cbox(w,h,d){
  var c=Math.max(.003,Math.min(.03,Math.min(w,h,d)*.16)),X=w/2,Y=h/2,Z=d/2,x=X-c,y=Y-c,z=Z-c,Pa=[],Ua=[],Na=[],s,t,u;
  function tri(a,b,e){
    var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=e[0]-a[0],vy=e[1]-a[1],vz=e[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1,sw;
    nx/=l;ny/=l;nz/=l;
    if(nx*(a[0]+b[0]+e[0])+ny*(a[1]+b[1]+e[1])+nz*(a[2]+b[2]+e[2])<0){sw=b;b=e;e=sw;nx=-nx;ny=-ny;nz=-nz}
    var ax=Math.abs(nx),ay=Math.abs(ny),az=Math.abs(nz),m=ax>=ay&&ax>=az?0:ay>=az?1:2,l3=[a,b,e],q,p;
    for(q=0;q<3;q++){p=l3[q];Pa.push(p[0],p[1],p[2]);Na.push(nx,ny,nz);
      if(m===0)Ua.push(p[2]/d+.5,p[1]/h+.5);else if(m===1)Ua.push(p[0]/w+.5,p[2]/d+.5);else Ua.push(p[0]/w+.5,p[1]/h+.5)}
  }
  function quad(a,b,e,f){tri(a,b,e);tri(a,e,f)}
  for(s=-1;s<2;s+=2){
    quad([s*X,-y,-z],[s*X,y,-z],[s*X,y,z],[s*X,-y,z]);quad([-x,s*Y,-z],[x,s*Y,-z],[x,s*Y,z],[-x,s*Y,z]);quad([-x,-y,s*Z],[x,-y,s*Z],[x,y,s*Z],[-x,y,s*Z]);
    for(t=-1;t<2;t+=2){
      quad([-x,s*Y,t*z],[x,s*Y,t*z],[x,s*y,t*Z],[-x,s*y,t*Z]);quad([s*X,-y,t*z],[s*X,y,t*z],[s*x,y,t*Z],[s*x,-y,t*Z]);quad([s*X,t*y,-z],[s*X,t*y,z],[s*x,t*Y,z],[s*x,t*Y,-z]);
      for(u=-1;u<2;u+=2)tri([s*X,t*y,u*z],[s*x,t*Y,u*z],[s*x,t*y,u*Z]);
    }
  }
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Pa,3));g.setAttribute('normal',new T.Float32BufferAttribute(Na,3));g.setAttribute('uv',new T.Float32BufferAttribute(Ua,2));return g;
}
function botGeo(tp){
  if(BGEO[tp])return BGEO[tp];
  if(BT[tp].gk)return BGEO[tp]=botGeo(BT[tp].gk);if(BT[tp].fam==='sec')return BGEO[tp]=secGeo(tp);
  var kd=BT[tp].geo||tp;
  var Pc=BT[tp].col,D=kd==='heavy'?0x3a3d47:kd==='boss'?0x2e282c:0x4a4552,J=0x29272d,S=0xd3bba3,K=0x19181b,R=0xd9776c,
      big=kd==='heavy'||kd==='boss',th=new Acc(),sn=new Acc(),to=new Acc(),he=new Acc(),ar=new Acc(),gu=new Acc(),q,s;
  function B(a,w,h,d,px,py,pz,col,rx,ry,rz){pushG(a,Math.min(w,h,d)<.03?new T.BoxGeometry(w,h,d):cbox(w,h,d),px,py,pz,col,rx,ry,rz)}
  function C(a,r1,r2,l,px,py,pz,col,ax,seg,sc){pushG(a,new T.CylinderGeometry(r1,r2,l,seg||10),px,py,pz,col,ax==='z'?Math.PI/2:0,0,ax==='x'?Math.PI/2:0,sc)}
  function O(a,r,px,py,pz,col,sc){pushG(a,new T.SphereGeometry(r,10,7),px,py,pz,col,0,0,0,sc)}
  /* 허벅지: 근육형 원통 · 관절 · 장갑판 · 조임띠 */
  C(th,.108,.088,.42,0,-.22,0,D,'y',10);O(th,.09,0,-.02,0,J);B(th,.2,.25,.07,0,-.2,.085,Pc);B(th,.215,.045,.23,0,-.07,0,J);B(th,.2,.04,.21,0,-.37,0,J);
  B(th,.06,.16,.14,.105,-.2,0,D);B(th,.06,.16,.14,-.105,-.2,0,D);
  /* 정강이: 무릎 보호대 · 종아리 · 정강이 판 · 군화 */
  O(sn,.086,0,0,0,J);B(sn,.19,.13,.08,0,-.01,.085,Pc);C(sn,.084,.064,.36,0,-.2,0,D,'y',10);B(sn,.165,.22,.055,0,-.22,.075,Pc);B(sn,.06,.2,.05,0,-.2,-.07,J);
  B(sn,.13,.08,.15,0,-.36,0,J);B(sn,.17,.1,.32,0,-.405,.055,J);B(sn,.18,.065,.11,0,-.415,.2,D);B(sn,.175,.03,.34,0,-.445,.055,K);
  if(big){B(th,.26,.3,.1,0,-.2,.13,Pc);B(th,.27,.34,.25,0,-.2,0,D);B(sn,.25,.3,.27,0,-.22,0,D);B(sn,.27,.1,.3,0,-.1,0,Pc);B(sn,.26,.12,.4,0,-.4,.06,D)}
  /* 몸통: 골반 · 허리띠 · 복부 · 흉갑 · 어깨 보호대 */
  B(to,.46,.19,.28,0,-.02,0,D);B(to,.52,.075,.32,0,.1,0,J);B(to,.1,.07,.03,0,.1,.165,S);B(to,.12,.13,.08,.2,.02,.18,J);B(to,.12,.13,.08,-.2,.02,.18,J);B(to,.16,.12,.07,0,0,-.17,J);
  C(to,.215,.225,.2,0,.2,0,J,'y',12,[1,1,.74]);
  B(to,.6,.4,.36,0,.47,0,Pc);B(to,.26,.2,.06,.15,.53,.185,D);B(to,.26,.2,.06,-.15,.53,.185,D);B(to,.3,.035,.03,0,.6,.225,S);B(to,.2,.1,.05,0,.36,.185,J);
  B(to,.4,.08,.34,0,.7,0,D);C(to,.07,.085,.1,0,.77,0,J,'y');
  for(s=-1;s<2;s+=2){O(to,.165,s*.42,.6,0,Pc,[1.05,.78,1.12]);B(to,.27,.04,.33,s*.42,.52,0,D);B(to,.05,.36,.39,s*.19,.5,0,J);C(to,.028,.028,.2,s*.27,.67,-.02,J,'z',6)}
  if(kd==='rusher'){for(q=0;q<4;q++)B(to,.05,.2-q*.03,.16,0,.6-q*.16,-.25,S,.5);B(to,.3,.3,.1,0,.45,-.2,D)}
  else if(kd==='bomber'){C(to,.25,.25,.52,0,.45,-.38,R,'y',12);C(to,.26,.26,.05,0,.6,-.38,J,'y',12);C(to,.26,.26,.05,0,.3,-.38,J,'y',12);C(to,.06,.06,.1,0,.76,-.38,J,'y',8);
    for(q=0;q<5;q++)C(to,.04,.04,.15,-.2+q*.1,.3,.2,R,'y',6);B(to,.56,.03,.04,0,.3,.2,J)}
  else{B(to,.42,.46,.18,0,.42,-.27,D);C(to,.07,.07,.44,0,.7,-.27,J,'x');C(to,.058,.058,.34,.12,.4,-.385,Pc,'y',8);C(to,.058,.058,.34,-.12,.4,-.385,Pc,'y',8);
    B(to,.3,.03,.19,0,.2,-.27,S);B(to,.014,.36,.014,.17,.84,-.3,J);B(to,.16,.1,.05,0,.56,-.37,J);B(to,.05,.05,.02,.06,.56,-.4,R)}
  if(big){for(s=-1;s<2;s+=2){B(to,.38,.3,.44,s*.5,.66,0,Pc);B(to,.4,.06,.46,s*.5,.5,0,D);B(to,.3,.04,.36,s*.5,.83,0,S)}
    B(to,.72,.14,.44,0,.72,0,D);B(to,.5,.18,.1,0,.22,.2,Pc);C(to,.2,.2,.3,0,.32,-.46,J,'x',12);C(to,.21,.21,.04,0,.32,-.46,S,'x',12)}
  if(kd==='boss'){for(s=-1;s<2;s+=2){B(to,.42,.36,.52,s*.68,.98,-.02,D);B(to,.44,.05,.54,s*.68,1.17,-.02,Pc);
      for(q=0;q<4;q++){C(to,.07,.07,.54,s*.68+(q&1?.09:-.09),.98+(q&2?.08:-.08),0,J,'z',8);C(to,.05,.05,.02,s*.68+(q&1?.09:-.09),.98+(q&2?.08:-.08),.275,R,'z',8)}
      C(to,.06,.09,.5,s*.16,.9,-.44,J,'y',8)}
    B(to,.66,.1,.4,0,.3,0,Pc)}
  if(kd==='sniper'){B(to,.66,.95,.05,0,.14,-.38,D,.14);B(to,.5,.1,.1,0,.68,-.2,D)}
  if(kd==='shield'){B(to,.8,1.34,.05,-.1,.3,.56,D);B(to,.82,.07,.07,-.1,.96,.56,Pc);B(to,.82,.07,.07,-.1,-.36,.56,Pc);B(to,.07,1.3,.07,.3,.3,.56,Pc);B(to,.07,1.3,.07,-.5,.3,.56,Pc);
    B(to,.34,.1,.02,-.1,.74,.59,K);B(to,.3,.3,.02,-.1,.2,.59,Pc);B(to,.1,.1,.2,-.3,.4,.46,J)}
  if(kd==='gren'){B(to,.09,.74,.4,0,.44,0,S,0,0,.62);for(q=0;q<4;q++)C(to,.045,.045,.12,-.17+q*.11,.33+q*.08,.21,J,'y',8)}
  /* 팔: 어깨 관절 · 상완 · 팔꿈치 · 전완 보호대 · 장갑 */
  O(ar,.088,0,-.02,0,J);C(ar,.078,.066,.3,0,-.19,0,D,'y',8);B(ar,.15,.15,.16,0,-.13,0,Pc);O(ar,.07,0,-.38,0,J);C(ar,.068,.056,.3,0,-.56,0,D,'y',8);B(ar,.14,.2,.15,0,-.55,0,Pc);
  B(ar,.12,.12,.13,0,-.78,0,J);B(ar,.13,.03,.14,0,-.71,0,K);
  if(kd==='rusher'){B(ar,.035,.62,.11,0,-1.08,0,S);B(ar,.02,.56,.13,0,-1.06,0,0xf3e6d2);B(ar,.05,.2,.14,0,-.86,0,J)}
  if(big){B(ar,.2,.2,.21,0,-.56,0,D);B(ar,.18,.3,.19,0,-.2,0,Pc)}
  /* 머리 */
  if(big){B(he,.42,.36,.42,0,.02,0,D);B(he,.44,.1,.3,0,.2,-.02,Pc);B(he,.2,.14,.06,0,-.1,.22,J);B(he,.06,.2,.2,.23,0,0,J);B(he,.06,.2,.2,-.23,0,0,J);B(he,.34,.04,.1,0,.12,.2,Pc);
    if(kd==='boss'){B(he,.07,.38,.07,.2,.36,-.04,S,0,0,-.35);B(he,.07,.38,.07,-.2,.36,-.04,S,0,0,.35);B(he,.3,.08,.3,0,.27,0,Pc);B(he,.1,.2,.1,0,.3,-.16,S)}}
  else if(kd==='sniper'){B(he,.36,.36,.38,0,.02,-.02,D);B(he,.3,.26,.3,0,0,.03,J);B(he,.4,.06,.44,0,.2,-.04,D);B(he,.36,.3,.06,0,-.1,-.2,D);C(he,.05,.05,.1,-.08,.02,.2,J,'z',8)}
  else if(kd==='rusher'){B(he,.3,.26,.34,0,0,0,D);B(he,.05,.24,.42,0,.2,-.04,Pc);B(he,.2,.08,.1,0,-.12,.14,J);B(he,.34,.05,.1,0,.1,.14,Pc);
    B(he,.04,.12,.12,.1,-.17,.16,S);B(he,.04,.12,.12,-.1,-.17,.16,S)}
  else{ /* 둥근 헬멧 · 안면부 · 챙 · 귀 덮개 · 호흡기 */
    O(he,.168,0,.02,-.01,D,[1,1.02,1.06]);B(he,.25,.17,.07,0,-.03,.14,J);B(he,.31,.035,.12,0,.085,.14,Pc);C(he,.052,.052,.06,.16,-.01,0,J,'x',8);C(he,.052,.052,.06,-.16,-.01,0,J,'x',8);
    B(he,.17,.07,.1,0,-.135,.1,J);B(he,.05,.05,.3,0,.17,-.02,Pc);B(he,.016,.24,.016,.12,.27,-.1,J);B(he,.1,.05,.05,-.1,.16,.1,S);C(he,.03,.03,.1,.07,-.14,.14,K,'z',6);C(he,.03,.03,.1,-.07,-.14,.14,K,'z',6)}
  if(kd==='bomber'){C(he,.06,.06,.05,.08,.03,.17,K,'z',8);C(he,.06,.06,.05,-.08,.03,.17,K,'z',8);B(he,.34,.05,.34,0,.06,0,J)}
  if(kd==='shield'){B(he,.38,.12,.36,0,.13,0,Pc);B(he,.3,.14,.04,0,-.1,.17,D)}
  if(kd==='gren'){B(he,.46,.03,.46,0,.12,0,D);B(he,.3,.1,.3,0,.2,0,Pc)}
  /* 총 */
  if(big){B(gu,.17,.2,.46,0,0,0,J);B(gu,.1,.1,.12,0,-.14,-.05,D);for(q=0;q<3;q++)C(gu,.028,.028,.6,Math.cos(q*2.09)*.05,Math.sin(q*2.09)*.05,.5,D,'z',8);
    C(gu,.09,.09,.04,0,0,.78,Pc,'z',12);C(gu,.09,.09,.03,0,0,.42,D,'z',12);B(gu,.06,.06,.2,0,.13,-.05,D);B(gu,.19,.03,.3,0,.05,0,Pc)}
  else if(kd==='sniper'){B(gu,.07,.11,.5,0,0,0,J);C(gu,.018,.018,.9,0,.02,.64,D,'z',8);C(gu,.03,.03,.1,0,.02,1.06,J,'z',8);C(gu,.035,.035,.26,0,.1,.02,J,'z',10);
    B(gu,.05,.14,.07,0,-.12,-.04,D);B(gu,.07,.1,.2,0,-.01,-.34,D);B(gu,.012,.14,.012,.04,-.08,.5,J,0,0,.3);B(gu,.012,.14,.012,-.04,-.08,.5,J,0,0,-.3)}
  else if(kd==='shield'){B(gu,.06,.1,.26,0,0,.1,J);B(gu,.05,.12,.06,0,-.1,.02,D);B(gu,.03,.03,.1,0,.03,.26,D)}
  else if(kd==='gren'){C(gu,.06,.06,.5,0,.02,.16,D,'z',10);C(gu,.072,.072,.06,0,.02,.42,J,'z',10);B(gu,.07,.12,.3,0,-.02,-.2,J);B(gu,.05,.14,.06,0,-.12,0,D);C(gu,.095,.095,.12,0,-.05,.06,Pc,'z',8)}
  else if(kd!=='rusher'&&kd!=='bomber'){B(gu,.09,.14,.5,0,0,0,J);C(gu,.022,.022,.34,0,.02,.4,D,'z',8);B(gu,.06,.16,.08,0,-.13,-.02,D);B(gu,.07,.1,.18,0,-.01,-.32,D);
    B(gu,.03,.04,.1,0,.09,-.08,S);B(gu,.05,.1,.05,0,-.1,.2,J);B(gu,.094,.03,.2,0,.03,.1,D)}
  return BGEO[tp]={th:finG(th),sn:finG(sn),to:finG(to),he:finG(he),ar:finG(ar),gu:finG(gu)};
}
var mHeal=new T.MeshBasicMaterial({color:0x8fe0a0,transparent:true,opacity:.7,depthWrite:false}),mHealS=new T.MeshBasicMaterial({color:0x8fe0a0}),
    mBeam=new T.MeshBasicMaterial({color:0xc9a9ee,transparent:true,opacity:.6,depthWrite:false});
function mkFlyer(tp){ /* 비행형 적 · 모선 */
  var big=tp==='mother',mat=botMat(BT[tp].col),md=mDk||(mDk=PM(0x2b2930)),
      mrot=new T.MeshBasicMaterial({color:0xe6c0c0,transparent:true,opacity:.4,depthWrite:false}),g=new T.Group(),u=new T.Group(),rot=[],q,o;
  g.rotation.order='YXZ';g.add(u);u.position.y=big?1.4:.4;if(big)u.scale.setScalar(3.8);
  o=new T.Mesh(gS(.26,14,10),mat);o.scale.set(1,.7,1.3);o.castShadow=true;u.add(o);
  box(.14,.1,.34,md,0,-.12,.18,u);o=new T.Mesh(gC(.025,.025,.3,8),md);o.rotation.x=Math.PI/2;o.position.set(0,-.13,.44);u.add(o);
  box(.2,.07,.03,mRed,0,.03,.33,u);o=new T.Mesh(gK(.07,.36,8),md);o.rotation.x=-Math.PI/2;o.position.set(0,0,-.5);u.add(o);
  for(q=0;q<4;q++){var sx=q&1?.4:-.4,sz=q&2?.36:-.36;o=box(.5,.03,.05,md,sx/2,.06,sz/2,u);o.rotation.y=Math.atan2(-sz,sx);
    o=new T.Mesh(gC(.2,.2,.012,14),mrot);o.position.set(sx,.12,sz);u.add(o);o=box(.38,.012,.03,md,sx,.125,sz,u);rot.push(o)}
  if(tp==='scout'){o=new T.Mesh(gS(.11,10,8),mScan);o.position.set(0,-.2,.1);u.add(o);box(.012,.3,.012,md,0,.3,-.2,u);box(.4,.03,.03,mScan,0,.06,.3,u)}
  if(big){o=new T.Mesh(gT(.5,.03,8,28),mCore);o.rotation.x=Math.PI/2;o.position.y=-.02;u.add(o);
    o=new T.Mesh(gC(.16,.22,.1,14),md);o.position.y=.2;u.add(o);box(.1,.03,.03,mCore,0,.26,.1,u);
    for(q=-1;q<2;q+=2){box(.08,.08,.3,md,q*.2,-.14,.1,u);o=new T.Mesh(gC(.03,.03,.2,8),md);o.rotation.x=Math.PI/2;o.position.set(q*.2,-.14,.34);u.add(o)}}
  /* 측면 추진기 · 감지기 · 장갑 띠 */
  for(q=-1;q<2;q+=2){o=new T.Mesh(gC(.05,.065,.3,8),md);o.rotation.x=Math.PI/2;o.position.set(q*.23,-.02,-.22);u.add(o);box(.03,.1,.26,mat,q*.27,.02,.02,u)}
  o=new T.Mesh(gS(.075,10,8),md);o.position.set(0,-.14,.02);u.add(o);box(.3,.025,.2,md,0,.19,-.04,u);
  var fl=box(.16,.16,.16,mFlash,0,-.13,.62,u);fl.rotation.set(.8,.8,0);fl.visible=false;
  scene.add(g);return {g:g,u:u,fl:fl,sh:{visible:false},mat:mat,rot:rot,lz:null};
}
function mkPylon(){
  var mat=botMat(0xc9a9ee,{sh:90}),md=mDk||(mDk=PM(0x2b2930)),g=new T.Group(),cr,o,q;
  for(q=0;q<4;q++){o=box(.16,.5,.3,md,Math.cos(q*1.571)*.52,.28,Math.sin(q*1.571)*.52,g);o.rotation.y=-q*1.571}
  o=new T.Mesh(gC(.5,.7,.5,8),md);o.position.y=.25;o.castShadow=true;g.add(o);
  o=new T.Mesh(gC(.12,.12,1.2,8),md);o.position.y=1;g.add(o);
  cr=new T.Mesh(gO(.55),mat);cr.scale.y=1.7;cr.position.y=1.9;cr.castShadow=true;g.add(cr);
  o=new T.Mesh(gT(.75,.04,6,20),mCore);o.rotation.x=Math.PI/2;cr.add(o);glow(0xc9a9ee,3,cr,0);
  var lz=new T.Mesh(trG,mBeam);lz.visible=false;lz.frustumCulled=false;scene.add(lz);
  scene.add(g);return {g:g,cr:cr,fl:{visible:false},sh:{visible:false},mat:mat,lz:lz};
}
/* 먼 거리용: 같은 형태를 하나의 지오메트리로 합친 정지 모델(드로콜 1회) */
var BFAR={};
function farGeo(tp,root,mat){
  if(BFAR[tp])return BFAR[tp];
  var acc=new Acc();root.updateMatrixWorld(true);
  root.traverse(function(o){
    if(!o.isMesh||o.material!==mat)return;
    var g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);
    var A=g.attributes.position.array,N=g.attributes.normal.array,C=g.attributes.color.array,U=g.attributes.uv.array,q;
    for(q=0;q<A.length;q++){acc.p.push(A[q]);acc.n.push(N[q]);acc.c.push(C[q])}for(q=0;q<U.length;q++)acc.u.push(U[q]);
    g.dispose()});
  return BFAR[tp]=finG(acc);
}
function mkBot(tp){
  var c=BT[tp];if(tp==='bastion')return mkBastion();if(tp==='hive')return mkHive();if(tp==='k9')return mkDog();if(tp==='mine')return mkMine();
  if(c.fly)return mkFlyer(tp);if(tp==='pylon')return mkPylon();if(tp==='pod')return mkPod();if(tp==='sentry')return mkSentry();
  var kd=c.geo||tp,G=botGeo(tp),g=new T.Group(),u=new T.Group(),up=new T.Group(),big=kd==='heavy'||kd==='boss',o,halo=null;
  g.rotation.order='YXZ';g.add(u);u.scale.set(c.sc*c.w,c.sc,c.sc*c.w);
  var mat=botMat(null),eye=kd==='grunt'||kd==='heavy'||kd==='shield'||kd==='gren'?mVisor:mRed,
      clk=tp==='stalker'||c.tac==='ghost'||c.tac==='b3'||c.tac==='decoy',cs=!clk;
  if(clk){mat.transparent=true;mat.opacity=.07}
  var cm=[];
  function M(geo,par,cast){var m=new T.Mesh(geo,mat);m.castShadow=!!cast&&cs;if(m.castShadow)cm.push(m);par.add(m);return m}
  function leg(sx){var t=new T.Group(),k=new T.Group();t.position.set(sx,.92,0);k.position.set(0,-.46,0);u.add(t);t.add(k);M(G.th,t,1);M(G.sn,k,1);return [t,k]}
  var L=leg(-.17),R=leg(.17);
  up.position.y=1;u.add(up);M(G.to,up,1);
  function arm(sx,rx,rz){var a=new T.Group();a.position.set(sx,.52,0);a.rotation.set(rx,0,rz);up.add(a);M(G.ar,a,1);return a}
  var aL,aR,gun=new T.Group(),fl;up.add(gun);
  if(kd==='rusher'){aR=arm(.42,-1.35,-.2);aL=arm(-.42,-1.35,.2);fl=box(.9,.05,.34,mFlash,0,.2,.85,up);fl.rotation.z=.5}
  else if(kd==='bomber'){aR=arm(.42,-.5,-.25);aL=arm(-.42,-.5,.25);fl=box(.12,.12,.12,mRed,0,.86,-.38,up)}
  else{aR=arm(.42,-1.15,-.12);aL=arm(-.42,-1.15,.75);
    var gp=big?[.34,.12,.46,.92,.26]:kd==='sniper'?[.3,.26,.5,1.16,.18]:[.3,.22,.5,.62,.2];
    gun.position.set(gp[0],gp[1],gp[2]);M(G.gu,gun);fl=box(gp[4],gp[4],gp[4],mFlash,0,.02,gp[3],gun);fl.rotation.set(.8,.8,0)}
  fl.visible=false;
  var head=new T.Group();head.position.set(0,.84,0);up.add(head);M(G.he,head,1);
  if(c.fam==='sec'){ /* 전투복 계열: 큰 발광 눈 대신 고글 띠와 작은 표시등 */
    eye=c.tac==='lead'?mRed:mGog;
    if(big)box(.26,.035,.03,eye,0,.03,.235,head);else if(kd==='sniper')box(.05,.05,.02,eye,-.08,.02,.255,head);
    else if(kd!=='rusher')box(.19,.035,.03,eye,0,.03,.172,head);
    box(.05,.03,.02,eye,-.19,.6,.245,up)}
  else{if(big)box(.3,.05,.04,eye,0,.04,.215,head);else if(kd==='sniper')box(.07,.07,.02,eye,-.08,.02,.255,head);
  else if(kd==='rusher')box(.3,.06,.05,eye,0,.03,.175,head);else box(.26,.09,.04,eye,0,.02,.165,head);
  box(.1,.06,.02,eye,-.1,.47,.245,up)}
  if(kd==='boss'){box(.22,.22,.04,mCore,0,.47,.24,up);box(.5,.04,.04,mCore,0,.3,.21,up)}
  if(tp==='medic'||c.tac==='medic'){box(.2,.07,.03,mHealS,0,.5,.245,up);box(.07,.2,.03,mHealS,0,.5,.245,up);box(.26,.09,.03,mHealS,0,.45,-.37,up);box(.09,.26,.03,mHealS,0,.45,-.37,up)}
  if(tp==='over'){halo=new T.Mesh(gT(.5,.035,8,28),mCore);halo.rotation.x=Math.PI/2;halo.position.y=.55;head.add(halo);
    for(o=-1;o<2;o+=2){var ob=new T.Mesh(gS(.14,12,10),mCore);ob.position.set(o*1,1.3,-.1);up.add(ob);glow(0xc9a9ee,1.2,ob,0)}
    box(.34,.34,.05,mCore,0,.47,.25,up)}
  if(tp==='crusher'){box(.5,.08,.04,mCore,0,.47,.2,up);box(.08,.3,.04,mCore,0,.47,.2,up)}
  var bs=new T.Mesh(gShadow,mShadow);bs.rotation.x=-Math.PI/2;bs.position.y=.03;u.add(bs);
  var lz=null;if(tp==='sniper'||tp==='crusher'||tp==='medic'||c.tac==='marks'||c.tac==='medic'||c.tac==='b3'||c.tac==='decoy'){lz=new T.Mesh(trG,tp==='medic'||c.tac==='medic'?mHeal:mLaser);lz.visible=false;lz.frustumCulled=false;scene.add(lz)}
  var fm=new T.Mesh(farGeo(tp,g,mat),mat);fm.visible=false;g.add(fm);
  scene.add(g);
  return {g:g,u:u,far:fm,up:up,head:head,thL:L[0],knL:L[1],thR:R[0],knR:R[1],aL:aL,aR:aR,gun:gun,fl:fl,sh:bs,mat:mat,lz:lz,halo:halo,cm:cm,nr:true,clk:clk};
}
function killMesh(b){scene.remove(b.m.g);if(b.m.lz)scene.remove(b.m.lz);b.m.mat.dispose();if(b.m.gm)b.m.gm.dispose();if(bossB===b)bossB=null}

/* 부화낭: 다가가면 유충을 쏟아내는 유기체. 먼저 부수면 안전 */
function mkPod(){
  var mat=botMat(BT.pod.col,{sh:80}),md=mDk||(mDk=PM(0x2b2930)),g=new T.Group(),u=new T.Group(),o,q;g.add(u);
  o=new T.Mesh(gS(.55,16,12),mat);o.scale.set(1,.85,1);o.position.y=.46;o.castShadow=true;u.add(o);
  for(q=0;q<5;q++){o=new T.Mesh(gS(.2+q%2*.08,10,8),mat);o.position.set(Math.cos(q*1.26+.4)*.47,.2+q%3*.14,Math.sin(q*1.26+.4)*.47);u.add(o)}
  for(q=0;q<3;q++){o=new T.Mesh(gS(.085,8,6),mPodC);o.position.set(Math.cos(q*2.1)*.28,.88,Math.sin(q*2.1)*.28);u.add(o)}
  for(q=0;q<6;q++){o=new T.Mesh(gC(.035,.06,.7,6),md);o.position.set(Math.cos(q*1.05)*.62,.2,Math.sin(q*1.05)*.62);o.rotation.set(Math.sin(q*1.05)*.9,0,-Math.cos(q*1.05)*.9);u.add(o)}
  var gs=glow(0xc89ae8,2.4,u,.7);scene.add(g);
  return {g:g,u:u,fl:{visible:false},sh:{visible:false},mat:mat,lz:null,cus:1,gm:gs.material};
}
/* 경비 포탑: 제자리에서 사격하는 고정형 적 */
function mkSentry(){
  var mat=botMat(BT.sentry.col),md=mDk||(mDk=PM(0x2b2930)),g=new T.Group(),h=new T.Group(),q,o;
  for(q=0;q<3;q++){o=box(.08,.74,.08,md,Math.cos(q*2.09)*.3,.3,Math.sin(q*2.09)*.3,g);o.rotation.set(Math.sin(q*2.09)*.5,0,-Math.cos(q*2.09)*.5);box(.16,.04,.2,md,Math.cos(q*2.09)*.46,.02,Math.sin(q*2.09)*.46,g)}
  o=new T.Mesh(gC(.17,.22,.2,12),md);o.position.y=.68;o.castShadow=true;g.add(o);
  h.position.y=.98;g.add(h);o=box(.42,.3,.5,mat,0,0,0,h);o.castShadow=true;box(.44,.07,.34,md,0,.17,-.04,h);box(.18,.06,.03,mRed,0,.05,.255,h);
  for(q=-1;q<2;q+=2){o=new T.Mesh(gC(.034,.034,.62,8),md);o.rotation.x=Math.PI/2;o.position.set(q*.1,-.04,.5);h.add(o);o=new T.Mesh(gC(.05,.05,.1,8),md);o.rotation.x=Math.PI/2;o.position.set(q*.1,-.04,.3);h.add(o)}
  o=new T.Mesh(gC(.13,.13,.14,12),md);o.rotation.z=Math.PI/2;o.position.set(.28,-.04,-.06);h.add(o);box(.3,.03,.3,mat,0,.215,-.04,h);box(.03,.16,.03,md,-.16,.3,-.16,h);
  var fl=box(.22,.22,.22,mFlash,0,-.04,.86,h);fl.rotation.set(.8,.8,0);fl.visible=false;scene.add(g);
  return {g:g,head:h,fl:fl,sh:{visible:false},mat:mat,lz:null,cus:2};
}
