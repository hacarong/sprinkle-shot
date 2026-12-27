/* ================= 딥 섹터: 무기 개조 키트 ================= */
/* 키트는 한 번 쓰는 아이템. 들고 있는 무기 하나를 골라 부품을 새로 달거나(Mk.I) 이미 단 부품을 개선한다(Mk.II).
   액세서리 키트: 총구 · 조준경 · 탄창 · 손잡이        총기 부품 키트: 총열 · 개머리판 · 몸체
   부품은 무기에 붙어 다닌다. 내려놓으면 바닥의 무기에 남고, 다시 주우면 그대로 돌아온다.
   수치는 WP[n]에 직접 반영한다. 같은 무기를 두 정 들 수 없으므로 번호별 반영이 곧 정별 반영이다. 원래 값은 WP0에 둔다. */
var WP0=WP.map(function(w){var o={},k;for(k in w)o[k]=w[k];return o}),KIT={},KS=null,KMAT=null,KMS=null,
    KITN={kitA:'액세서리 키트',kitB:'총기 부품 키트'},
    KSL=[['mz','총구',0],['op','조준경',0],['mg','탄창',0],['gp','손잡이',0],['br','총열',1],['st','개머리판',1],['rc','몸체',1]],
    KSI={mz:'<path d="M3 10h12v4H3zM15 9h6v6h-6zM18 9v6"/>',op:'<circle cx="12" cy="11" r="6"/><path d="M12 8v6M9 11h6M8 20h8"/>',mg:'<path d="M8 3h8l1 15-6 3-4-3z"/><path d="M8 9h8"/>',gp:'<path d="M4 6h16v4H4zM10 10l-1 10h5l1-10"/>',
         br:'<path d="M2 10h20v4H2zM6 10v4M18 10v4"/>',st:'<path d="M3 8h9l9 2v6l-9-2H3z"/>',rc:'<path d="M4 8h16v8H4zM8 8v8M12 11h5"/>'};
function kGun(w){return !w.melee&&!w.rocket&&!w.gl&&!w.flame&&!w.arc} /* 탄을 쏘는 화기 */
/* 부품: [부위, 이름, 설명(단계), 적용(w, 단계), 달 수 있는 무기(원래 값)] */
var KPT={
  sup:['mz','소음기',function(l){return '총성이 거의 들리지 않음'+(l<2?' · 피해 -6%':' · 피해 손실 없음')},function(w,l){w.sil=1;if(l<2)w.dmg*=.94},function(w){return kGun(w)&&!w.sil&&!w.rail}],
  cmp:['mz','보정기',function(l){return '연사 탄퍼짐 -'+[30,50][l-1]+'% · 반동 -'+[12,20][l-1]+'%'},function(w,l){w.sp*=[.7,.5][l-1];w.bl*=[.8,.65][l-1];w.kick*=[.88,.8][l-1]},function(w){return kGun(w)&&w.pel===1}],
  dot:['op','도트 사이트',function(l){return '조준 사격 탄퍼짐 -'+[40,60][l-1]+'%'},function(w,l){w.af=1-(1-w.af)*[.6,.4][l-1]},function(w){return kGun(w)&&!w.scope&&w.af<1}],
  lens:['op','확대경',function(l){return '조준 배율 +'+[25,45][l-1]+'% · 헤드샷 피해 +'+[10,20][l-1]+'%'},function(w,l){w.ads*=[.8,.69][l-1];w.hsm=[1.1,1.2][l-1]},function(w){return kGun(w)&&!w.scope}],
  ext:['mg','확장 탄창',function(l){return '탄창 +'+[30,50][l-1]+'% · 재장전 6% 느림'},function(w,l){w.mag=Math.ceil(w.mag*[1.3,1.5][l-1]);w.rel*=1.06},function(w){return !w.melee&&w.mag>1}],
  fast:['mg','속장 탄창',function(l){return '재장전 '+[20,32][l-1]+'% 빠름'},function(w,l){w.rel*=[.8,.68][l-1]},function(w){return !w.melee}],
  vgr:['gp','수직 손잡이',function(l){return '반동 -'+[22,36][l-1]+'%'},function(w,l){w.kick*=[.78,.64][l-1]},function(w){return !w.melee&&w.kick>.006}],
  agr:['gp','경량 손잡이',function(l){return '무기 꺼내기 '+[30,45][l-1]+'% 빠름 · 기본 탄퍼짐 -'+[15,28][l-1]+'%'},function(w,l){w.sw=[.7,.55][l-1];w.base*=[.85,.72][l-1]},function(w){return !w.melee}],
  lbr:['br','장총열',function(l){return '피해 +'+[10,18][l-1]+'%'},function(w,l){w.dmg*=[1.1,1.18][l-1]},function(w){return !w.melee&&w.dmg>0}],
  sbr:['br','경량 총열',function(l){return '연사 +'+[9,16][l-1]+'% · 피해 -3%'},function(w,l){w.rate*=[.92,.86][l-1];w.dmg*=.97},function(w){return !w.melee&&w.dmg>0&&w.mag>1}],
  pad:['st','충격 흡수 개머리판',function(l){return '반동 -'+[18,30][l-1]+'% · 연사 탄퍼짐 -'+[12,22][l-1]+'%'},function(w,l){w.kick*=[.82,.7][l-1];w.sp*=[.88,.78][l-1]},function(w){return w.cat!==1&&!w.melee&&w.kick>.006}],
  lite:['st','경량 개머리판',function(l){return '이동 속도 +'+[5,9][l-1]+'% · 무기 꺼내기 15% 빠름'},function(w,l){w.mv=[1.05,1.09][l-1];w.sw=(w.sw||1)*.85},function(w){return w.cat!==1&&!w.melee}],
  tune:['rc','정밀 가공 몸체',function(l){return '기본 탄퍼짐 -'+[30,50][l-1]+'% · 헤드샷 피해 +'+[8,15][l-1]+'%'},function(w,l){w.base*=[.7,.5][l-1];w.hsm=(w.hsm||1)*[1.08,1.15][l-1]},function(w){return kGun(w)}],
  bolt:['rc','강화 노리쇠',function(l){return '연사 +'+[10,16][l-1]+'%'},function(w,l){w.rate*=[.9,.84][l-1]},function(w){return !w.melee&&w.mag>1}]};
/* 원래 값에서 다시 계산. 부위 순서대로 적용 */
function kitApply(i){
  var b=WP0[i],w=WP[i],k=KIT[i],q,p,key;for(key in w)if(!(key in b))delete w[key];for(key in b)w[key]=b[key];
  if(k)for(q=0;q<KSL.length;q++){p=k[KSL[q][0]];if(p&&KPT[p[0]])KPT[p[0]][3](w,p[1])}
  kitShow(i);hudC='';
}
function kitReset(){KIT={};KS=null;for(var q=0;q<WP.length;q++)kitApply(q)}
function kitValid(i,k){var o={},n=0,q,s,p;if(!k||typeof k!=='object')return null;
  for(q=0;q<KSL.length;q++){s=KSL[q][0];p=k[s];if(Array.isArray(p)&&KPT[p[0]]&&KPT[p[0]][0]===s&&KPT[p[0]][4](WP0[i])){o[s]=[p[0],p[1]>=2?2:1];n++}}return n?o:null}
function kitGive(i,k){k=kitValid(i,k);if(k)KIT[i]=k;else delete KIT[i];kitApply(i)}
function kitTake(i){var k=KIT[i]||null;delete KIT[i];kitApply(i);return k}
function kitCount(k){var n=0,s;for(s in k)n++;return n}
function kitText(i,k){var a=[],q,p;k=k||KIT[i];if(!k)return '';for(q=0;q<KSL.length;q++){p=k[KSL[q][0]];if(p)a.push(KPT[p[0]][1]+(p[1]>1?' Mk.II':''))}return a.join(', ')}
function kitSave(){var o={},q,w;for(q=0;q<INV.sl.length;q++){w=INV.sl[q];if(w>=0&&KIT[w])o[w]=KIT[w]}return o}
function kitLoad(o){var w;if(!o||typeof o!=='object')return;for(w in o)if(INV.sl.indexOf(+w)>=0)kitGive(+w,o[w])}
/* 이 무기에 쓸 수 있는 선택지: 빈 부위에는 새 부품, 단 부품에는 개선 */
function kitOpts(i,c){
  var o=[],k=KIT[i]||{},b=WP0[i],id;
  KSL.forEach(function(s){if(s[2]!==c)return;var cur=k[s[0]];if(cur){if(cur[1]<2)o.push([s[0],cur[0],2])}else for(id in KPT)if(KPT[id][0]===s[0]&&KPT[id][4](b))o.push([s[0],id,1])});
  return o;
}
/* 전리품용: 부품이 미리 달린 무기 */
function kitRand(i,n){var all=kitOpts(i,0).concat(kitOpts(i,1)),k={},o;n=n||1;if(KIT[i])return null;while(n>0&&all.length){o=all.splice(Math.random()*all.length|0,1)[0];if(!k[o[0]]){k[o[0]]=[o[1],1];n--}}return kitCount(k)?k:null}
/* ---------- 겉모습 ---------- */
/* 총구 장치 · 조준경 틀 · 수직 손잡이를 총 좌표에 붙임. 조준경 틀은 가늠선을 둘러싸는 얇은 틀이라 조준 시야를 가리지 않음 */
function kitAtt(i,k){
  var G=guns[i],g=new T.Group(),W=WP0[i],m=KMAT||(KMAT=new T.MeshLambertMaterial({color:0x3a3c43})),ms=KMS||(KMS=new T.MeshLambertMaterial({color:0x9a9ea8})),o,p,sy,z;g.name='att';
  function bx(w,h,d,x,y,zz,mt){o=new T.Mesh(new T.BoxGeometry(w,h,d),mt||m);o.position.set(x,y,zz);g.add(o);return o}
  if(!k||W.melee)return g;
  if(k.mz){p=k.mz[0]==='sup';o=new T.Mesh(new T.CylinderGeometry(p?.0175:.015,p?.0175:.015,p?.14:.046,14),p?m:ms);o.rotation.x=Math.PI/2;o.position.set(0,G.fy,G.fz-(p?.07:.023));g.add(o);
    if(!p){bx(.034,.004,.008,0,G.fy,G.fz-.014);bx(.034,.004,.008,0,G.fy,G.fz-.03)}g.userData.fz=G.fz-(p?.14:.046)}
  if(k.op&&!W.scope&&G.ads){sy=-G.ads[1];z=W.cat===1?-.02:-.03;p=k.op[0]==='lens';
    bx(.03,.008,.05,0,sy-.021,z);bx(.003,.03,.005,-.0165,sy-.003,z);bx(.003,.03,.005,.0165,sy-.003,z);bx(.036,.003,.005,0,sy+.0135,z);
    if(p){bx(.004,.034,.03,-.019,sy-.003,z-.016);bx(.004,.034,.03,.019,sy-.003,z-.016);bx(.042,.004,.03,0,sy+.0155,z-.016);bx(.008,.008,.012,.025,sy-.006,z-.016,ms)}}
  if(k.gp&&G.la&&W.cat!==1){o=bx(.024,.08,.028,0,G.la[1]-.05,G.la[2]-.085);o.rotation.x=.14;bx(.028,.008,.034,0,G.la[1]-.012,G.la[2]-.085,ms)}
  return g;
}
function kitMagK(k){return k&&k.mg&&k.mg[0]==='ext'?(k.mg[1]>1?1.45:1.25):1}
/* 들고 있는 무기의 부품 표시를 다시 만듦 */
function kitShow(i){
  var G=guns[i],o,q;if(!G||!G.g)return;o=G.g.getObjectByName('att');if(o){G.g.remove(o);o.traverse(function(c){if(c.geometry)c.geometry.dispose()})}
  o=kitAtt(i,KIT[i]);G.g.add(o);G.fzk=o.userData.fz||0;if(G.mag){G.mag.name='mag';G.mag.scale.y=kitMagK(KIT[i])}
  if(i===CUR&&typeof flash!=='undefined'&&flash.parent===G.g)flash.position.z=G.fzk||G.fz;
}
/* 바닥에 놓인 무기: 그 무기에 달린 부품으로 표시 */
function kitProp(i,k){var c=gunProp(i),o=c.getObjectByName('att'),m=c.getObjectByName('mag');if(o)c.remove(o);if(k)c.add(kitAtt(i,k));if(m)m.scale.y=kitMagK(k);return c}
/* ---------- 선택 화면 (증강 선택 화면을 같이 씀) ---------- */
function kitOpen(l){
  var c=l.k==='kitB'?1:0,ws=INV.sl.filter(function(w){return w>=0&&kitOpts(w,c).length});
  if(!ws.length){note('개조할 수 있는 무기 없음');sUi('deny');return}
  KS={l:l,c:c,ws:ws,i:Math.max(0,ws.indexOf(CUR)),opt:{},seed:(Math.random()*1e9)|0};
  state='pick';firing=false;rmb=false;K={};joyId=lookId=null;jx=jy=0;$('joy').style.display='none';
  try{if(document.exitPointerLock)document.exitPointerLock()}catch(e){}
  pkAt=performance.now();$('msg').textContent='';msgT=0;$('pk').hidden=false;$('pk').classList.remove('rdy');setTimeout(function(){$('pk').classList.add('rdy')},450);kitDraw();sPick('pw');
}
function kitRoll(w){var all,R,o;if(KS.opt[w])return KS.opt[w];all=kitOpts(w,KS.c);R=svRng(KS.seed+w*31);o=[];while(o.length<3&&all.length)o.push(all.splice(R()*all.length|0,1)[0]);return KS.opt[w]=o}
function kitCard(n,o){
  var b=document.createElement('button'),p=KPT[o[1]],s=KSL.filter(function(x){return x[0]===o[0]})[0],st=o[2]>1?'개선 Mk.I → Mk.II':'새로 장착';
  b.type='button';b.className='pkb';b.style.setProperty('--pc',KS.c?'#F0A04A':'#7FD6C2');b.style.setProperty('--i',n);
  b.innerHTML='<span class="pkk" aria-hidden="true">'+(n+1)+'</span><span class="pkic"><svg class="pki" viewBox="0 0 24 24" aria-hidden="true">'+KSI[o[0]]+'</svg></span><span class="pkc"></span><b></b><span class="pks" aria-hidden="true"></span><span class="pkd"></span><span class="pko"></span>';
  b.querySelector('.pkc').textContent=s[1];b.querySelector('b').textContent=p[1];b.querySelector('.pks').textContent=o[2]>1?'Mk.II':'Mk.I';b.querySelector('.pkd').textContent=p[2](o[2]);b.querySelector('.pko').textContent=st;
  b.setAttribute('aria-label',(n+1)+'번, '+s[1]+', '+p[1]+' '+(o[2]>1?'마크 2':'마크 1')+', '+p[2](o[2])+', '+st);
  b.addEventListener('click',function(){kitChoose(n)});return b;
}
function kitDraw(){
  var w=KS.ws[KS.i],box=$('pkl'),opt=kitRoll(w),r=$('pkr'),nx=KS.ws[(KS.i+1)%KS.ws.length];box.textContent='';box.className='';
  $('pkt').textContent='무기 개조 · '+KITN[KS.l.k];$('pks').textContent=WP[w].n+' · '+(kitText(w)?'부품: '+kitText(w):'부품 없음')+(KS.ws.length>1?' · 무기 '+(KS.i+1)+' / '+KS.ws.length:'');
  opt.forEach(function(o,n){box.appendChild(kitCard(n,o))});
  r.disabled=KS.ws.length<2;r.textContent=KS.ws.length<2?'개조할 다른 무기 없음':'다른 무기 · '+WP[nx].n;
  $('pkx').hidden=false;$('pkx').textContent='쓰지 않고 닫기 · 키트는 바닥에 남음';$('pkh').textContent='숫자 키 또는 방향키로 이동 후 Enter';
  if(box.firstChild)box.firstChild.focus();
}
function kitClose(txt){KS=null;$('pk').hidden=true;$('pkx').hidden=true;state='play';acc=0;hudC='';if(txt)note(txt);sPick('sd');try{cv.focus()}catch(e){}relock()}
function kitChoose(n){
  if(!KS||state!=='pick'||performance.now()-pkAt<450)return;var w=KS.ws[KS.i],o=kitRoll(w)[n],k;if(!o)return;
  k=KIT[w]||(KIT[w]={});k[o[0]]=[o[1],o[2]];kitApply(w);svRemove(KS.l);ST.perks.push(KPT[o[1]][1]);if(w===CUR&&P.am[w]>magOf(w))P.am[w]=magOf(w);
  clack(0,1300,.16,4);clack(.09,900,.2,3);clack(.2,1700,.12,5);
  kitClose(WP[w].n+' · '+KPT[o[1]][1]+(o[2]>1?' Mk.II 개선':' 장착'));
}
function kitSkip(){if(KS)kitClose('키트를 쓰지 않음')}
function kitNext(){if(!KS||KS.ws.length<2)return;KS.i=(KS.i+1)%KS.ws.length;pkAt=performance.now()-300;kitDraw();sUi('open')}
