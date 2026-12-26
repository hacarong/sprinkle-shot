
/* ================= 월드 메시 ================= */
/* 맵에 따라 달라지는 모든 메시를 WG 한 그룹에 만들고, 맵을 바꿀 때 통째로 교체 */
var WG=null,WOWN=[],LMC={},
    gWallB=new T.BoxGeometry(CS,WH,CS),gCapB=new T.BoxGeometry(CS+.3,.3,CS+.3),gSkirtB=new T.BoxGeometry(CS+.12,.5,CS+.12),
    gSlabB=new T.BoxGeometry(CS,.4,CS),gTrimB=new T.BoxGeometry(CS+.08,.1,CS+.08),gTile=new T.PlaneGeometry(CS,CS),gCeilB=new T.BoxGeometry(CS,.3,CS),
    gStrip=new T.BoxGeometry(1.4,.06,.22),mStrip=new T.MeshBasicMaterial({color:0xfff0d0}),
    gFix=new T.BoxGeometry(.2,.34,.2),gBulb=new T.SphereGeometry(.11,10,8),gPool=new T.PlaneGeometry(6,6),mBulb=new T.MeshBasicMaterial({color:0xfff0c8});
var tCeilL=tCeil.clone();tCeilL.repeat.set(1,1);tCeilL.needsUpdate=true; /* 연결 통로의 낮은 천장용(칸마다 1장) */
function LM(col){return LMC[col]||(LMC[col]=new T.MeshLambertMaterial({color:col}))}
/* 엄폐물 재질: 나무 상자 · 철제 화물함 · 드럼통 · 모래주머니 · 콘크리트 방벽 */
var tCrate=wtex(function(g){g.fillStyle='#8a7765';g.fillRect(0,0,128,128);
  for(var q=0;q<5;q++){g.fillStyle=['#8f7b68','#84705e','#93806c','#806c5a','#8a7663'][q];g.fillRect(0,q*25.6,128,24.6);
    g.strokeStyle='rgba(60,45,35,.3)';g.lineWidth=.6;for(var w=0;w<5;w++){g.beginPath();g.moveTo(0,q*25.6+4+w*4);g.bezierCurveTo(40,q*25.6+2+w*4+Math.random()*4,90,q*25.6+6+w*4-Math.random()*4,128,q*25.6+4+w*4);g.stroke()}
    g.fillStyle='rgba(40,30,24,.55)';g.fillRect(0,q*25.6+24.4,128,1.4)}
  grime(g,0.28);
  g.strokeStyle='#5c4e43';g.lineWidth=13;g.strokeRect(6,6,116,116);g.lineWidth=9;g.beginPath();g.moveTo(10,10);g.lineTo(118,118);g.stroke();
  g.strokeStyle='rgba(255,240,220,.18)';g.lineWidth=1;g.strokeRect(12.5,12.5,103,103);g.strokeStyle='rgba(0,0,0,.3)';g.strokeRect(.5,.5,127,127);
  [[3,3],[109,3],[3,109],[109,109]].forEach(function(p){g.fillStyle='#4a4f57';g.fillRect(p[0],p[1],16,16);g.fillStyle='rgba(255,255,255,.16)';g.fillRect(p[0],p[1],16,1.5);rivet(g,p[0]+4,p[1]+4,1.6);rivet(g,p[0]+12,p[1]+12,1.6)});
  g.fillStyle='rgba(30,24,20,.7)';g.font='bold 10px sans-serif';g.fillText('SPK-24',70,40);scratch(g,30,.25)}),
tCont=wtex(function(g){g.fillStyle='#5f7a6a';g.fillRect(0,0,128,128);
  for(var q=0;q<16;q++){g.fillStyle=q%2?'rgba(255,255,255,.08)':'rgba(0,0,0,.14)';g.fillRect(q*8,10,8,108);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(q*8,10,1,108)}
  grime(g,0.31);g.fillStyle='#3d4f45';g.fillRect(0,0,128,10);g.fillRect(0,118,128,10);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(0,0,128,1.5);
  g.fillStyle='#e6dcc8';g.fillRect(74,24,40,22);g.fillStyle='#2a2c2e';g.font='bold 8px sans-serif';g.fillText('CARGO',79,33);g.fillText('07-B',79,42);
  g.save();g.beginPath();g.rect(14,26,34,10);g.clip();g.fillStyle='#d9b340';g.fillRect(14,26,34,10);g.fillStyle='#1e1e22';for(q=0;q<6;q++){g.beginPath();g.moveTo(10+q*9,36);g.lineTo(15+q*9,36);g.lineTo(23+q*9,26);g.lineTo(18+q*9,26);g.fill()}g.restore();
  for(q=0;q<7;q++){var x=Math.random()*128,y=96+Math.random()*30,r=g.createRadialGradient(x,y,1,x,y,10);r.addColorStop(0,'rgba(128,72,38,.55)');r.addColorStop(1,'rgba(128,72,38,0)');g.fillStyle=r;g.fillRect(x-12,y-12,24,24)}
  streak(g,5,'rgba(110,64,36,.3)');scratch(g,40,.3);for(q=0;q<8;q++){rivet(g,6+q*16.5,5,1.5);rivet(g,6+q*16.5,123,1.5)}}),
tBarrel=wtex(function(g){g.fillStyle='#a0563f';g.fillRect(0,0,128,128);grime(g,0.31);
  for(var q=0;q<3;q++){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,14+q*46,128,3);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(0,12+q*46,128,2)}
  g.fillStyle='#e6c46a';g.fillRect(0,52,128,22);g.fillStyle='#1e1e22';g.beginPath();g.moveTo(64,55);g.lineTo(74,71);g.lineTo(54,71);g.fill();g.fillStyle='#e6c46a';g.fillRect(63,60,2,6);g.fillRect(63,67.5,2,2);
  for(q=0;q<8;q++){var x=Math.random()*128,y=Math.random()*128,r=g.createRadialGradient(x,y,1,x,y,9);r.addColorStop(0,'rgba(70,36,20,.55)');r.addColorStop(1,'rgba(70,36,20,0)');g.fillStyle=r;g.fillRect(x-10,y-10,20,20)}
  streak(g,6,'rgba(50,28,18,.35)');scratch(g,36,.3)},2,1),
tBurlap=tex(function(g){g.fillStyle='#b09c7c';g.fillRect(0,0,128,128);
  for(var q=0;q<64;q++){g.fillStyle=q%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';g.fillRect(0,q*2,128,1);g.fillRect(q*2,0,1,128)}grime(g,0.31);
  g.strokeStyle='rgba(70,56,40,.6)';g.lineWidth=1.2;g.beginPath();g.moveTo(0,64);g.lineTo(128,64);g.stroke()},2,2),
mCrate=WMT(tCrate,0x141414,8,.04),mCont=WMT(tCont,0x2a2a2a,24,.03),mBarrel=WMT(tBarrel,0x2a2a2a,30,.02),mBag=WMT(tBurlap,0x080808,4,.03),mJersey=WMT(tConc,0x141414,8,.04),
gBr=new T.CylinderGeometry(.4,.4,1.15,18),gRing=new T.CylinderGeometry(.42,.42,.05,18),gTop=new T.CylinderGeometry(.34,.34,.02,18),gBag=new T.SphereGeometry(.5,9,5);
/* 여러 지오메트리를 자리만 옮겨 하나로 합침(위치 · 법선). 한 재질로 그리는 작은 부속을 그리기 호출 한 번으로 줄임 */
function gCat(parts){
  var P=[],N=[],q,g,a,n,i,p,o=new T.BufferGeometry();
  for(q=0;q<parts.length;q++){p=parts[q];g=p[0].index?p[0].toNonIndexed():p[0];a=g.attributes.position.array;n=g.attributes.normal.array;
    for(i=0;i<a.length;i+=3){P.push(a[i]+p[1],a[i+1]+p[2],a[i+2]+p[3]);N.push(n[i],n[i+1],n[i+2])}}
  o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));return o;
}
function buildWorld(){
  var q,o,k;
  if(WG){scene.remove(WG);for(q=0;q<WOWN.length;q++){o=WOWN[q];if(o.isInstancedMesh){if(o.dispose)o.dispose()}else if(o.geometry)o.geometry.dispose();if(o.userData.dm){if(o.material.map&&o.userData.dm>1)o.material.map.dispose();o.material.dispose()}}}
  WG=new T.Group();WOWN=[];scene.add(WG);mmB=null;padM=[];portM=[];
  var sk=SKIN[MDEF.skin||'city'],tg=MDEF.tag||null,cnt=[0,0,0,0],ns=0,nt=0,m4=new T.Matrix4(),idx=[0,0,0,0],a=0,b=0,cx,cz,h=CS/2,VR=new Int8Array(MW*MH);
  function own(m,dm){WOWN.push(m);WG.add(m);if(dm)m.userData.dm=dm;return m}
  function vis(cx,cz){for(var dz=-1;dz<2;dz++)for(var dx=-1;dx<2;dx++)if((dx||dz)&&mt(cx+dx,cz+dz)!=='#')return true;return false}
  function vr(cx,cz){
    if(tg)for(var w=0;w<4;w++){var nx=cx+D4[w][0],nz=cz+D4[w][1];if(nx>=0&&nz>=0&&nx<MW&&nz<MH&&tg[nz*MW+nx]===1)return 3}
    var v=(cx*7+cz*13)%6;return v===0?1:v===3?2:0}
  /* 바닥 */
  sk.f.repeat.set(MW*2,MH*2);
  o=own(sh(new T.Mesh(new T.PlaneGeometry(MW*CS,MH*CS),sk.f._fm||(sk.f._fm=WMT(sk.f,0x34302c,26,.05))),false,true));o.rotation.x=-Math.PI/2;o.position.set(MW*CS/2,0,MH*CS/2);
  /* 벽: 열린 칸과 맞닿은 것만 그림 */
  for(cz=0;cz<MH;cz++)for(cx=0;cx<MW;cx++){var t0=MAP[cz][cx];VR[cz*MW+cx]=-1;
    if(t0==='#'){if(!MDEF.gen||vis(cx,cz)){k=vr(cx,cz);VR[cz*MW+cx]=k;cnt[k]++}}else{if(t0==='U')ns++;if(tg&&tg[cz*MW+cx]===1)nt++}}
  var nw=cnt[0]+cnt[1]+cnt[2]+cnt[3],
      W=[sk.w[0],sk.w[1],sk.w[2],tConn].map(function(t,n){return cnt[n]?own(sh(new T.InstancedMesh(gWallB,wmat(t),cnt[n]),true,true)):null}),
      cap=MDEF.roof||!nw?null:own(sh(new T.InstancedMesh(gCapB,LM(sk.cap),nw),true,true)),
      skirt=nw?own(sh(new T.InstancedMesh(gSkirtB,LM(sk.skirt),nw),false,true)):null,
      slabs=ns?own(sh(new T.InstancedMesh(gSlabB,wmat(tSlab),ns),true,true)):null,
      trim=ns?own(new T.InstancedMesh(gTrimB,LM(0x5e5048),ns)):null,
      rm=tRamp._rm||(tRamp._rm=WMT(tRamp,0x202020,14,.03));rm.side=T.DoubleSide;
  for(cz=0;cz<MH;cz++)for(cx=0;cx<MW;cx++){
    var t=MAP[cz][cx],wx=cx*CS+h,wz=cz*CS+h;
    if(t==='#'){var v=VR[cz*MW+cx];if(v<0)continue;W[v].setMatrixAt(idx[v]++,m4.makeTranslation(wx,WH/2,wz));if(cap)cap.setMatrixAt(a,m4.makeTranslation(wx,WH+.15,wz));skirt.setMatrixAt(a++,m4.makeTranslation(wx,.25,wz))}
    else if(t==='U'){slabs.setMatrixAt(b,m4.makeTranslation(wx,UP-.2,wz));trim.setMatrixAt(b++,m4.makeTranslation(wx,UP-.38,wz))}
    else if(RD[t]){
      var h0=RS[cz*MW+cx]?1.5:0,h1=h0+1.5,
      vv=[-h,h0,-h, -h,h0,h, h,h1,h,  -h,h0,-h, h,h1,h, h,h1,-h,
         -h,0,h, h,0,h, h,h1,h,  -h,0,h, h,h1,h, -h,h0,h,
         -h,0,-h, h,h1,-h, h,0,-h,  -h,0,-h, -h,h0,-h, h,h1,-h,
         h,0,-h, h,h1,-h, h,h1,h,  h,0,-h, h,h1,h, h,0,h],
      uv=[];for(q=0;q<vv.length;q+=3)uv.push((vv[q]+h)/CS,(vv[q+2]+h)/CS+vv[q+1]/CS);
      var ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(vv,3));
      ge.setAttribute('uv',new T.Float32BufferAttribute(uv,2));ge.computeVertexNormals();
      var me=own(sh(new T.Mesh(ge,rm),true,true));me.position.set(wx,0,wz);me.rotation.y=t==='>'?0:t==='<'?Math.PI:t==='^'?Math.PI/2:-Math.PI/2;
    }
  }
  /* 무한 맵: 천장, 연결 통로의 낮은 천장 · 격자 바닥 · 띠 조명 */
  if(MDEF.roof){tCeil.repeat.set(MW/2,MH/2);
    o=own(new T.Mesh(new T.PlaneGeometry(MW*CS,MH*CS),tCeil._cm||(tCeil._cm=new T.MeshBasicMaterial({map:tCeil}))));o.material.color.setHex(MDEF.roofTint||0x9a9aa2);o.rotation.x=Math.PI/2;o.position.set(MW*CS/2,WH,MH*CS/2)}
  if(nt){var gt=own(sh(new T.InstancedMesh(gTile,tGrate._gm||(tGrate._gm=WMT(tGrate,0x303030,30,.03)),nt),false,true)),lc=own(new T.InstancedMesh(gCeilB,tConn._cb||(tConn._cb=new T.MeshBasicMaterial({map:tCeilL,color:0x8a8e98})),nt)),
        st2=own(new T.InstancedMesh(gStrip,mStrip,nt)),qr=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0)),v0=new T.Vector3(),s1=new T.Vector3(1,1,1);b=0;
    tGrate._gm.polygonOffset=true;tGrate._gm.polygonOffsetFactor=-1;tGrate._gm.polygonOffsetUnits=-1;
    for(cz=0;cz<MH;cz++)for(cx=0;cx<MW;cx++)if(MAP[cz][cx]!=='#'&&tg[cz*MW+cx]===1){
      gt.setMatrixAt(b,m4.compose(v0.set(cx*CS+h,.02,cz*CS+h),qr,s1));lc.setMatrixAt(b,m4.makeTranslation(cx*CS+h,3.55,cz*CS+h));
      st2.setMatrixAt(b++,(cx+cz)%2?m4.makeTranslation(cx*CS+h,3.38,cz*CS+h):m4.makeScale(0,0,0))}}
  /* 사이트 표식 */
  MDEF.marks.forEach(function(mk){
    var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d');
    g.strokeStyle='#f1e2c8';g.lineWidth=7;g.beginPath();g.arc(64,64,54,0,6.3);g.stroke();g.fillStyle='#f1e2c8';g.font='bold 78px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(mk[0],64,68);
    var m=own(new T.Mesh(new T.PlaneGeometry(5,5),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),2);
    m.rotation.x=-Math.PI/2;m.position.set(mk[1]*CS,.03,mk[2]*CS)});
  /* 엄폐물 */
  var nb=0,bi=0,qt=new T.Quaternion(),ps=new T.Vector3(),sc=new T.Vector3(.64,.34,.5),up=new T.Vector3(0,1,0),jer=sk.crate===1,mC=jer?mCont:mCrate,r,y;
  COV.forEach(function(c){if(c.kind===1&&!jer)nb+=18});
  var bags=nb?own(sh(new T.InstancedMesh(gBag,mBag,nb),true,true)):null,nc=0,nl=0,ci=0,li=0,sc2=new T.Vector3(),q0=new T.Quaternion(),crB=null,crL=null;
  COV.forEach(function(c){if(c.kind===0){nl++;for(var y2=0;y2<c.h-.1;y2+=1.2)nc++}});
  var nj=0,ji=0,jrs=null;if(jer){COV.forEach(function(c){if(c.kind===1)nj+=2});if(nj)jrs=own(sh(new T.InstancedMesh(GEO.jrs||(GEO.jrs=new T.BoxGeometry(1,1,1)),mJersey,nj),true,true))}
  if(nc){crB=own(sh(new T.InstancedMesh(GEO.crB||(GEO.crB=cbox(1,1.2,1)),mC,nc),true,true));crL=own(new T.InstancedMesh(GEO.crL||(GEO.crL=new T.BoxGeometry(1,.05,1)),LM(jer?0x3d4f45:0x5c4e43),nl))}
  COV.forEach(function(c){var w=c.x1-c.x0,d=c.z1-c.z0,mx=(c.x0+c.x1)/2,mz=(c.z0+c.z1)/2;
    if(c.kind===1&&jer){ /* 콘크리트 방벽 */
      jrs.setMatrixAt(ji++,m4.compose(ps.set(mx,c.b+.45,mz),q0,sc2.set(w,.9,d+.1)));jrs.setMatrixAt(ji++,m4.compose(ps.set(mx,c.b+1.03,mz),q0,sc2.set(w>d?w:w*.5,.34,w>d?d*.5:d)))}
    else if(c.kind===1){var lx=w>d;qt.setFromAxisAngle(up,lx?0:Math.PI/2);
      for(r=0;r<4;r++){var cn=r%2?4:5;for(k=0;k<cn;k++){var t=(k-(cn-1)/2)*.54;ps.set(mx+(lx?t:0),c.b+.16+r*.29,mz+(lx?0:t));bags.setMatrixAt(bi++,m4.compose(ps,qt,sc))}}
      for(;bi%18;)bags.setMatrixAt(bi++,m4.makeScale(0,0,0))}
    else if(c.kind===2){var bg=new T.Group();bg.position.set(mx,c.b,mz);o=sh(new T.Mesh(gBr,mBarrel),true,true);o.position.y=.575;o.rotation.y=mx*3+mz;bg.add(o);
      bg.add(new T.Mesh(GEO.brT||(GEO.brT=gCat([[gRing,0,.12,0],[gRing,0,.58,0],[gRing,0,1.04,0],[gTop,0,1.16,0],[new T.BoxGeometry(.08,.03,.08),.2,1.18,0]])),LM(0x2e2c30)));
      WG.add(bg);c.g=bg;c.hp=50;c.dead=0;c.fz=0}
    else if(c.kind===0){ /* 상자 더미: 부서지지 않으므로 인스턴싱(칸 수만큼 그리기 호출이 늘지 않음) */
      for(y=0;y<c.h-.1;y+=1.2){qt.setFromAxisAngle(up,((mx*7+mz*3+y|0)%4)*Math.PI/2);crB.setMatrixAt(ci++,m4.compose(ps.set(mx,c.b+y+.6,mz),qt,sc2.set(w,1,d)))}
      crL.setMatrixAt(li++,m4.compose(ps.set(mx,c.b+c.h+.025,mz),q0,sc2.set(w+.05,1,d+.05)))}
  });
  /* 벽등: 기구 · 전구 · 발광점 · 바닥 빛 웅덩이 (인스턴싱) */
  var LP=[],lcol=MDEF.lamp||0xffc488,lmod=MDEF.lampN||8,v1b=new T.Vector3(),qf=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0)),one=new T.Vector3(1,1,1);
  for(cz=0;cz<MH;cz++)for(cx=0;cx<MW;cx++)if(MAP[cz][cx]==='#')for(k=0;k<4;k++){var dx=D4[k][0],dz=D4[k][1],fx=cx+dx,fz=cz+dz;
    if(mt(fx,fz)==='.'&&!(tg&&tg[fz*MW+fx]===1)&&(cx*17+cz*31+k*7)%lmod===0)LP.push([(cx+.5)*CS+dx*1.5,(cz+.5)*CS+dz*1.5,dx,dz])}
  if(LP.length){
    var fix=own(new T.InstancedMesh(gFix,LM(0x2e2a2c),LP.length)),
        bulb=own(new T.InstancedMesh(gBulb,mBulb,LP.length)),
        pool=own(new T.InstancedMesh(gPool,new T.MeshBasicMaterial({map:softT,color:lcol,transparent:true,opacity:MDEF.roof?.42:.3,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),LP.length),1),
        gp2=new Float32Array(LP.length*3),gg=new T.BufferGeometry();
    LP.forEach(function(l,n){fix.setMatrixAt(n,m4.makeTranslation(l[0]+l[2]*.1,3.45,l[1]+l[3]*.1));bulb.setMatrixAt(n,m4.makeTranslation(l[0]+l[2]*.16,3.25,l[1]+l[3]*.16));
      pool.setMatrixAt(n,m4.compose(v1b.set(l[0]+l[2]*1.2,.035,l[1]+l[3]*1.2),qf,one));gp2[n*3]=l[0]+l[2]*.22;gp2[n*3+1]=3.25;gp2[n*3+2]=l[1]+l[3]*.22});
    gg.setAttribute('position',new T.BufferAttribute(gp2,3));
    o=own(new T.Points(gg,new T.PointsMaterial({map:softT,color:lcol,size:2.6,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false})),1);o.frustumCulled=false;pool.frustumCulled=false;
  }
  /* 점프 패드 · 순간이동문 */
  var mp=LM(0x3a3640),my=new T.MeshBasicMaterial({color:0xf2d37a}),g;
  PADS.forEach(function(p){g=new T.Group();g.position.set((p[0]+.5)*CS,0,(p[1]+.5)*CS);
    o=new T.Mesh(new T.CylinderGeometry(.8,.9,.12,20),mp);o.position.y=.06;o.receiveShadow=true;g.add(o);
    for(k=0;k<3;k++){o=new T.Mesh(new T.ConeGeometry(.36-k*.07,.16,4),my);o.position.y=.24+k*.2;g.add(o)}
    o=new T.Mesh(new T.TorusGeometry(.78,.04,6,24),my);o.rotation.x=Math.PI/2;o.position.y=.13;g.add(o);
    glow(0xf2d37a,2.4,g,.5);WG.add(g);padM.push(g)});
  PORT.forEach(function(pr,n){var col=n?0x7fe0d0:0xc9a9ee,mm=new T.MeshBasicMaterial({color:col}),md=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false});
    pr.forEach(function(p){g=new T.Group();g.position.set((p[0]+.5)*CS,1.25,(p[1]+.5)*CS);
      o=new T.Mesh(new T.TorusGeometry(1,.07,8,28),mm);g.add(o);o=new T.Mesh(new T.CircleGeometry(.95,24),md);g.add(o);
      o=new T.Mesh(new T.TorusGeometry(.6,.03,6,n?4:3),mm);g.add(o);g.userData.i=o;
      glow(col,3.6,g,0);box(.6,.1,.6,mp,0,-1.2,0,g);WG.add(g);portM.push(g)})});
  if(SHD)renderer.shadowMap.needsUpdate=true;
}
buildWorld();
