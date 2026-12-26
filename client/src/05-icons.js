/* ================= 아이콘 ================= */
/* 24×24 선 아이콘. 글자만으로는 구분이 느린 수치와 버튼에 붙인다. 시작할 때 <symbol> 묶음으로 문서에 넣고 <use>로 참조.
   data-ic="이름"이 붙은 요소는 아이콘 + 글자(.tl)로 바뀐다. 아이콘은 장식이므로 보조 기술에는 숨기고 글자를 그대로 둔다 */
var ICO={
  hp:'<path d="M12 20s-7-4.600-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.400-7 10-7 10z"/>',
  sh:'<path d="M12 3l7 3v6c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z"/>',
  ammo:'<path d="M6 21V11c0-3 1-5 2-6 1 1 2 3 2 6v10zM14 21V11c0-3 1-5 2-6 1 1 2 3 2 6v10zM6 17h4M14 17h4"/>',
  gren:'<circle cx="11" cy="14" r="6"/><path d="M9 8V5h4v3M13 6h4l1 3"/>',
  med:'<rect x="4" y="7" width="16" height="12" rx="2"/><path d="M9 7V5h6v2M12 10v6M9 13h6"/>',
  plate:'<path d="M7 4h10l2 5-2 11H7L5 9z"/><path d="M9 9h6M9 13h6"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3M13.500 9.500l2 2"/>',
  scrap:'<path d="M12 3l7.800 4.500v9L12 21l-7.800-4.500v-9z"/><circle cx="12" cy="12" r="3"/>',
  zone:'<path d="M4 20V6l8-3 8 3v14M2 20h20"/><path d="M9 20v-8h6v8"/>',
  wave:'<path d="M3 9c3-3.500 5-3.500 8 0s5 3.500 10 0M3 16c3-3.500 5-3.500 8 0s5 3.500 10 0"/>',
  kill:'<path d="M12 3a8 8 0 0 0-5 14.200V20h10v-2.800A8 8 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.500"/><circle cx="15" cy="11" r="1.500"/><path d="M10 20v-2M14 20v-2"/>',
  eye:'<path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><path d="M4 4l16 16"/>',
  alert:'<path d="M12 3l10 17H2z"/><path d="M12 10v5M12 17.500v.500"/>',
  fight:'<path d="M5 4l14 14M19 4L5 18M4 15l3 3M17 18l3-3"/>',
  bag:'<path d="M6 8h12l1.500 12h-15z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',obj:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',term:'<path d="M4 5h16v11H4zM9 20h6M12 16v4M7 9l3 2-3 2M12 13h4"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  reload:'<path d="M20 12a8 8 0 1 1-2.300-5.700M20 4v5h-5"/>',
  swap:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  aim:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
  jump:'<path d="M12 19V6M6 12l6-6 6 6M5 21h14"/>',
  dash:'<path d="M13 5l7 7-7 7M4 12h15M4 7h5M4 17h5"/>',
  melee:'<path d="M4 20l5-5M8 16L19 5l1 4-9 9zM6 14l4 4"/>',
  use:'<path d="M12 3v10M8 9l4 4 4-4M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>',
  crouch:'<circle cx="14" cy="6" r="2"/><path d="M14 9l-4 4 4 3v4M10 13l-4 1M6 20h4"/>',
  alt:'<path d="M12 3v5M12 16v5M3 12h5M16 12h5"/><circle cx="12" cy="12" r="2.500"/>',
  fire:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.500"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
  home:'<path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10"/>',
  restart:'<path d="M4 12a8 8 0 1 0 2.300-5.700M4 4v5h5"/>',
  net:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.500"/><path d="M2 20c0-3.500 2.700-6 6-6s6 2.500 6 6M15 14c3 0 6 2 6 5.500"/>',
  unlock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.500-2"/>',
  log:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.010M4 12h.010M4 18h.010"/>',
  rank:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8"/>',
  set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  help:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.010M11 10h.010M15 10h.010M7 14h10"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  boss:'<path d="M4 8l4 3 4-6 4 6 4-3-2 10H6z"/><path d="M6 21h12"/>',
  shop:'<path d="M3 4h3l2 11h10l2-8H7"/><circle cx="9" cy="19" r="1.500"/><circle cx="17" cy="19" r="1.500"/>',
  supply:'<path d="M3 8l9-4 9 4v9l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v9"/>',
  elite:'<path d="M12 3l2.700 5.800 6.300.800-4.600 4.400 1.200 6.300L12 17.300l-5.600 3 1.200-6.300L3 9.600l6.300-.800z"/>',
  time:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  head:'<circle cx="12" cy="10" r="6"/><path d="M12 6v8M8 10h8M7 21c1-2.500 3-4 5-4s4 1.500 5 4"/>',
  coin:'<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-35 12 12)"/><path d="M5 5l1.500 1.500M18 18l1.500 1.500"/>',
  drone:'<rect x="8" y="9" width="8" height="6" rx="1.500"/><path d="M8 11H4M16 11h4M2 8h5M17 8h5M10 15v2M14 15v2"/>',
  pw:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  door:'<path d="M5 21V4h10v17M3 21h18M15 6l4 1v14"/><path d="M11 12v2"/>',
  cause:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16v.500"/>',
  /* 화기 종류 */
  'w-rifle':'<path d="M2 10h14V8h2v2h4v2h-5l-1 2h-4l-1.500 4h-3l1.500-4H6l-2 4H2z"/>',
  'w-smg':'<path d="M3 9h13V8h2v1h3v3h-6v2h-2l-.500 5h-3l.500-5H7l-1 3H3z"/>',
  'w-sg':'<path d="M2 10h20v2H12l-1 2H7l-2 4H2zM13 14.500h6"/>',
  'w-snp':'<path d="M1 12h22M5 12l-3 5M8 9h8v3M10 12l-1 4h3l1-4"/>',
  'w-pistol':'<path d="M4 7h15v4h-8l-1 2H8l-1 7H3l2-7H4z"/>',
  'w-launcher':'<path d="M2 9h15l4-2v8l-4-2H2zM7 13l-1 5h3l1-5"/>',
  'w-energy':'<path d="M3 9h12v6H3zM15 11h6M15 13h4M7 15l-1 4h3l1-4M10 10l-2 2h3l-2 2"/>',
  'w-bow':'<path d="M5 3c8 3 8 15 0 18M5 3v18M4 12h17M17 9l4 3-4 3"/>',
  'w-axe':'<path d="M9 21 15 5M13 3l5 2c2 3 2 6-1 9l-4-3zM13 3l-4 2 2 3"/>',
  kit:'<path d="M4 9h16v10H4zM9 9V6h6v3M12 12v4M10 14h4"/>',
  /* 탄종 */
  'a-p':'<path d="M9 20V11a3 3 0 0 1 6 0v9zM9 16h6"/>',
  'a-r':'<path d="M10 21V11c0-3 1-6 2-8 1 2 2 5 2 8v10zM10 17h4"/>',
  'a-s':'<path d="M8 4h8v16H8zM8 15h8M8 18h8"/>',
  'a-h':'<path d="M8 21V10c0-3 2-6 4-7 2 1 4 4 4 7v11zM8 16h8M8 18.500h8"/>',
  'a-b':'<path d="M4 20L18 6M18 6h-5M18 6v5M4 20l1-4M4 20l4-1"/>',
  'a-x':'<path d="M8 21v-9a4 4 0 0 1 8 0v9zM8 17h8M12 8V4"/>',
  'a-e':'<rect x="7" y="5" width="10" height="16" rx="2"/><path d="M10 3h4M13 9l-3 4h4l-3 4"/>'},
  /* 무기 번호 → 화기 종류 아이콘 */
  WIC=['rifle','sg','snp','launcher','energy','energy','smg','rifle','bow','pistol','pistol','launcher','energy','rifle','rifle','snp','smg','sg','pistol','pistol','snp','pistol','sg','bow','energy','axe'];
function ic(n,cls){return '<svg class="ic'+(cls?' '+cls:'')+'" aria-hidden="true" focusable="false"><use href="#i-'+n+'"/></svg>'}
/* 아이콘 + 글자로 된 요소의 글자만 바꿈 */
function setL(id,t){var e=$(id),l=e.querySelector('.tl');if(l){if(l.textContent!==t)l.textContent=t}else e.textContent=t}
(function(){
  var s='<svg class="spr" aria-hidden="true" focusable="false"><defs>',k,l,q,e;
  for(k in ICO)s+='<symbol id="i-'+k+'" viewBox="0 0 24 24">'+ICO[k].replace(/(\d)\.(\d)00\b/g,'$1.$2').replace(/\.010/g,'.01')+'</symbol>';
  document.body.insertAdjacentHTML('afterbegin',s+'</defs></svg>');
  l=document.querySelectorAll('[data-ic]');
  for(q=0;q<l.length;q++){e=l[q];k=e.getAttribute('data-ic');e.innerHTML=ic(k)+(e.textContent.trim()?'<span class="tl">'+e.textContent.trim()+'</span>':'')}
})();
