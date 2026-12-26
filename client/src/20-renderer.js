/* ================= 렌더러 ================= */
var renderer;
function mkRenderer(){
  var r=new T.WebGLRenderer({canvas:cv,antialias:(window.devicePixelRatio||1)<2,powerPreference:'high-performance'});
  r.autoClear=false;r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false; /* 그림자 갱신은 frame()에서 최대 60Hz */
  r.shadowMap.type=T.PCFSoftShadowMap;return r;
}
try{renderer=mkRenderer()}
catch(e){$('subt').textContent='WebGL 미지원 환경';$('go').disabled=true;return}
/* ---------- 화면 연결(WebGL 컨텍스트) 끊김 대비 ----------
   모바일에서 탭을 오래 내려 두거나 그래픽 드라이버가 재시작되면 컨텍스트가 사라지고 화면이 검게 남음.
   끊기면 판을 멈추고 알림을 띄움. 돌아오면 렌더러를 새로 만듦: three.js r128의 자체 복원은 그림자 패스가 예전 버퍼를 계속 쥐고 있어
   그림자가 깨지므로 쓰지 않음. 장면의 형상 · 재질 · 텍스처는 새 렌더러가 다음 프레임에 다시 올림.
   6초 안에 돌아오지 않으면 새로 고침 단추를 보임 */
var GLL=0,gllT=0;
function gllShow(msg,btn){$('gllt').textContent=msg;$('gllr').hidden=!btn;$('gll').hidden=false;if(btn)try{$('gllr').focus()}catch(e){}}
function gllFail(){GLL=2;var sv=null;try{sv=localStorage.getItem('ss_save_inf')}catch(e){}gllShow('화면을 복구하지 못함'+(sv?' · 딥 섹터는 저장된 구역부터 이어하기 가능':''),1)}
cv.addEventListener('webglcontextlost',function(e){
  e.preventDefault();GLL=1;if(state==='play')pause();
  gllShow('화면 연결 끊김 · 복구 중',0);clearTimeout(gllT);gllT=setTimeout(function(){if(GLL)gllFail()},6000);
},false);
cv.addEventListener('webglcontextrestored',function(){
  clearTimeout(gllT);
  try{var old=renderer;renderer=mkRenderer();try{old.dispose()}catch(e){}resize();renderer.shadowMap.needsUpdate=true}
  catch(e){gllFail();return}
  GLL=0;gllShow('화면 복구 완료',0);gllT=setTimeout(function(){$('gll').hidden=true},2600);
},false);
var scene=new T.Scene(),BG=0x8a6f72;scene.background=new T.Color(BG);scene.fog=new T.Fog(BG,22,104);
var cam=new T.PerspectiveCamera(70,1,.08,140);cam.rotation.order='YXZ';
var gScene=new T.Scene(),gCam=new T.PerspectiveCamera(58,1,.01,10),BF=70;
var rsc=1; /* 동적 해상도 배율 */
function applyRes(){var w=innerWidth,h=Math.max(1,innerHeight);renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)*rsc);renderer.setSize(w,h,false);if(PP)PP.size(w,h)}
function resize(){
  var w=innerWidth,h=Math.max(1,innerHeight);
  applyRes();
  cam.aspect=gCam.aspect=w/h;BF=w<h?86:70;cam.fov=BF;gCam.fov=w<h?74:58;cam.updateProjectionMatrix();gCam.updateProjectionMatrix();
}
var PP=null;
function mkPost(){
  try{
    var o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat},
        rs=renderer.capabilities.isWebGL2&&T.WebGLMultisampleRenderTarget?new T.WebGLMultisampleRenderTarget(4,4,o):new T.WebGLRenderTarget(4,4,o),
        ra=new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,depthBuffer:false}),rb=ra.clone(),
        vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
    function SM(u,fs){return new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 vUv;'+fs,depthTest:false,depthWrite:false})}
    var mB=SM({tD:{value:null},px:{value:new T.Vector2()}},
      'uniform sampler2D tD;uniform vec2 px;void main(){vec3 c=(texture2D(tD,vUv+px*vec2(-1.,-1.)).rgb+texture2D(tD,vUv+px*vec2(1.,-1.)).rgb+texture2D(tD,vUv+px*vec2(-1.,1.)).rgb+texture2D(tD,vUv+px).rgb)*.25;'+
      'float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.8,1.,l)*.9,1.);}'),
    mG=SM({tD:{value:null},dir:{value:new T.Vector2()}},
      'uniform sampler2D tD;uniform vec2 dir;void main(){vec3 c=texture2D(tD,vUv).rgb*.227;'+
      'c+=(texture2D(tD,vUv+dir*1.38).rgb+texture2D(tD,vUv-dir*1.38).rgb)*.316;c+=(texture2D(tD,vUv+dir*3.23).rgb+texture2D(tD,vUv-dir*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}'),
    mF=SM({tS:{value:null},tB:{value:null},uBloom:{value:.7},uAb:{value:0},uT:{value:0},uSat:{value:1.1},uVig:{value:.85},uTint:{value:new T.Vector3(1,1,1)},uRes:{value:new T.Vector2(1,1)}},
      'uniform sampler2D tS,tB;uniform float uBloom,uAb,uT,uSat,uVig;uniform vec3 uTint;uniform vec2 uRes;'+
      'float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}'+
      'void main(){vec2 c=vUv-.5;float r2=dot(c,c);vec2 o=c*uAb*(.3+r2*3.);'+
      'vec3 col=vec3(texture2D(tS,vUv+o).r,texture2D(tS,vUv).g,texture2D(tS,vUv-o).b);col+=texture2D(tB,vUv).rgb*uBloom;'+
      'col=(col-.5)*1.07+.5;float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,uSat)*uTint;'+
      'col*=1.-r2*uVig;col+=(hh(vUv*uRes+uT)-.5)*.022;gl_FragColor=vec4(clamp(col,0.,1.),1.);}'),
    sc=new T.Scene(),cm=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2),mB);
    q.frustumCulled=false;sc.add(q);
    return {rs:rs,ra:ra,rb:rb,mB:mB,mG:mG,mF:mF,sc:sc,cm:cm,q:q,w:4,h:4,
      size:function(w,h){var pr=renderer.getPixelRatio(),W=Math.max(4,w*pr|0),H=Math.max(4,h*pr|0);this.w=W;this.h=H;rs.setSize(W,H);ra.setSize(W/3|0,H/3|0);rb.setSize(W/3|0,H/3|0);mF.uniforms.uRes.value.set(W,H)}};
  }catch(e){return null}
}
function renderPost(){
  var p=PP,bw=p.w/3|0,bh=p.h/3|0,u=p.mF.uniforms,k;
  renderer.setRenderTarget(p.rs);renderer.clear();renderer.render(scene,cam);renderer.clearDepth();renderer.render(gScene,gCam);
  p.q.material=p.mB;p.mB.uniforms.tD.value=p.rs.texture;p.mB.uniforms.px.value.set(1/p.w,1/p.h);renderer.setRenderTarget(p.ra);renderer.render(p.sc,p.cm);
  p.q.material=p.mG;
  for(k=0;k<2;k++){var r=k?2.4:1;
    p.mG.uniforms.tD.value=p.ra.texture;p.mG.uniforms.dir.value.set(r/bw,0);renderer.setRenderTarget(p.rb);renderer.render(p.sc,p.cm);
    p.mG.uniforms.tD.value=p.rb.texture;p.mG.uniforms.dir.value.set(0,r/bh);renderer.setRenderTarget(p.ra);renderer.render(p.sc,p.cm)}
  var play=state==='play',slo=play&&slowT>0;
  u.tS.value=p.rs.texture;u.tB.value=p.ra.texture;u.uT.value=tNow%10;
  u.uAb.value=RM?0:.0012+(play?hurt*.007+boomA*.014*CFG.fls+shake*.004*CFG.shk+(slo?.004:0):0);
  u.uSat.value=play&&P.hp<30?.7:slo?.8:1.1;if(slo)u.uTint.value.set(.9,.98,1.1);else u.uTint.value.set(1.03,1,.97);
  p.q.material=p.mF;renderer.setRenderTarget(null);renderer.render(p.sc,p.cm);
}


var hemi=new T.HemisphereLight(0xeadfee,0x43363c,.7);scene.add(hemi);
var sun=new T.DirectionalLight(0xffd9b0,.82),SHD=!(window.matchMedia&&matchMedia('(pointer:coarse)').matches),dome,clouds,HQ=SHD;
try{var hv=localStorage.getItem('botarena3d_hq');if(hv!==null)HQ=hv==='1'}catch(e){}
try{var sv=localStorage.getItem('botarena3d_shadow');if(sv!==null)SHD=sv==='1'}catch(e){}
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-36;sun.shadow.camera.right=36;sun.shadow.camera.top=36;sun.shadow.camera.bottom=-36;
sun.shadow.camera.near=2;sun.shadow.camera.far=95;sun.shadow.bias=-.0012;sun.shadow.normalBias=.06;
sun.castShadow=SHD;
scene.add(sun);scene.add(sun.target);
var rim=new T.DirectionalLight(0x9db4ff,.32);rim.position.set(-12,14,-24);scene.add(rim); /* 반대편 보조광 */
var mLight=new T.PointLight(0xffd9a0,0,16);scene.add(mLight);
/* 손전등: 무한 맵의 어두운 구역에서만 켜짐(조명 개수는 고정해 셰이더 재컴파일 방지) */
var torch=new T.SpotLight(0xfff0d8,0,40,.6,.6,1.3);scene.add(torch);scene.add(torch.target);
gScene.add(new T.HemisphereLight(0xeee6f0,0x4a3f44,1));
var gl2=new T.DirectionalLight(0xffe6c8,.75);gl2.position.set(1,2,1.5);gScene.add(gl2);
(function(){ /* 하늘 돔: 노을 그라데이션과 태양 */
  var c=document.createElement('canvas');c.width=512;c.height=256;var g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
  gr.addColorStop(0,'#1f2238');gr.addColorStop(.3,'#45406a');gr.addColorStop(.45,'#a8727a');gr.addColorStop(.5,'#e6aa82');gr.addColorStop(.55,'#8a6f72');gr.addColorStop(1,'#8a6f72');
  g.fillStyle=gr;g.fillRect(0,0,512,256);
  var r=g.createRadialGradient(150,112,2,150,112,70);r.addColorStop(0,'rgba(255,244,220,1)');r.addColorStop(.12,'rgba(255,220,170,.95)');r.addColorStop(1,'rgba(255,180,120,0)');
  g.fillStyle=r;g.fillRect(60,30,190,170);
  dome=new T.Mesh(new T.SphereGeometry(125,24,14),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.BackSide,fog:false,depthWrite:false}));
  dome.renderOrder=-1;scene.add(dome);
  /* 구름층 */
  var c2=document.createElement('canvas');c2.width=1024;c2.height=256;var g2=c2.getContext('2d'),q,x,y,w,a,rg;
  for(q=0;q<70;q++){x=Math.random()*1024;y=40+Math.random()*82;w=40+Math.random()*110;a=.05+Math.random()*.16*(y/122);
    g2.save();g2.translate(x,y);g2.scale(1,.28);rg=g2.createRadialGradient(0,0,2,0,0,w);
    rg.addColorStop(0,'rgba(255,214,186,'+a+')');rg.addColorStop(.6,'rgba(236,160,150,'+a*.5+')');rg.addColorStop(1,'rgba(200,130,150,0)');
    g2.fillStyle=rg;g2.fillRect(-w,-w,w*2,w*2);if(x<w){g2.translate(1024,0);g2.fillRect(-w,-w,w*2,w*2)}g2.restore()}
  clouds=new T.Mesh(new T.SphereGeometry(118,24,14),new T.MeshBasicMaterial({map:new T.CanvasTexture(c2),side:T.BackSide,fog:false,transparent:true,depthWrite:false}));
  clouds.renderOrder=-1;scene.add(clouds);
})();

function tex(fn,rx,ry,sz){
  var c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=sz||256;g.scale(c.width/128,c.width/128);fn(g);
  var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||rx||1);
  t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
}
/* 타일 가능한 프랙탈 노이즈: 얼룩 · 때 · 녹 표현의 바탕 */
var NZC=(function(){
  var n=256,c=document.createElement('canvas'),g,im,d,x,y,o,v,L=[];c.width=c.height=n;g=c.getContext('2d');im=g.createImageData(n,n);d=im.data;
  for(o=0;o<4;o++){var per=8<<o,a=new Float32Array(per*per);for(x=0;x<per*per;x++)a[x]=Math.random();L.push([per,a])}
  function vn(l,x,y){var p=l[0],a=l[1],fx=x*p/n,fy=y*p/n,x0=fx|0,y0=fy|0,tx=fx-x0,ty=fy-y0,x1=(x0+1)%p,y1=(y0+1)%p;tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);
    return (a[y0*p+x0]*(1-tx)+a[y0*p+x1]*tx)*(1-ty)+(a[y1*p+x0]*(1-tx)+a[y1*p+x1]*tx)*ty}
  for(y=0;y<n;y++)for(x=0;x<n;x++){v=vn(L[0],x,y)*.5+vn(L[1],x,y)*.27+vn(L[2],x,y)*.15+vn(L[3],x,y)*.08;
    v=Math.max(0,Math.min(1,(v-.5)*1.7+.62));o=(y*n+x)*4;d[o]=d[o+1]=d[o+2]=v*255|0;d[o+3]=255}
  g.putImageData(im,0,0);return c})();
function grime(g,a,ox,oy){g.save();g.globalCompositeOperation='multiply';g.globalAlpha=a;g.drawImage(NZC,ox||0,oy||0,128,128);g.restore()}
function streak(g,n,col){for(var q=0;q<n;q++){var x=Math.random()*128,w=1+Math.random()*4,y=Math.random()*50,gr=g.createLinearGradient(0,y,0,y+30+Math.random()*60);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x,y,w,100)}}
function scratch(g,n,a){for(var q=0;q<n;q++){var x=Math.random()*128,y=Math.random()*128,an=Math.random()*6.3,l=3+Math.random()*14;g.strokeStyle=(Math.random()<.6?'rgba(255,255,255,':'rgba(0,0,0,')+(a*(.4+Math.random()*.6)).toFixed(2)+')';g.lineWidth=.4+Math.random()*.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);g.stroke()}}
function crackL(g,x,y,n,col){g.strokeStyle=col;g.lineWidth=.8;g.beginPath();g.moveTo(x,y);for(var q=0;q<n;q++){x+=(Math.random()-.5)*14;y+=4+Math.random()*10;g.lineTo(x,y);if(Math.random()<.3){g.lineTo(x+(Math.random()-.5)*12,y+5);g.moveTo(x,y)}}g.stroke()}
function rivet(g,x,y,r){g.fillStyle='rgba(24,24,28,.6)';g.beginPath();g.arc(x+.5,y+.6,r,0,6.3);g.fill();g.fillStyle='rgba(255,255,255,.32)';g.beginPath();g.arc(x-.3,y-.3,r*.55,0,6.3);g.fill()}
/* 고급 효과(요철 · 환경 반사)를 켜고 끌 재질 목록: [재질, 요철 텍스처, 환경 반사 사용] */
var HQM=[];
/* 월드 재질: 퐁 셰이딩 + 텍스처 기반 요철 */
function WMT(t,spc,shn,bs){var m=new T.MeshPhongMaterial({map:t,specular:spc,shininess:shn,bumpMap:HQ?t:null,bumpScale:bs});HQM.push([m,t,0]);return m}
function speck(g,n,a){for(var q=0;q<n;q++){g.fillStyle='rgba('+(Math.random()<.5?'0,0,0,':'255,255,255,')+a+')';g.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)}}
function sh(o,c,r){o.castShadow=c;o.receiveShadow=r;return o}
/* 환경 반사용 큐브맵: 노을 하늘과 어두운 지면 */
var ENV=(function(){
  var f=[],q;for(q=0;q<6;q++){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,64);
    if(q===2){g.fillStyle='#b9aecb';g.fillRect(0,0,64,64)}else if(q===3){g.fillStyle='#231f22';g.fillRect(0,0,64,64)}
    else{gr.addColorStop(0,'#a89cc0');gr.addColorStop(.46,'#eab892');gr.addColorStop(.54,'#4a4044');gr.addColorStop(1,'#231f22');g.fillStyle=gr;g.fillRect(0,0,64,64);
      if(q===4){var r=g.createRadialGradient(22,26,1,22,26,20);r.addColorStop(0,'#fff8e6');r.addColorStop(1,'rgba(255,220,170,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}}
    f.push(c)}
  var t=new T.CubeTexture(f);t.needsUpdate=true;return t})();
/* 판금 질감: 가장자리 마모, 홈, 긁힘, 볼트. 개체 색에 곱해짐 */
var tPlate=tex(function(g){
  g.fillStyle='#d2d2d2';g.fillRect(0,0,128,128);grime(g,0.26);
  g.strokeStyle='#ffffff';g.lineWidth=3.5;g.strokeRect(1.5,1.5,125,125);
  g.strokeStyle='rgba(40,40,46,.6)';g.lineWidth=2.4;g.strokeRect(7,7,114,114);
  g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1;g.strokeRect(9.5,9.5,109,109);
  scratch(g,46,.34);[[16,16],[112,16],[16,112],[112,112]].forEach(function(p){rivet(g,p[0],p[1],3)});
  g.fillStyle='rgba(30,30,34,.3)';g.fillRect(40,60,48,1.5);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(40,61.5,48,1)});
/* 개체용 재질: 색 × 판금 질감, 요철, 환경 반사 */
function PM(col,o){
  o=o||{};var m=new T.MeshPhongMaterial({color:col,map:tPlate,shininess:o.sh===undefined?44:o.sh,specular:o.sp||0x3a3a40,emissive:o.em||0,
    bumpMap:HQ?tPlate:null,bumpScale:.012,envMap:HQ?ENV:null,reflectivity:o.rf===undefined?.2:o.rf,combine:T.AddOperation});
  HQM.push([m,tPlate,1]);return m;
}
function wtex(fn,rx,ry){return tex(fn,rx,ry,512)}
/* ---- 아케이드(시가지) 질감 ---- */
var tFloor=wtex(function(g){g.fillStyle='#655d56';g.fillRect(0,0,128,128);
  for(var r=0;r<4;r++)for(var c=0;c<4;c++){var ox=c*32+(r%2?16:0),v=92+((r*7+c*13)%5)*6;g.fillStyle='rgb('+(v+14)+','+(v+6)+','+v+')';
    g.fillRect(ox+1.5,r*32+1.5,29,29);if(ox+32>128)g.fillRect(ox-128+1.5,r*32+1.5,29,29);
    g.fillStyle='rgba(255,255,255,.1)';g.fillRect(ox+1.5,r*32+1.5,29,1.2);g.fillStyle='rgba(0,0,0,.14)';g.fillRect(ox+1.5,r*32+29.3,29,1.2)}
  grime(g,0.31);speck(g,500,.07);crackL(g,30,10,5,'rgba(40,32,28,.5)');crackL(g,96,60,4,'rgba(40,32,28,.4)')});
function plaster(g,base){g.fillStyle=base;g.fillRect(0,0,128,128);grime(g,0.22);speck(g,400,.05);
  var gr=g.createLinearGradient(0,70,0,128);gr.addColorStop(0,'rgba(60,40,30,0)');gr.addColorStop(1,'rgba(60,40,30,.38)');g.fillStyle=gr;g.fillRect(0,70,128,58);
  streak(g,6,'rgba(70,50,40,.2)');
  g.fillStyle='#8f7560';g.fillRect(0,116,128,12);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,116,128,1.5);g.fillStyle='#d6bfa2';g.fillRect(0,0,128,5);g.fillStyle='#7d6a58';g.fillRect(0,5,128,2);
  crackL(g,22,8,5,'rgba(70,50,40,.55)');crackL(g,98,62,4,'rgba(70,50,40,.5)');
  /* 벗겨진 미장 아래 벽돌 */
  g.fillStyle='#a8705a';g.beginPath();g.ellipse(88,36,13,8,.4,0,6.3);g.fill();g.strokeStyle='rgba(60,40,30,.6)';g.lineWidth=.8;for(var q=0;q<3;q++){g.beginPath();g.moveTo(76,31+q*5);g.lineTo(100,31+q*5);g.stroke()}}
var tWall=wtex(function(g){plaster(g,'#b99c82')},1,2),
tWin=wtex(function(g){plaster(g,'#c4a184');
  g.fillStyle='#d8c4a8';g.fillRect(30,24,68,74);g.fillStyle='#2e2a30';g.fillRect(36,30,56,62);
  var gr=g.createLinearGradient(36,30,92,92);gr.addColorStop(0,'#5a8a86');gr.addColorStop(1,'#35524f');g.fillStyle=gr;g.fillRect(36,30,22,62);g.fillRect(70,30,22,62);
  g.fillStyle='#3c625e';for(var q=0;q<8;q++){g.fillRect(38,34+q*7,18,2);g.fillRect(72,34+q*7,18,2)}
  g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.moveTo(38,32);g.lineTo(50,32);g.lineTo(40,60);g.lineTo(38,60);g.fill();
  g.fillStyle='#e6d3b8';g.fillRect(26,96,76,6);g.fillStyle='#7d6a58';g.fillRect(26,102,76,2);streak(g,3,'rgba(60,45,35,.3)')},1,2),
tBrick=wtex(function(g){g.fillStyle='#bfa890';g.fillRect(0,0,128,128);
  for(var r=0;r<8;r++)for(var c=-1;c<4;c++){var v=(r*5+c*11)%4;g.fillStyle=['#a66b55','#b0745c','#9c624e','#aa7059'][v<0?0:v];var bx=c*32+(r%2?16:0)+1,by=r*16+1;g.fillRect(bx,by,30,14);
    g.fillStyle='rgba(255,255,255,.1)';g.fillRect(bx,by,30,1.2);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(bx,by+12.8,30,1.2)}
  grime(g,0.28);speck(g,400,.06);streak(g,4,'rgba(50,36,30,.25)');g.fillStyle='#8f7560';g.fillRect(0,118,128,10)},1,2),
tSlab=wtex(function(g){g.fillStyle='#9a8f88';g.fillRect(0,0,128,128);grime(g,0.25);speck(g,260,.05);
  g.strokeStyle='#6a5f58';g.lineWidth=6;g.strokeRect(3,3,122,122);g.strokeStyle='#bdb2a8';g.lineWidth=1;g.strokeRect(10,10,108,108);
  g.fillStyle='#7d726b';for(var q=0;q<3;q++)g.fillRect(12,38+q*26,104,2)}),
tRamp=wtex(function(g){g.fillStyle='#93877f';g.fillRect(0,0,128,128);grime(g,0.25);g.fillStyle='#6e635c';for(var q=0;q<8;q++)g.fillRect(q*16,0,4,128);g.fillStyle='#b5a99f';for(q=0;q<8;q++)g.fillRect(q*16+4,0,2,128)});
/* ---- 무한 맵 질감 ---- */
function panelW(g,base,seam){g.fillStyle=base;g.fillRect(0,0,128,128);grime(g,0.31);grime(g,0.19,37,53);
  g.strokeStyle=seam;g.lineWidth=1.6;g.strokeRect(0,0,128,64);g.strokeRect(0,64,128,64);g.beginPath();g.moveTo(64,0);g.lineTo(64,128);g.stroke();
  g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,1.5,128,1);g.fillRect(0,65.5,128,1);
  for(var q=0;q<16;q++)rivet(g,(q&1?54:10)+(q&4?64:0),(q&2?54:10)+(q&8?64:0),2);
  streak(g,7,'rgba(36,30,26,.3)');var gr=g.createLinearGradient(0,96,0,128);gr.addColorStop(0,'rgba(20,18,18,0)');gr.addColorStop(1,'rgba(20,18,18,.45)');g.fillStyle=gr;g.fillRect(0,96,128,32)}
var tConc=wtex(function(g){panelW(g,'#8b8a86','rgba(40,40,44,.6)');crackL(g,40,70,5,'rgba(30,30,34,.5)')},1,2),
tConc2=wtex(function(g){panelW(g,'#84837f','rgba(40,40,44,.6)');
  g.fillStyle='#b98a3a';g.fillRect(0,40,128,13);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,53,128,1.5);grime(g,0.22,11,70);
  g.fillStyle='rgba(30,28,26,.8)';g.font='bold 9px sans-serif';g.fillText('B-07',8,50);g.fillText('SECTOR',82,50);scratch(g,30,.3)},1,2),
tMetal=wtex(function(g){g.fillStyle='#6a717b';g.fillRect(0,0,128,128);
  for(var q=0;q<8;q++){g.fillStyle=q%2?'rgba(255,255,255,.06)':'rgba(0,0,0,.1)';g.fillRect(0,q*16,128,16);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,q*16,128,1)}
  grime(g,0.31);g.strokeStyle='rgba(18,20,24,.75)';g.lineWidth=2;g.strokeRect(1,1,126,126);g.beginPath();g.moveTo(64,0);g.lineTo(64,128);g.stroke();
  for(q=0;q<8;q++){rivet(g,6,8+q*16,1.8);rivet(g,58,8+q*16,1.8);rivet(g,70,8+q*16,1.8);rivet(g,122,8+q*16,1.8)}
  for(q=0;q<9;q++){var x=Math.random()*128,y=Math.random()*128,r=g.createRadialGradient(x,y,1,x,y,6+Math.random()*12);r.addColorStop(0,'rgba(128,72,38,.5)');r.addColorStop(1,'rgba(128,72,38,0)');g.fillStyle=r;g.fillRect(x-20,y-20,40,40)}
  streak(g,6,'rgba(110,64,36,.3)');scratch(g,40,.25)},1,2),
tMetal2=wtex(function(g){g.fillStyle='#5d646e';g.fillRect(0,0,128,128);grime(g,0.31);
  g.strokeStyle='rgba(18,20,24,.75)';g.lineWidth=2;g.strokeRect(1,1,126,126);
  g.fillStyle='#2a2d33';g.fillRect(24,20,80,40);for(var q=0;q<7;q++){g.fillStyle='#4a5059';g.fillRect(26,23+q*5.4,76,2.6);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(26,23+q*5.4,76,.8)}
  g.fillStyle='#7c858f';g.fillRect(0,84,128,9);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(0,84,128,1.5);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,92,128,1.5);
  g.fillStyle='#8a6a34';g.fillRect(0,104,128,7);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,104,128,1.2);
  [20,64,108].forEach(function(x){g.fillStyle='#3a3f47';g.fillRect(x-3,82,6,13);g.fillRect(x-3,102,6,11)});
  [[22,18],[106,18],[22,62],[106,62]].forEach(function(p){rivet(g,p[0],p[1],2.2)});streak(g,5,'rgba(110,64,36,.3)');scratch(g,30,.25)},1,2),
tLab=wtex(function(g){g.fillStyle='#b4c2be';g.fillRect(0,0,128,128);
  for(var r=0;r<8;r++)for(var c=0;c<8;c++){var v=(r*13+c*7)%9;g.fillStyle=r>4?['#5c8a84','#558079','#63918b'][v%3]:['#c2cfcb','#b9c6c2','#ccd8d4'][v%3];if(v===4&&r<5)g.fillStyle='#9aa8a4';
    g.fillRect(c*16+.8,r*16+.8,14.4,14.4);g.fillStyle='rgba(255,255,255,.16)';g.fillRect(c*16+.8,r*16+.8,14.4,1)}
  grime(g,0.26);streak(g,6,'rgba(50,60,40,.28)');crackL(g,52,20,4,'rgba(40,50,48,.6)');g.fillStyle='rgba(30,40,38,.5)';g.fillRect(0,79,128,2)},1,2),
tDark=wtex(function(g){panelW(g,'#55545a','rgba(20,20,24,.7)');g.fillStyle='#8a3a36';g.fillRect(0,44,128,6);for(var q=0;q<8;q++){g.fillStyle='#d8d2c4';g.fillRect(q*16+2,45.5,7,3)}
  grime(g,0.25,23,9);crackL(g,90,6,6,'rgba(16,16,20,.6)')},1,2),
tConn=wtex(function(g){g.fillStyle='#4b5058';g.fillRect(0,0,128,128);grime(g,0.28);
  for(var q=0;q<4;q++){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(q*32+13,0,6,128);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(q*32+12,0,1,128)}
  g.save();g.beginPath();g.rect(0,56,128,14);g.clip();g.fillStyle='#d9b340';g.fillRect(0,56,128,14);g.fillStyle='#1e1e22';for(q=-2;q<12;q++){g.beginPath();g.moveTo(q*14,70);g.lineTo(q*14+7,70);g.lineTo(q*14+21,56);g.lineTo(q*14+14,56);g.fill()}g.restore();
  g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,70,128,1.5);g.strokeStyle='rgba(16,18,22,.8)';g.lineWidth=2;g.strokeRect(1,1,126,126);
  for(q=0;q<8;q++){rivet(g,6+q*16.5,6,1.8);rivet(g,6+q*16.5,122,1.8)}scratch(g,40,.3);streak(g,4,'rgba(20,18,18,.35)')},1,2),
tFlC=wtex(function(g){g.fillStyle='#77756f';g.fillRect(0,0,128,128);grime(g,0.37);grime(g,0.22,61,29);speck(g,600,.06);
  g.strokeStyle='rgba(30,30,32,.7)';g.lineWidth=1.6;g.strokeRect(0,0,128,128);g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=1;g.strokeRect(1.6,1.6,125,125);
  crackL(g,20,6,7,'rgba(26,26,28,.55)');crackL(g,100,40,5,'rgba(26,26,28,.5)');
  var r=g.createRadialGradient(84,90,2,84,90,22);r.addColorStop(0,'rgba(20,18,16,.5)');r.addColorStop(1,'rgba(20,18,16,0)');g.fillStyle=r;g.fillRect(50,60,70,60)}),
tFlM=wtex(function(g){g.fillStyle='#565c64';g.fillRect(0,0,128,128);grime(g,0.31);
  for(var r=0;r<16;r++)for(var c=0;c<16;c++){g.save();g.translate(c*8+4,r*8+4);g.rotate((r+c)%2?.785:-.785);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(-2.6,-.8,5.2,1.6);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-2.6,.8,5.2,.7);g.restore()}
  g.strokeStyle='rgba(16,18,22,.8)';g.lineWidth=2;g.strokeRect(0,0,128,128);for(var q=0;q<4;q++){rivet(g,6+(q&1)*116,6+(q>>1)*116,2)}
  for(q=0;q<5;q++){var x=Math.random()*128,y=Math.random()*128,rr=g.createRadialGradient(x,y,1,x,y,14);rr.addColorStop(0,'rgba(120,70,36,.4)');rr.addColorStop(1,'rgba(120,70,36,0)');g.fillStyle=rr;g.fillRect(x-16,y-16,32,32)}}),
tFlL=wtex(function(g){g.fillStyle='#8f9a98';g.fillRect(0,0,128,128);
  for(var r=0;r<4;r++)for(var c=0;c<4;c++){g.fillStyle=(r+c)%2?'#a9b4b1':'#98a4a1';g.fillRect(c*32+1,r*32+1,30,30);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(c*32+1,r*32+1,30,1.2)}
  grime(g,0.31);speck(g,300,.05);crackL(g,70,30,4,'rgba(40,50,48,.5)');
  var rr=g.createRadialGradient(36,84,2,36,84,20);rr.addColorStop(0,'rgba(60,80,40,.4)');rr.addColorStop(1,'rgba(60,80,40,0)');g.fillStyle=rr;g.fillRect(6,54,60,60)}),
tFlD=wtex(function(g){g.fillStyle='#4a494e';g.fillRect(0,0,128,128);grime(g,0.37);grime(g,0.25,71,13);speck(g,700,.07);
  g.strokeStyle='rgba(14,14,16,.7)';g.lineWidth=1.6;g.strokeRect(0,0,128,128);crackL(g,30,4,8,'rgba(12,12,14,.6)');crackL(g,90,50,5,'rgba(12,12,14,.6)')}),
tGrate=wtex(function(g){g.fillStyle='#3b3f46';g.fillRect(0,0,128,128);
  for(var q=0;q<16;q++){g.fillStyle='#585e67';g.fillRect(0,q*8+1,128,3);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(0,q*8+1,128,.8)}
  for(q=0;q<8;q++){g.fillStyle='#4a4f57';g.fillRect(q*16+6,0,3,128)}grime(g,0.25);
  g.fillStyle='#c9a53a';g.fillRect(0,0,128,5);g.fillRect(0,123,128,5);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,5,128,1.5);scratch(g,30,.3)}),
tCeil=wtex(function(g){g.fillStyle='#26262b';g.fillRect(0,0,128,128);grime(g,0.31);
  g.strokeStyle='#151518';g.lineWidth=3;g.strokeRect(0,0,128,128);g.strokeStyle='#3a3a42';g.lineWidth=5;g.beginPath();g.moveTo(0,64);g.lineTo(128,64);g.stroke();
  g.fillStyle='#1a1a1e';g.fillRect(40,20,48,10);g.fillStyle='#fff6e0';g.fillRect(42,22,44,6);g.fillStyle='#1a1a1e';g.fillRect(40,96,48,10);g.fillStyle='#3c3c40';g.fillRect(42,98,44,6);
  for(var q=0;q<4;q++)rivet(g,8+(q&1)*112,8+(q>>1)*112,2)});
/* 벽 · 바닥 조합. 벽 0~2는 칸 위치에 따라 섞임, 연결 통로 주변은 tConn */
var SKIN={city:{w:[tWall,tWin,tBrick],f:tFloor,cap:0x9a5a48,skirt:0x7a6a5e,crate:0},
  depot:{w:[tConc,tConc2,tConc],f:tFlC,cap:0x4a4a50,skirt:0x55545a,crate:1},
  mach:{w:[tMetal,tMetal2,tMetal],f:tFlM,cap:0x3a3f47,skirt:0x40454d,crate:1},
  hatch:{w:[tLab,tLab,tConc],f:tFlL,cap:0x4a5a58,skirt:0x4f6460,crate:1},
  dark:{w:[tDark,tConc,tDark],f:tFlD,cap:0x2e2e33,skirt:0x38383e,crate:0},
  yard:{w:[tWall,tBrick,tWin],f:tFloor,cap:0x9a5a48,skirt:0x7a6a5e,crate:0},
  safe:{w:[tConc2,tLab,tConc2],f:tFlL,cap:0x4a4a50,skirt:0x55545a,crate:1}};
function wmat(t){return t._m||(t._m=WMT(t,0x181818,10,.045))}
addEventListener('resize',resize);resize();
