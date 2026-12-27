/* ================= 흐름 ================= */
/* 겹침 화면: 타이틀 · 일시정지 · 결과 */
function showOv(k){
  var o=$('ov');o.className=k==='title'?'title':'';o.hidden=false;$('res').hidden=k!=='dead';$('rst').hidden=k!=='pause';$('home').hidden=k==='title';
  setL('go',k==='pause'?'계속':k==='dead'?'다시 시작':'게임 시작');setI('go',k==='dead'?'restart':'play');$('newr').hidden=true;$('go').removeAttribute('aria-label');if(k==='title'){$('ttl').textContent='봇 아레나';menuText()}
  if(!RM){o.classList.remove('in');void o.offsetWidth;o.classList.add('in')} /* 등장 동작 다시 재생 */
}
function setI(id,n){var u=$(id).querySelector('use');if(u)u.setAttribute('href','#i-'+n)}
function bestInf(){var v=0;try{v=+localStorage.getItem('ss_best_sec')||0}catch(e){}return v}
function menuText(){
  var bi=bestInf();$('bestA').textContent=best?'최고 처치 '+best:'기록 없음';$('bestI').textContent=bi?'최고 구역 '+bi:'기록 없음';$('cur2').textContent=META.cur;
  var s=goSave();
  if(state==='menu')$('subt').textContent=NET.on?'협동 멀티, 방 '+NET.room:MODE==='arc'?MODN.arc+' · '+MDEF.desc:s?MODN.inf+' · 구역 '+s.d+'부터 이어하기 가능 · 처치 '+(s.kills|0):MODN.inf+' · 엄폐와 분대 전술의 구역 생존전';
}
/* 타이틀의 시작 단추: 딥 섹터에 저장된 진행이 있으면 이어하기가 기본, 새 판 시작은 따로 둠 */
function goSave(){
  var s=state==='menu'&&MODE==='inf'&&!NET.on?svSaved():null,g=$('go');$('newr').hidden=!s;
  /* 단추 글자는 짧게 두고(좁은 화면에서 줄바꿈 방지) 구역 번호는 부제와 접근성 이름으로 알림 */
  if(s){setL('go','이어하기');g.setAttribute('aria-label','구역 '+s.d+'부터 이어하기')}
  else{g.removeAttribute('aria-label');if(state==='menu'&&!(NET.on&&!NET.host))setL('go','게임 시작')}
  return s;
}
function setMode(m){
  MODE=m==='inf'?'inf':'arc';try{localStorage.setItem('ss_mode',MODE)}catch(e){}document.body.setAttribute('data-mode',MODE);$('optA').hidden=MODE!=='arc';
  var rs=document.querySelectorAll('.mode'),q,i;for(q=0;q<rs.length;q++){i=rs[q].querySelector('input');i.checked=i.value===MODE;rs[q].classList.toggle('on',i.checked)}menuText();
}
/* 무한 맵을 끝내고 아케이드 전장으로 되돌림 */
function arcWorld(){if(SV||MDEF.gen){SV=false;kitReset();loadMap(MAPS[MAPI]);buildWorld();loadBest();arcLight()}document.body.setAttribute('data-sv','0')}
function toMenu(){if(NET.on&&NET.host&&state!=='menu')netSend({k:'o',c:'방장이 판을 종료'});bank();arcWorld();reset();flow();state='menu';cap=null;closeSheet(1);$('pk').hidden=true;$('inv').hidden=true;$('smap').hidden=true;bossVis(0);st('wtm','display','none');$('tip').textContent='';showOv('title');$('go').focus()}
function start(res){ /* res===true: 딥 섹터의 저장된 구역부터 이어하기 */
  if(GLL)return; /* 화면 연결이 끊긴 동안은 시작하지 않음 */
  if(NET.on&&!NET.host){note('방장이 시작하면 자동으로 합류');return}
  NET.guest=false;
  initAudio();
  if(AC&&AC.state==='suspended'){try{AC.resume()}catch(e){}}
  bank();cap=null;closeSheet(1);
  var sv=res===true&&MODE==='inf'&&!NET.on?svSaved():null,svBad=0;
  if(MODE==='inf'&&!NET.on){
    if(sv)try{svResume(sv)}catch(e){svBad=1;svForget();sv=null} /* 손상된 저장은 버리고 새 판으로 */
    if(!sv)svStart();
  }else{arcWorld();reset()}
  NET.rev=NET.on?1+Object.keys(NET.names).length:0; /* 멀티: 공용 재투입 횟수 */
  document.body.setAttribute('data-sv',SV?'1':'0');$('wvl').textContent=SV?'구역':'웨이브';setI('wvi',SV?'zone':'wave');$('alr').hidden=!SV;_sv.alv=-1;P.cr=0;setCr();
  state='play';$('ov').hidden=true;$('rst').hidden=true;$('pk').hidden=true;$('inv').hidden=true;$('smap').hidden=true;firing=false;K={};acc=0;sUi('start');
  gunWarmAll();
  if(svBad)note('저장된 진행을 불러오지 못해 새 판으로 시작');else if(sv)note('구역 '+Z.d+'부터 이어하기 · '+ST.rs+'회째');
  var sw0=SV?1:+$('sw').value||1,o=META.own,q; /* 상위 웨이브 시작 시 보급 */
  ST.sw=sw0;
  if(!SV){
    if(sw0>1){wave=sw0-1;P.rs[0]=72+sw0*8;P.rs[1]=18+sw0;P.rs[2]=15+(sw0>>1);P.rs[3]=Math.min(9,2+(sw0/5|0));P.am[3]=1;P.sh=Math.min(120,40+sw0*3);
      for(q=0;q<Math.min(5,1+(sw0/8|0));q++)addDrone();for(q=2;q<=sw0;q++)if(INTRO[q])seen[INTRO[q]]=1}
    /* 해금 효과 */
    if(o.shield)P.sh=Math.max(P.sh,40);if(o.gren){PK.grx+=2;P.gr+=2}if(o.rocket){P.am[3]=1;P.rs[3]=Math.max(P.rs[3],2)}if(o.drone)addDrone();
  }
  var tk=SV?'ss_tut_inf':'ss_tut',seenT=false,tc=document.body.classList.contains('touch');try{seenT=!!localStorage.getItem(tk)}catch(e){}
  tipOn=!seenT;tipK=tk;tipI=-1;tipT=1.2;$('tip').textContent='';
  TIPS=SV?(tc?['왼쪽 화면으로 이동, 오른쪽 화면으로 조준','적은 분대로 초소를 지킴. 총성을 들으면 가까운 분대부터 확인하러 옴','웅크림 버튼으로 낮은 엄폐물 뒤에 숨기. 발각 전 공격은 기습 피해','적은 엄폐하며 번갈아 사격. 화면 가장자리가 어두워지면 제압당하는 중','줍거나 열 수 있는 것 앞에서 사용 버튼 표시. 가방 버튼으로 무기와 모듈 정리','장전 · 폭탄 · 근접 · 구급 버튼은 쓸 수 있을 때만 표시','구역의 적을 모두 처치하면 출구 통로 개방']
      :['WASD 이동, 화면을 클릭해 마우스 조준','적은 분대로 초소를 지킴. 총성을 들으면 가까운 분대부터 확인하러 옴','C를 누르는 동안 웅크리기. 낮은 엄폐물에 가려지고 발각 전 공격은 기습 피해','적은 엄폐하며 번갈아 사격. 화면 가장자리가 어두워지면 제압당하는 중','E 줍기와 상호작용, I 가방, H 구급상자','구역의 적을 모두 처치하면 출구 통로 개방'])
    :tc?['왼쪽 화면을 드래그해 이동','오른쪽 화면을 드래그해 조준','사격 버튼을 누른 채 드래그하면 조준 유지','장전 · 폭탄 · 보조 · 근접 버튼은 쓸 수 있을 때만 표시','점프로 낮은 상자에 오르고, 대시로 위험에서 이탈']
    :['WASD로 이동, 화면을 클릭해 마우스 조준','좌클릭 사격 · 우클릭 정조준 · R 재장전','Space 점프 · 왼쪽 Shift 대시 · G 수류탄','X 보조 사격 · V 근접 공격 · 1~6 무기 교체','P 또는 Esc로 일시정지와 설정'];
  try{cv.focus()}catch(e){}
  if(!SV&&o.perk)openPick();else relock();
}
/* 런 종료 정산: 스프링클 적립과 기록 저장 */
function bank(){
  if(!ST||ST.banked||ST.t===undefined||ST.t<3)return 0;
  ST.banked=true;var earn=Math.max(0,kills+wave*5+ST.boss*30+ST.bonus-(ST.bk||0)),sv; /* 이어하기 전에 이미 적립한 몫은 뺌 */
  META.cur+=earn;saveMeta();
  if(SV&&ST.own&&state!=='dead'&&(sv=svSaved())){sv.bk=(ST.bk||0)+earn;lsSet(SVK,sv)}
  var runs=lsGet('ss_runs',[]);runs.unshift({m:SV?MODN.inf:MDEF.name,w:wave,k:kills,t:Math.round(ST.t),a:ST.shots?Math.round(ST.hits/ST.shots*100):0,c:ST.cause||'중단',p:ST.perks.length});
  lsSet('ss_runs',runs.slice(0,30));drawShop();drawLog();return earn;
}
function fmtT(t){return (t/60|0)+'분 '+(t%60|0)+'초'}
function over(){
  if(NET.on&&NET.host)netSend({k:'o',c:ST.cause});
  state='dead';firing=false;rmb=false;adsT=false;adsA=0;setAim();K={};joyId=lookId=null;$('joy').style.display='none';
  try{if(document.exitPointerLock)document.exitPointerLock()}catch(e){}
  $('pk').hidden=true;$('inv').hidden=true;$('smap').hidden=true;closeSheet(1);
  if(SV&&ST.own)svForget(); /* 판이 끝나면 저장도 끝 */
  var bi=bestInf(),sc=SV?Z.d:kills,nb=sc>(SV?bi:best);
  if(nb){if(SV){bi=sc;try{localStorage.setItem('ss_best_sec',sc)}catch(e){}}else{best=kills;try{localStorage.setItem(BKEY,best)}catch(e){}}}
  var earn=bank(),top='없음',tv=0,k2;for(k2 in ST.kw)if(ST.kw[k2]>tv){tv=ST.kw[k2];top=k2}
  var rows=(SV?[['도달 구역',Z.d,'zone'],['처치',kills,'kill'],['최고 구역',bi,'rank']]:[['처치',kills,'kill'],['웨이브',wave,'wave'],['최고 기록',best,'rank']]).concat([['생존 시간',fmtT(ST.t),'time'],['명중률',ST.shots?Math.round(ST.hits/ST.shots*100)+'%':'-','aim'],['헤드샷',ST.heads,'head'],
    [SV?'증강 모듈':'강화',ST.perks.length,'chip'],['최다 처치',top+(tv?' '+tv:''),'fight'],['사망 원인',ST.cause,'cause'],['획득 스프링클','+'+earn,'coin']],SV&&ST.rs?[['이어하기',ST.rs+'회','restart']]:[]),rs=$('res'),nums=[];
  rs.textContent='';rows.forEach(function(r,n){var d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.innerHTML=ic(r[2]);t.appendChild(document.createTextNode(r[0]));v.textContent=r[1];d.style.setProperty('--i',n);d.appendChild(t);d.appendChild(v);rs.appendChild(d);
    if(typeof r[1]==='number'&&r[1]>1)nums.push([v,r[1]])});
  /* 숫자는 0에서 올라가며 표시 */
  if(!RM&&nums.length){var t0=performance.now();(function up(){var k=Math.min(1,(performance.now()-t0)/700),e2=1-Math.pow(1-k,3);nums.forEach(function(a){a[0].textContent=Math.round(a[1]*e2)});if(k<1&&state==='dead')requestAnimationFrame(up);else nums.forEach(function(a){a[0].textContent=a[1]})})()}
  bossVis(0);$('tip').textContent='';st('wtm','display','none');
  showOv('dead');$('ttl').textContent='전투 종료';$('subt').textContent=nb?'최고 기록 갱신':SV?MDEF.name+'에서 쓰러짐':'다음 도전 대기';
  /* 순위 등록: 혼자 한 판만. 아케이드는 웨이브 1에서 시작한 판 */
  if(CFG.name&&(SV||ST.sw===1)&&!NET.on&&window.fetch)fetch('api/scores',{method:'POST',body:JSON.stringify({name:CFG.name,map:SV?'sector':MDEF.id,wave:SV?Z.d:wave,kills:kills})}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.rank)$('subt').textContent+=' · 순위 '+j.rank+'위'}).catch(function(){});
  netList();$('msg').textContent='';$('note').textContent='';
  hud();$('go').focus();
}
$('go').addEventListener('click',function(){goFull();if(state==='pause')resume();else start(state==='menu')});
$('newr').addEventListener('click',function(){goFull();start()});
$('rst').addEventListener('click',start);
$('gllr').addEventListener('click',function(){location.reload()});
/* 메뉴 패널: 오른쪽 시트에 하나씩 표시. Esc나 닫기 버튼으로 닫고, 열었던 버튼으로 초점 복귀 */
var shB=null;
function closeSheet(quiet){
  var bs=document.querySelectorAll('.t'),ps=document.querySelectorAll('.pn'),q,was=!$('sheet').hidden;
  for(q=0;q<bs.length;q++)bs[q].setAttribute('aria-expanded','false');for(q=0;q<ps.length;q++)ps[q].hidden=true;$('sheet').hidden=true;cap=null;
  if(was&&!quiet){sUi('close');if(shB)shB.focus()}shB=null;
}
function openSheet(b){
  var id=b.getAttribute('data-p'),p=$(id);closeSheet(1);shB=b;b.setAttribute('aria-expanded','true');p.hidden=false;$('shtt').textContent=p.getAttribute('data-n');$('shi').innerHTML=ic(p.getAttribute('data-i'));$('sheet').hidden=false;$('sheet').scrollTop=0;sUi('open');
  if(id==='rankP'){$('rkm').value=MODE==='inf'?'sector':MDEF.id;drawRank()}if(id==='shop')drawShop();if(id==='logP')drawLog();$('sht').focus();
}
(function(){
  Array.prototype.forEach.call(document.querySelectorAll('.t'),function(b){b.addEventListener('click',function(){if(b.getAttribute('aria-expanded')==='true')closeSheet();else openSheet(b)})});
  $('shx').addEventListener('click',function(){closeSheet()});
  addEventListener('keydown',function(e){if(e.code==='Escape'&&!$('sheet').hidden&&!cap&&state!=='play'){e.preventDefault();closeSheet()}});
  Array.prototype.forEach.call(document.querySelectorAll('.mode input'),function(i){i.addEventListener('change',function(){if(i.checked)setMode(i.value)})});
  $('home').addEventListener('click',toMenu);
  /* UI 음: 마우스로 올렸을 때와 눌렀을 때 */
  document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('button,.mode');if(t&&e.pointerType==='mouse'&&!t.classList.contains('tb')&&state!=='play')sUi('hover')});
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('button,.mode');if(t&&!t.classList.contains('tb')&&t.id!=='go'&&t.id!=='rst'&&t.id!=='newr')sUi('click')});
})();
/* 해금 */
var SHOP=[['flame','화염방사기','5번 무기 · 근거리 지속 화염과 화상',200,'w-energy'],['rail','레일건','6번 무기 · 모든 적을 관통',350,'w-energy'],['perk','시작 강화','시작할 때 강화 1개 선택',150,'chip'],
  ['drone','시작 드론','드론 1기와 함께 시작',200,'drone'],['shield','시작 방어막','방어막 40으로 시작',120,'sh'],['gren','수류탄 주머니','수류탄 2개 추가 보유',80,'gren'],['rocket','시작 로켓','로켓 3발과 함께 시작',150,'w-launcher']];
function drawShop(){
  var box=$('shopl');if(!box)return;box.textContent='';$('cur').textContent=META.cur;
  SHOP.forEach(function(it){
    var own=!!META.own[it[0]],can=META.cur>=it[3],b=document.createElement('button'),l=document.createElement('span'),n=document.createElement('b'),d=document.createElement('span'),c=document.createElement('i');
    b.type='button';b.className='sh'+(own?' own':'');n.textContent=it[1];d.textContent=it[2];l.appendChild(n);l.appendChild(d);b.insertAdjacentHTML('beforeend',ic(it[4],'shi'));
    c.textContent=own?'보유 중':it[3]+' 스프링클';b.appendChild(l);b.appendChild(c);
    if(own||!can)b.setAttribute('aria-disabled','true');
    b.setAttribute('aria-label',it[1]+', '+it[2]+', '+(own?'보유 중':it[3]+' 스프링클'+(can?'':', 부족')));
    b.addEventListener('click',function(){if(META.own[it[0]]||META.cur<it[3])return;META.cur-=it[3];META.own[it[0]]=1;saveMeta();sPick('sd');drawShop();
      var f=$('shopl').querySelectorAll('.sh')[SHOP.indexOf(it)];if(f)f.focus()});
    box.appendChild(b)});
}
/* 순위: 서버에서 고른 전장(또는 무한 맵)의 상위 20개 */
function drawRank(){
  var t=$('rkt'),m=$('rks'),id=$('rkm').value,inf=id==='sector',nm=$('rkm').options[$('rkm').selectedIndex].textContent,
      how=inf?'설정에서 이름을 정하면 '+MODN.inf+' 기록이 등록됩니다.':'설정에서 이름을 정하면 웨이브 1에서 시작한 판이 등록됩니다.';
  t.textContent='';m.textContent=nm+' 순위 불러오는 중';
  if(!window.fetch){m.textContent='순위 서버에 연결할 수 없습니다.';return}
  fetch('api/scores?map='+id).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
    if(!j.scores.length){m.textContent=nm+'에 등록된 기록이 없습니다. '+how;return}
    m.textContent=nm+' 상위 '+j.scores.length+'개. '+how;
    var hr=t.insertRow();['순위','이름',inf?'구역':'웨이브','처치'].forEach(function(h){var th=document.createElement('th');th.scope='col';th.textContent=h;hr.appendChild(th)});
    j.scores.forEach(function(s,n){var tr=t.insertRow();[n+1,s.name,s.wave,s.kills].forEach(function(v){tr.insertCell().textContent=v})});
  }).catch(function(){m.textContent='순위 서버에 연결할 수 없습니다.'});
}
(function(){var s=$('rkm'),o;MAPS.forEach(function(mp){o=document.createElement('option');o.value=mp.id;o.textContent=mp.name;s.appendChild(o)});o=document.createElement('option');o.value='sector';o.textContent=MODN.inf;s.appendChild(o);s.addEventListener('change',drawRank)})();
/* 기록: 최근 30판과 요약 */
function drawLog(){
  var t=$('logt');if(!t)return;var runs=lsGet('ss_runs',[]),pc=lsGet('ss_perk',{}),q;t.textContent='';
  if(!runs.length){$('logs').textContent='기록 없음';return}
  var aw=0,cs={},tc='',tn=0,k;runs.forEach(function(r){aw+=r.w;cs[r.c]=(cs[r.c]||0)+1});for(k in cs)if(cs[k]>tn){tn=cs[k];tc=k}
  var pk=Object.keys(pc).sort(function(a,b){return pc[b]-pc[a]}).slice(0,3).map(function(n){return n+' '+pc[n]+'회'}).join(', ');
  $('logs').textContent='최근 '+runs.length+'판 · 평균 웨이브 '+(aw/runs.length).toFixed(1)+' · 최다 사망 원인 '+tc+(pk?' · 자주 고른 강화: '+pk:'');
  var hr=t.insertRow();['맵','웨이브','처치','시간','명중률','사망 원인'].forEach(function(h){var th=document.createElement('th');th.scope='col';th.textContent=h;hr.appendChild(th)});
  runs.forEach(function(r){var tr=t.insertRow();[r.m,r.w,r.k,fmtT(r.t),r.a+'%',r.c].forEach(function(v){tr.insertCell().textContent=v})});
}
$('logc').addEventListener('click',function(){lsSet('ss_runs',[]);lsSet('ss_perk',{});drawLog()});
/* 전장 선택: 새로고침 없이 바로 교체 */
(function(){
  var sel=$('mp');MAPS.forEach(function(m,n){var o=document.createElement('option');o.value=n;o.textContent=m.name;sel.appendChild(o)});
  sel.value=MAPI;sel.addEventListener('change',function(){setArcMap(+sel.value);menuText()});
})();
/* 설정 */
/* 조작 버튼 크기: 설정값에 화면 높이에 따른 자동 축소를 곱함. 낮은 화면에서 버튼 묶음이 HUD를 덮지 않게 함 */
function setBs(){var w=innerWidth,h=innerHeight,a=document.body.classList.contains('touch')?Math.max(.7,Math.min(1,w>h?(h-150)/240:(h-410)/352)):1;document.documentElement.style.setProperty('--bs',CFG.bsz*a)}
addEventListener('resize',setBs);
/* 터치 기기는 게임을 시작할 때 전체 화면으로 전환: 주소창만큼 줄어든 높이를 되찾음. 실패해도 그대로 진행 */
function goFull(){
  if(!CFG.fs||!document.body.classList.contains('touch')||document.fullscreenElement)return;
  var el=document.documentElement,f=el.requestFullscreen||el.webkitRequestFullscreen;if(!f)return;
  try{var r=f.call(el,{navigationUI:'hide'});if(r&&r.catch)r.catch(function(){})}catch(e){}
}
function applyCfg(){
  if(MG)MG.gain.value=snd?.9*CFG.vol:0;
  setBs();
  st('fps','display',CFG.fps?'block':'none');st('mm','display',CFG.mini?'block':'none');
  if(!CFG.dyn&&rsc!==1){rsc=1;applyRes()}
}
(function(){
  function bind(id,key,num){var e=$(id);if(e.type==='checkbox')e.checked=CFG[key];else e.value=CFG[key];
    e.addEventListener(e.type==='range'?'input':'change',function(){CFG[key]=e.type==='checkbox'?e.checked:num?+e.value:e.value;saveCfg();applyCfg();out()})}
  function out(){$('sensv').textContent=CFG.sens.toFixed(1)+'배';$('volv').textContent=Math.round(CFG.vol*100)+'%';$('bszv').textContent=Math.round(CFG.bsz*100)+'%';$('shkv').textContent=Math.round(CFG.shk*100)+'%';$('flsv').textContent=Math.round(CFG.fls*100)+'%'}
  bind('sens','sens',1);bind('vol','vol',1);bind('cap','cap',1);bind('diff','diff',1);bind('fpsc','fps');bind('dync','dyn');bind('minic','mini');bind('bsz','bsz',1);bind('autoc','auto');bind('fsc','fs');bind('tbac','tba');bind('shk','shk',1);bind('fls','fls',1);bind('hl','hl',1);bind('pname','name');$('pname').addEventListener('change',function(){$('nname').value=CFG.name});out();applyCfg();
})();
function setShd(v){SHD=v;sun.castShadow=v;var b=$('shd');b.setAttribute('aria-pressed',v);b.textContent=v?'그림자 켬':'그림자 끔';try{localStorage.setItem('botarena3d_shadow',v?'1':'0')}catch(e){}}
$('shd').addEventListener('click',function(){setShd(!SHD)});setShd(SHD);
function setHQ(v){
  if(v&&!PP){PP=mkPost();if(PP)PP.size(innerWidth,Math.max(1,innerHeight));else v=false}
  HQ=v;for(var q=0;q<HQM.length;q++){HQM[q][0].bumpMap=v?HQM[q][1]:null;if(HQM[q][2])HQM[q][0].envMap=v?ENV:null;HQM[q][0].needsUpdate=true}
  var b=$('hq');b.setAttribute('aria-pressed',v);b.textContent=v?'고급 효과 켬':'고급 효과 끔';try{localStorage.setItem('botarena3d_hq',v?'1':'0')}catch(e){}
}
$('hq').addEventListener('click',function(){setHQ(!HQ)});setHQ(HQ);
$('kbtn').addEventListener('click',function(){var k=$('keys'),open=k.hidden;k.hidden=!open;cap=null;this.setAttribute('aria-expanded',open);if(open)drawKeys()});
$('kdef').addEventListener('click',function(){for(var a in DEF)BIND[a]=DEF[a];cap=null;saveB();drawKeys()});
$('snd').addEventListener('click',function(){
  snd=!snd;this.setAttribute('aria-pressed',snd);this.textContent=snd?'소리 켬':'소리 끔';if(MG)MG.gain.value=snd?.9*CFG.vol:0;
});
var _st='',lt=0,acc=0,ALPHA=1,STEP=1/60,fdt=.016,IX=0,IY=0,IZ=0,lastSh=0,
    pf={n:0,sum:0,mn:1e9,bad:0,t:0,ref:16.7,up:4,bk:1,trial:false};
/* 0.5초 단위 프레임 통계. 목표 프레임 시간을 넘기면 렌더 해상도를 낮추고, 여유가 이어지면 다시 올림 */
function perfTick(raw){
  if(raw>250||raw<=0){pf.bad=1;return}
  pf.n++;pf.sum+=raw;if(raw<pf.mn)pf.mn=raw;pf.t+=raw;
  if(pf.t<500)return;
  var am=pf.sum/pf.n,bad=pf.bad,mn=pf.mn;
  pf.n=0;pf.sum=0;pf.mn=1e9;pf.t=0;pf.bad=0;
  if(CFG.fps)$('fps').textContent=Math.round(1000/am)+' FPS · '+am.toFixed(1)+'ms · 해상도 '+Math.round(rsc*100)+'%';
  if(bad||!CFG.dyn||state!=='play')return;
  if(mn<12)pf.ref=Math.min(pf.ref,Math.max(6.9,mn)); /* 고주사율 화면 감지 */
  var target=Math.max(pf.ref,CFG.cap?1000/CFG.cap:0);
  if(am>target*1.18){
    if(pf.trial)pf.bk=Math.min(16,pf.bk*2); /* 올리자마자 떨어졌으면 재시도 간격을 늘림 */
    pf.trial=false;pf.up=4*pf.bk;
    if(rsc>.5){rsc=Math.max(.5,+(rsc-.1).toFixed(2));applyRes()}
  }else{
    pf.up-=.5;if(pf.trial&&pf.up<=4*pf.bk-1.5)pf.trial=false;
    if(pf.up<=0&&rsc<1){rsc=Math.min(1,+(rsc+.1).toFixed(2));applyRes();pf.trial=true;pf.up=4*pf.bk}
  }
}
function frame(t){
  requestAnimationFrame(frame);
  var raw=t-lt;
  if(CFG.cap&&raw<1000/CFG.cap-1.5)return; /* 프레임 제한 */
  lt=t;perfTick(raw);
  var dt=Math.min(.1,raw/1000||0),n=0,slo;fdt=dt;tNow=t/1000;
  if(state!==_st){_st=state;document.body.setAttribute('data-st',state)}ambMix();
  if(state==='play'){
    acc+=dt;
    while(acc>=STEP-1e-6&&n<6&&state==='play'){savePrev();slo=bulletT>0?.3:1;if(bulletT>0)bulletT-=STEP;update(STEP*slo);acc-=STEP;n++}
    if(n===6&&acc>STEP)acc=0; /* 10fps 미만에서는 게임 시간을 늦춤 */
    ALPHA=Math.max(0,Math.min(1,acc/STEP));
    if(state==='play'){hud();padCtx(dt)}
  }
  netFrame(dt);ambTick(dt);
  if(state!=='pause'&&state!=='pick'&&state!=='inv'&&state!=='map')fx(dt*(bulletT>0?.3:1));
  sync();
  if(GLL)return; /* 화면 연결이 끊긴 동안은 그리지 않음 */
  if(SHD&&t-lastSh>=15.5){renderer.shadowMap.needsUpdate=true;lastSh=t}
  if(HQ&&PP)renderPost();
  else{renderer.setRenderTarget(null);renderer.clear();renderer.render(scene,cam);renderer.clearDepth();renderer.render(gScene,gCam)}
}
reset();flow();setMode(MODE);showOv('title');requestAnimationFrame(frame);
})();
