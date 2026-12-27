/* ================= 증강 모듈(무한 맵) ================= */
/* 아케이드의 강화는 고르는 즉시 끝없이 쌓이지만, 무한 맵에서는 '모듈'을 한정된 슬롯에 장착한다.
   - 슬롯: 시작 3칸, 보스를 격파할 때마다 1칸 추가(최대 6칸)
   - 같은 모듈을 다시 얻으면 등급 상승(최대 3단계). 슬롯이 가득 찼는데 새 모듈을 고르면 교체할 모듈을 선택
   - 가방에서 분해하면 고철로 환급. 효과는 장착 목록에서 매번 다시 계산(modApply) → 교체 · 분해가 바로 반영
   입수: 증강실 단말 · 보스 격파 · 정예 구역 보상과 숨겨진 방의 모듈 칩 · 상점 */
var MV=null,MCAT={stl:['은밀','#8FB8FF'],srv:['생존','#52CDB6'],sup:['보급','#F0CC55'],gun:['화기','#F0806C'],mov:['기동','#B98CF5']},
    /* [식별자, 이름, 분류, 단계별 설명, 적용, 아이콘] */
    MODS=[
  ['sil','소음 억제','stl',function(l){return '사격과 발소리의 소음 반경 -'+[25,40,55][l-1]+'%'},function(l){MV.noise=[.75,.6,.45][l-1]},'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>'],
  ['shd','그림자 보행','stl',function(l){return '발각 속도 -'+[25,40,55][l-1]+'% · 기습 피해 +'+[30,60,90][l-1]+'%'},function(l){MV.det=[.75,.6,.45][l-1];MV.amb=1+[.3,.6,.9][l-1]},'<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><path d="M4 4l16 16"/>'],
  ['scn','전술 스캐너','stl',function(l){return '반경 '+[14,22,30][l-1]+'m 안의 적을 미니맵에 표시'},function(l){MV.scan=[14,22,30][l-1]},'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 12l6-6"/>'],
  ['med','응급 처치','srv',function(l){return '구급상자 회복량 '+(50+[15,30,45][l-1])},function(l){MV.med=50+[15,30,45][l-1]},'<rect x="4" y="7" width="16" height="12" rx="2"/><path d="M9 7V5h6v2M12 10v6M9 13h6"/>'],
  ['plt','복합 장갑','srv',function(l){return '방탄판 방어막 '+(40+[15,30,45][l-1])+' · 구역 확보 시 방어막 +'+[10,15,20][l-1]},function(l){MV.plate=40+[15,30,45][l-1];PK.shw=[10,15,20][l-1]},'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 11h6M9 14h6"/>'],
  ['brc','엄폐 숙련','srv',function(l){return '웅크린 동안 받는 피해 -'+[15,25,35][l-1]+'%'},function(l){MV.cr=[.85,.75,.65][l-1]},'<path d="M3 20h18M5 20v-7h14v7M9 13V9a3 3 0 0 1 6 0v4"/>'],
  ['sec','재기동','srv',function(l){return '구역마다 한 번, 치명적인 피해를 버티고 체력 '+[30,45,60][l-1]},function(l){MV.sw=[30,45,60][l-1]},'<path d="M3 12h4l2-5 4 10 2-5h6"/>'],
  ['amo','탄약 주머니','sup',function(l){return '탄약 습득량 +'+[25,50,75][l-1]+'%'},function(l){MV.amx=1+[.25,.5,.75][l-1]},'<path d="M7 21V10c0-3 1-5 2.5-6C11 5 12 7 12 10v11zM12 21V12c0-2.5.8-4 2-5 1.2 1 2 2.5 2 5v9zM5 16h13"/>'],
  ['scr','고철 수집기','sup',function(l){return '고철 습득량 +'+[30,60,90][l-1]+'%'},function(l){MV.scr=1+[.3,.6,.9][l-1]},'<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><circle cx="12" cy="12" r="3"/>'],
  ['rld','숙련 장전','gun',function(l){return '재장전 속도 +'+[15,28,40][l-1]+'%'},function(l){PK.rel=1+[.15,.28,.4][l-1]},'<path d="M20 12a8 8 0 1 1-2.3-5.700M20 4v5h-5"/>'],
  ['dmg','강화 탄두','gun',function(l){return '모든 무기 피해 +'+[8,16,24][l-1]+'%'},function(l){PK.dmg=1+[.08,.16,.24][l-1]},'<path d="M9 21V10c0-3 1.5-6 3-7 1.5 1 3 4 3 7v11zM9 16h6M12 3v4"/>'],
  ['wkp','약점 분석','gun',function(l){return '머리 명중 피해 +'+[20,40,60][l-1]+'%'},function(l){MV.hs=1+[.2,.4,.6][l-1]},'<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r="1.5"/>'],
  ['stb','안정 조준','gun',function(l){return '정조준 탄퍼짐과 제압 영향 -'+[20,35,50][l-1]+'%'},function(l){MV.ads=[.8,.65,.5][l-1]},'<circle cx="12" cy="12" r="8"/><path d="M12 7v10M7 12h10"/><path d="M3 21h18"/>'],
  ['frg','폭발물 숙련','gun',function(l){return '수류탄 소지 한도 +'+l+' · 구역 확보 시 수류탄 +'+[1,1,2][l-1]},function(l){PK.grx=l;MV.frg=[1,1,2][l-1]},'<circle cx="11" cy="14" r="6"/><path d="M15 9l3-3M18 3v3h3"/>'],
  ['mob','기동 보조','mov',function(l){return '이동 속도 +'+[5,10,15][l-1]+'% · 대시 대기 -'+[15,28,40][l-1]+'%'},function(l){PK.spd=1+[.05,.1,.15][l-1];PK.dash=[.85,.72,.6][l-1]},'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>']],
    MODX={},mdOpt=[],mdNew=null,mdStep=0,mdRe=0;
MODS.forEach(function(m){MODX[m[0]]=m});
function newMV(){return {noise:1,det:1,amb:1,scan:0,med:50,plate:40,cr:1,sw:0,amx:1,scr:1,hs:1,ads:1,frg:0}}
MV=newMV();
function modApply(){var q,m;PK=newPK();MV=newMV();if(INV&&INV.mods)for(q=0;q<INV.mods.length;q++){m=INV.mods[q];MODX[m.id][4](m.lv)}hudC=''}
function modOwn(id){for(var q=0;q<INV.mods.length;q++)if(INV.mods[q].id===id)return INV.mods[q];return null}
/* 최대 강화: 칸이 가득 찼고 모두 3단계. 이때 새 모듈은 3단계를 1단계로 바꾸는 손해뿐이라, 받지 않을 때의 보상을 보급품으로 올림 */
function mdMax(){return INV.mods.length>=INV.mslot&&INV.mods.every(function(m){return m.lv>=3})}
function modStars(l){return '★★★'.slice(0,l)+'☆☆☆'.slice(0,3-l)}
/* 후보 3개: 이미 가진 모듈(등급 상승)이 조금 더 자주 나옴 */
function mdRoll(){
  var pool=MODS.filter(function(m){var o=modOwn(m[0]);return (!o||o.lv<3)&&mdOpt.indexOf(m)<0}),q,t,r,k;
  if(pool.length<3)pool=MODS.filter(function(m){var o=modOwn(m[0]);return !o||o.lv<3});
  mdOpt=[];
  for(q=0;q<3&&pool.length;q++){t=0;for(k=0;k<pool.length;k++)t+=modOwn(pool[k][0])?1.7:1;r=Math.random()*t;
    for(k=0;k<pool.length;k++){r-=modOwn(pool[k][0])?1.7:1;if(r<0)break}mdOpt.push(pool.splice(Math.min(k,pool.length-1),1)[0])}
}
function mdCard(n,m,lv,state,sub){
  var b=document.createElement('button'),c=MCAT[m[2]];b.type='button';b.className='pkb';b.style.setProperty('--pc',c[1]);b.style.setProperty('--i',n);
  b.innerHTML='<span class="pkk" aria-hidden="true">'+(n+1)+'</span><span class="pkic"><svg class="pki" viewBox="0 0 24 24" aria-hidden="true">'+m[5]+'</svg></span><span class="pkc"></span><b></b><span class="pks" aria-hidden="true"></span><span class="pkd"></span><span class="pko"></span>';
  b.querySelector('.pkc').textContent=c[0];b.querySelector('b').textContent=m[1];b.querySelector('.pks').textContent=modStars(lv);b.querySelector('.pkd').textContent=sub||m[3](lv);b.querySelector('.pko').textContent=state;
  b.setAttribute('aria-label',(n+1)+'번, '+c[0]+', '+m[1]+' '+lv+'단계, '+(sub||m[3](lv))+', '+state);
  b.addEventListener('click',function(){mdChoose(n)});return b;
}
function mdDraw(){
  var box=$('pkl'),full=INV.mods.length>=INV.mslot,q,m,o;box.textContent='';box.className=mdStep?'rep':'';
  if(!mdStep){$('pkt').textContent='증강 모듈 선택';$('pks').textContent='구역 '+Z.d+' · 슬롯 '+INV.mods.length+' / '+INV.mslot+(full?' · 새 모듈은 기존 모듈과 교체':'');
    mdOpt.forEach(function(m,n){o=modOwn(m[0]);box.appendChild(mdCard(n,m,o?o.lv+1:1,o?'등급 상승 '+o.lv+' → '+(o.lv+1):full?'교체 필요':'신규 장착'))})}
  else{$('pkt').textContent='교체할 모듈 선택';$('pks').textContent=mdNew[1]+' 장착 · 선택한 모듈은 분해되어 고철로 환급';
    INV.mods.forEach(function(e,n){m=MODX[e.id];box.appendChild(mdCard(n,m,e.lv,'분해 · 고철 +'+e.lv*10))})}
  o=$('pkr');o.disabled=!mdStep&&!mdRe;o.textContent=mdStep?'뒤로':mdRe?'다시 뽑기 (1회)':'다시 뽑기 사용함';$('pkx').hidden=false;$('pkx').textContent=mdMax()?'보급으로 받기 · 구급상자 1 · 방탄판 1 · 고철 +30':'받지 않기 · 고철 +15';
  $('pkh').textContent='숫자 키 또는 방향키로 이동 후 Enter';
  if(box.firstChild)box.firstChild.focus();
}
function modOpen(){
  state='pick';firing=false;rmb=false;K={};joyId=lookId=null;jx=jy=0;$('joy').style.display='none';
  try{if(document.exitPointerLock)document.exitPointerLock()}catch(e){}
  if(Z.kind==='boss'&&Z.clear&&!Z.slotG&&INV.mslot<6){Z.slotG=1;INV.mslot++;note('모듈 슬롯 확장 · '+INV.mslot+'칸')}
  mdOpt=[];mdStep=0;mdNew=null;mdRe=1;pkAt=performance.now();mdRoll();$('msg').textContent='';msgT=0;
  $('pk').hidden=false;$('pk').classList.remove('rdy');setTimeout(function(){$('pk').classList.add('rdy')},450);mdDraw();sPick('pw');
}
function mdDone(txt){
  modApply();$('pk').hidden=true;$('pkx').hidden=true;state='play';acc=0;hudC='';if(txt)note(txt);sPick('sd');try{cv.focus()}catch(e){}relock();
}
function mdChoose(n){
  if(KS){kitChoose(n);return}
  if(ES){evtChoose(n);return}
  if(state!=='pick'||performance.now()-pkAt<450)return;var m,o,e;
  if(!mdStep){m=mdOpt[n];if(!m)return;o=modOwn(m[0]);
    if(o){o.lv++;ST.perks.push(m[1]);mdDone(m[1]+' '+o.lv+'단계')}
    else if(INV.mods.length<INV.mslot){INV.mods.push({id:m[0],lv:1});ST.perks.push(m[1]);mdDone(m[1]+' 장착')}
    else{mdNew=m;mdStep=1;pkAt=performance.now()-300;mdDraw();sUi('open')}}
  else{e=INV.mods[n];if(!e)return;INV.scrap+=e.lv*10;INV.mods[n]={id:mdNew[0],lv:1};ST.perks.push(mdNew[1]);mdDone(MODX[e.id][1]+' → '+mdNew[1]+' 교체')}
}
function mdSkip(){if(KS){kitSkip();return}if(ES){evtSkip();return}if(state!=='pick'||!SV)return;if(mdMax()){INV.med++;INV.plate++;INV.scrap+=30;mdDone('모듈 대신 구급상자 · 방탄판 · 고철 +30')}else{INV.scrap+=15;mdDone('모듈 대신 고철 +15')}}
function mdBack(){if(KS){kitNext();return}if(ES)return;if(mdStep){mdStep=0;mdNew=null;mdDraw();sUi('close')}else if(mdRe){mdRe=0;mdRoll();mdDraw();sPick('am')}}
function modScrap(n){var e=INV.mods[n];if(!e)return;INV.scrap+=e.lv*10;INV.mods.splice(n,1);modApply();sLoot('scrap');note(MODX[e.id][1]+' 분해 · 고철 +'+e.lv*10)}
