/* ================= 딥 섹터: 이벤트 방 ================= */
/* 곁방의 단말에서 선택지 2~3개 가운데 하나. 한 번만 쓸 수 있고, 고르지 않고 나가면 남아 있음 */
var ES=null,
EVI='<path d="M12 3a5 5 0 0 1 3 9c-1 1-2 2-2 4h-2c0-3 1-4 2-5a3 3 0 1 0-4-3H7a5 5 0 0 1 5-5zM11 18h2v3h-2z"/>';
function evGive(o,k,n,opt){for(var q=0;q<(n||1);q++)svLoot(k,o.x+(q-((n||1)-1)/2)*.9,0,o.z+1.2+(q%2)*.3,opt)}
function evPay(n){if(INV.scrap<n)return false;INV.scrap-=n;return true}
function evRnd(o,n){var l=['med','plate','gren','ammo','ammo'],q;for(q=0;q<n;q++)svLoot(l[Math.random()*l.length|0],o.x+(q-.5)*1,0,o.z+1.2)}
var EVT=[
 ['고장 난 자판기','동전 투입구가 망가진 군용 자판기. 안에 물건이 남아 있다.',[
   ['고철 20 넣기','보급품 2개',function(o){evRnd(o,2);return '자판기 · 보급품 2개'},function(){return INV.scrap>=20},20],
   ['걷어차기','절반은 보급품 1개, 절반은 경보',function(o){if(Math.random()<.5){evRnd(o,1);return '덜컹 · 보급품 1개'}trapAlarm(o,'자판기 경보 · 증원 접근');return ''}]]],
 ['부상당한 용병','벽에 기대앉은 용병이 구급상자를 청한다.',[
   ['구급상자 1개 건네기','개조된 무기를 넘겨받음',function(o){var w=svRollW(Math.random()<.5?3:2);INV.med--;svLoot('wp',o.x,0,o.z+1.2,{wi:w,kit:kitRand(w,2)});return '용병의 답례 · '+WP[w].n},function(){return INV.med>0}],
   ['탄약만 나눠 받기','탄약 2묶음',function(o){evGive(o,'ammo',2);return '탄약 2묶음'}]]],
 ['암시장 단말','익명 거래 단말. 물건은 확실하다.',[
   ['총기 부품 키트','고철 60',function(o){evGive(o,'kitB');return '총기 부품 키트 구매'},function(){return INV.scrap>=60},60],
   ['모듈 칩','고철 50',function(o){evGive(o,'chip');return '모듈 칩 구매'},function(){return INV.scrap>=50},50],
   ['열쇠 2개','고철 40',function(o){INV.key+=2;return '열쇠 2개 구매'},function(){return INV.scrap>=40},40]]],
 ['실험 약품 보관함','잠금이 풀린 냉장 보관함. 주사기 두 개 가운데 하나만 쓸 수 있다.',[
   ['강화제','최대 체력 +20',function(){P.mhp+=20;P.hp+=20;return '강화제 · 최대 체력 '+P.mhp}],
   ['재생제','체력 전부 회복 · 방어막 +60',function(){P.hp=P.mhp;P.sh=Math.min(120,P.sh+60);return '재생제 · 체력 회복'}]]],
 ['탄약 재처리기','고철을 넣으면 탄약으로 찍어 낸다.',[
   ['주무기 탄약','고철 15 · 들고 있는 주무기의 탄약 3묶음',function(){var q,w,n=0;for(q=0;q<2;q++){w=INV.sl[q];if(w>=0){INV.bag[WP[w].at]=Math.min(AMX[WP[w].at],INV.bag[WP[w].at]+AMQ[WP[w].at]*3);n++}}return n?'주무기 탄약 보충':'주무기 없음'},function(){return INV.scrap>=15},15],
   ['보조 무기 탄약','고철 15 · 권총탄 · 산탄 · 볼트 · 에너지 2묶음씩',function(){['p','s','b','e'].forEach(function(k){INV.bag[k]=Math.min(AMX[k],INV.bag[k]+AMQ[k]*2)});return '보조 무기 탄약 보충'},function(){return INV.scrap>=15},15]]],
 ['도박 기계','불이 들어와 있는 낡은 기계. 고철을 건다.',[
   ['고철 30 걸기','45% 확률로 고철 75',function(){if(Math.random()<.45){INV.scrap+=75;return '당첨 · 고철 +75'}return '꽝'},function(){return INV.scrap>=30},30],
   ['고철 60 걸기','40% 확률로 액세서리 키트와 모듈 칩',function(o){if(Math.random()<.4){evGive(o,'kitA');svLoot('chip',o.x+1,0,o.z+1.3);return '당첨 · 키트와 모듈 칩'}return '꽝'},function(){return INV.scrap>=60},60]]],
 ['무기 작업대','공구가 남아 있는 작업대. 들고 있는 무기를 한 번 손볼 수 있다.',[
   ['액세서리 장착','들고 있는 무기에 무작위 액세서리',function(){var l=kitOpts(CUR,0).filter(function(x){return x[2]===1}),o2=l[Math.random()*l.length|0],k=KIT[CUR]||(KIT[CUR]={});k[o2[0]]=[o2[1],1];kitApply(CUR);return WP[CUR].n+' · '+KPT[o2[1]][1]+' 장착'},function(){return kitOpts(CUR,0).some(function(x){return x[2]===1})}],
   ['부품 개선','달린 부품 하나를 Mk.II로',function(){var l=kitOpts(CUR,0).concat(kitOpts(CUR,1)).filter(function(x){return x[2]===2}),o2=l[Math.random()*l.length|0];KIT[CUR][o2[0]]=[o2[1],2];kitApply(CUR);return WP[CUR].n+' · '+KPT[o2[1]][1]+' Mk.II'},function(){return kitOpts(CUR,0).concat(kitOpts(CUR,1)).some(function(x){return x[2]===2})}]]],
 ['봉인된 화물','봉인 테이프가 감긴 대형 상자. 안에서 소리가 나는 것 같기도 하다.',[
   ['열기','60% 최상급 무기와 고철, 40% 매복',function(o){var w;if(Math.random()<.6){w=svRollW(3);svLoot('wp',o.x,0,o.z+1.2,{wi:w,kit:kitRand(w,2)});svLoot('scrap',o.x+1,0,o.z+1.2,{n:40});return '화물 · '+WP[w].n}if(SEC.rm[o.room])hidAmbush(SEC.rm[o.room]);return ''}]]],
 ['정찰 단말','섹터 보안망에 연결된 단말.',[
   ['지도 내려받기','섹터 지도 전체 공개',function(){SEC.all=1;mmB=null;return '섹터 지도 전체 공개'},function(){return !SEC.all}],
   ['부품 뜯어 가기','고철 +25',function(){INV.scrap+=25;return '고철 +25'}]]],
 ['의무 로봇','전원이 살아 있는 야전 의무 로봇.',[
   ['정밀 치료','고철 30 · 체력 전부 회복',function(){P.hp=P.mhp;return '체력 전부 회복'},function(){return INV.scrap>=30&&P.hp<P.mhp},30],
   ['응급 처치','체력 +30',function(){P.hp=Math.min(P.mhp,P.hp+30);return '체력 +30'},function(){return P.hp<P.mhp}],
   ['헌혈','체력 -20 · 고철 +40',function(){P.hp-=20;INV.scrap+=40;return '헌혈 · 고철 +40'},function(){return P.hp>30}]]]];
function evtBuild(d,ob,g,x,z){
  var mdk=mDk,o;ob.ev=Math.floor(svRng(SEC.seed+d.x*131+d.z*17)()*EVT.length);
  sh(box(.9,1.2,.6,mdk,0,.6,0,g),true,true);box(.96,.08,.66,lmat(0x4a4f57),0,1.24,0,g);ob.scr=new T.MeshBasicMaterial({color:0xe8a0d0});svTx.push(ob.scr);box(.7,.5,.03,ob.scr,0,.8,.31,g);
  ob.cr=new T.Mesh(GEO.evq||(GEO.evq=new T.OctahedronGeometry(.24)),ob.scr);ob.cr.position.y=1.8;g.add(ob.cr);o=glow(0xe8a0d0,2.4,g,1.8);svTx.push(o.material);ob.gl=o;
  addCov(x-.48,z-.32,x+.48,z+.32,0,1.26,6);
}
function evtOpen(o){
  var ev=EVT[o.ev];ES={o:o,ev:ev};state='pick';firing=false;rmb=false;K={};joyId=lookId=null;jx=jy=0;$('joy').style.display='none';
  try{if(document.exitPointerLock)document.exitPointerLock()}catch(e){}
  pkAt=performance.now();$('msg').textContent='';msgT=0;$('pk').hidden=false;$('pk').classList.remove('rdy');setTimeout(function(){$('pk').classList.add('rdy')},450);evtDraw();sPick('pw');
}
function evtDraw(){
  var ev=ES.ev,box=$('pkl'),r=$('pkr');box.textContent='';box.className='';$('pkt').textContent=ev[0];$('pks').textContent=ev[1]+' · 고철 '+INV.scrap;
  ev[2].forEach(function(c,n){var b=document.createElement('button'),ok=!c[3]||c[3]();b.type='button';b.className='pkb';b.style.setProperty('--pc','#E8A0D0');b.style.setProperty('--i',n);if(!ok)b.setAttribute('aria-disabled','true');
    b.innerHTML='<span class="pkk" aria-hidden="true">'+(n+1)+'</span><span class="pkic"><svg class="pki" viewBox="0 0 24 24" aria-hidden="true">'+EVI+'</svg></span><span class="pkc"></span><b></b><span class="pks" aria-hidden="true"></span><span class="pkd"></span><span class="pko"></span>';
    b.querySelector('.pkc').textContent='선택 '+(n+1);b.querySelector('b').textContent=c[0];b.querySelector('.pkd').textContent=c[1];b.querySelector('.pko').textContent=ok?'고르기':'조건 부족';
    b.setAttribute('aria-label',(n+1)+'번, '+c[0]+', '+c[1]+(ok?'':', 조건 부족'));b.addEventListener('click',function(){evtChoose(n)});box.appendChild(b)});
  r.disabled=true;r.textContent='한 번만 고를 수 있음';$('pkx').hidden=false;$('pkx').textContent='고르지 않고 나가기';$('pkh').textContent='숫자 키 또는 방향키로 이동 후 Enter';if(box.firstChild)box.firstChild.focus();
}
function evtClose(txt){ES=null;$('pk').hidden=true;$('pkx').hidden=true;state='play';acc=0;hudC='';if(txt)note(txt);sPick('sd');try{cv.focus()}catch(e){}relock()}
function evtChoose(n){
  if(!ES||state!=='pick'||performance.now()-pkAt<450)return;var c=ES.ev[2][n],o=ES.o,t;if(!c)return;
  if(c[3]&&!c[3]()){sUi('deny');return}if(c[4])INV.scrap-=c[4];
  o.used=1;o.cr.visible=false;o.gl.visible=false;o.scr.color.setHex(0x3a3540);ST.bonus+=3;evtClose('');t=c[2](o);if(t)note(t);hudC='';
}
function evtSkip(){if(ES)evtClose('')}
