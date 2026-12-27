// 헤드리스 스모크 테스트: 서버를 띄우고 실제 브라우저로 게임을 몇 초씩 돌려, 문법 검사와 단위 테스트가 잡지 못하는 실행 중 예외를 찾습니다.
// 실행: npm run smoke  (크롬 경로를 직접 지정하려면 CHROME_PATH=/path/to/chrome)
// 게임 코드는 즉시 실행 함수 하나라 밖에서 안을 볼 수 없습니다. 여기서만 game.js 응답 끝에 평가 함수(window.__ev)를 끼워 넣어 내부 상태를 읽습니다.
// 서버와 배포본에는 이 함수가 없습니다.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const VER = JSON.parse(readFileSync(ROOT + 'package.json', 'utf8')).version;
const PORT = 8600 + (process.pid % 300);
const URL0 = `http://127.0.0.1:${PORT}/`;
const WAIT = 20000; // 조건 대기 한도. CI의 소프트웨어 렌더링은 느립니다.
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'];

const fails = [];
let step = '';
function ok(cond, msg) {
  if (cond) console.log('  ✓ ' + msg);
  else { console.log('  ✗ ' + msg); fails.push(step + ': ' + msg); }
}
function head(t) { step = t; console.log('\n' + t); }

function chromePath() {
  const c = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'];
  return c.find((p) => p && existsSync(p)) || null;
}

async function startServer() {
  const env = { ...process.env, PORT: String(PORT), NODE_ENV: 'test' };
  delete env.DATABASE_URL; // 순위는 메모리 저장소로
  const child = spawn(process.execPath, [ROOT + 'server/index.js'], { env, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  child.stdout.on('data', (d) => { log += d; });
  child.stderr.on('data', (d) => { log += d; });
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(URL0 + 'healthz'); if (r.ok) return child; } catch { /* 아직 뜨는 중 */ }
    if (child.exitCode !== null) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  child.kill();
  throw new Error('서버가 뜨지 않음\n' + log);
}

// 페이지 하나: 예외 수집, 평가 함수 주입, 저장소 초기값
async function open(browser, { w, h, touch = false, ls = {} }) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('예외: ' + String(e.stack || e).slice(0, 400)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('콘솔 오류: ' + m.text().slice(0, 300)); });
  await page.route('**/game.js', async (route) => {
    const res = await route.fetch();
    let body = await res.text();
    const at = body.lastIndexOf('})();');
    if (at < 0) throw new Error('game.js 끝을 찾지 못함');
    body = body.slice(0, at) + ';window.__ev=function(c){return eval(c)};\n' + body.slice(at);
    await route.fulfill({ response: res, body });
  });
  await ctx.addInitScript((d) => { try { if (!localStorage.getItem('ss_smoke')) { localStorage.setItem('ss_smoke', '1'); for (const k in d) localStorage.setItem(k, d[k]); } } catch { /* 저장소 없음 */ } },
    { ss_tut: '1', ss_tut_inf: '1', botarena3d_hq: '0', botarena3d_shadow: '0', ...ls });
  await page.goto(URL0);
  await page.waitForFunction(() => typeof window.__ev === 'function', null, { timeout: WAIT });
  const ev = (code) => page.evaluate((c) => window.__ev(c), code);
  const until = (code, t = WAIT) => page.waitForFunction((c) => { try { return !!window.__ev(c); } catch { return false; } }, code, { timeout: t, polling: 100 });
  return { page, ctx, errs, ev, until };
}
const sleep = (page, ms) => page.waitForTimeout(ms);
const GOD = 'P.mhp=1e6;P.hp=1e6;';
const KILL = "(function(){for(var q=bots.length-1;q>=0;q--){var b=bots[q];if(b.die<=0){b.im=0;b.inv=0;KW='스모크 테스트';dmgBot(b,1e7,b.x,b.y+1,b.z,false,1,true)}}})()";

async function blitz(browser) {
  head('블리츠 (데스크톱, 고품질 · 그림자 켬)');
  const { page, ctx, errs, ev, until } = await open(browser, { w: 800, h: 480, ls: { ss_mode: 'arc', botarena3d_hq: '1', botarena3d_shadow: '1' } });
  ok((await page.textContent('#ver')) === 'v' + VER, `타이틀 표시, 버전 v${VER}`);
  ok(!(await page.isDisabled('#go')), 'WebGL 사용 가능');
  await page.click('#go');
  await until("state==='play'");
  await ev(GOD);
  await until('ST.t>1');
  ok(await ev('!SV&&bots.length+pend>0'), '판 시작, 적 배치');
  const s0 = await ev('ST.shots');
  for (let w = 0; w < 6; w++) {
    await ev(`(function(){${GOD}P.am[${w}]=magOf(${w});P.rs[${w}]=30;showGun(${w});nextW=${w};swT=0;P.rel=0;P.cd=0;firing=true})()`);
    await sleep(page, 260);
    await ev('firing=false');
  }
  ok((await ev('ST.shots')) > s0, '기본 화기 6종 사격');
  await ev(`(function(){${GOD}P.gr=3;throwG();dash();jump();altFire();melee()})()`);
  await until('ST.t>4');
  ok((await ev('renderer.info.render.calls')) > 0, '그리기 호출 발생');

  // 화면 연결 끊김 → 복원
  const before = (await page.screenshot()).length;
  await ev("window.__gl=renderer.getContext().getExtension('WEBGL_lose_context');window.__r0=renderer;__gl.loseContext()");
  await until("GLL===1&&state==='pause'");
  ok(!(await page.isHidden('#gll')), '화면 연결 끊김: 일시 정지와 알림');
  await ev('__gl.restoreContext()');
  await until('GLL===0&&renderer!==__r0');
  await page.click('#go');
  await until("state==='play'");
  await ev(GOD);
  await sleep(page, 700);
  const after = (await page.screenshot()).length;
  ok(after > before * 0.5, `복원 뒤 화면이 다시 그려짐 (화면 갈무리 ${Math.round(before / 1024)}KB → ${Math.round(after / 1024)}KB)`);

  await ev("(function(){ST.cause='스모크 테스트';P.hp=0;over()})()");
  await until("state==='dead'");
  ok(!(await page.isHidden('#res')), '결과 화면');
  await page.click('#home');
  await until("state==='menu'");
  ok(errs.length === 0, '예외와 콘솔 오류 0건' + (errs.length ? '\n    ' + errs.slice(0, 5).join('\n    ') : ''));
  await ctx.close();
}

async function deep(browser) {
  head('딥 섹터 (데스크톱)');
  const { page, ctx, errs, ev, until } = await open(browser, { w: 800, h: 480, ls: { ss_mode: 'inf' } });
  await page.click('#go');
  await until("state==='play'");
  await ev(GOD);
  ok(await ev('SV&&Z.d===1&&bots.length>0'), '1구역 생성, 적 배치');
  const nW = await ev('WP.length');
  const s0 = await ev('ST.shots');
  for (let w = 0; w < nW; w++) {
    await ev(`(function(){${GOD}var c=WP[${w}].cat,s=c===1?2:c===2?4:0;INV.sl[s]=${w};INV.bag[WP[${w}].at]=AMX[WP[${w}].at];P.am[${w}]=magOf(${w});showGun(${w});nextW=${w};swT=0;P.rel=0;P.cd=0;adsT=${w % 2 ? 'true' : 'false'};firing=true})()`);
    await sleep(page, 200);
    await ev('(function(){firing=false;P.am[CUR]=Math.max(0,magOf(CUR)-1);reload()})()');
  }
  ok((await ev('ST.shots')) > s0, `화기 ${nW}종 장착 · 사격 · 장전`);

  // 근접 무기: 앞에 세운 적을 휘둘러 맞히고, 내려찍기는 더 크게 들어감
  await ev(`(function(){${GOD}firing=false;adsT=false;INV.sl[3]=25;P.am[25]=1;showGun(25);nextW=25;swT=0;P.cd=0;axK=0;var b=addBot('rifle',[Math.floor(P.x/CS),Math.floor(P.z/CS),0],1,0);b.x=P.x-Math.sin(P.yaw)*1.7;b.z=P.z-Math.cos(P.yaw)*1.7;b.hp=b.mhp=1e4;b.idle=1;window.__ax=b})()`);
  await ev('firing=true');
  await until('__ax.hp<1e4');
  const h1 = await ev('(firing=false,1e4-__ax.hp)');
  await until('axK===0&&P.cd<=0');
  await ev('(function(){__ax.hp=1e4;adsT=true})()');
  await until('__ax.hp<1e4');
  const h2 = await ev('1e4-__ax.hp');
  ok(h1 >= 60 && h2 > h1 * 2, `전투 도끼 휘두르기 ${Math.round(h1)} · 내려찍기 ${Math.round(h2)} 피해`);
  await ev('(function(){__ax.hp=0;killMesh(__ax);bots.splice(bots.indexOf(__ax),1);adsT=false;setAim()})()');

  // 무기 개조: 수치 반영 → 내려놓으면 원래 값 → 다시 주우면 부품 유지 → 키트 선택 화면
  await ev("(function(){INV.sl[0]=0;P.am[0]=10;showGun(0);nextW=0;kitGive(0,{mg:['ext',1],br:['lbr',1]})})()");
  ok(await ev('WP[0].mag===Math.ceil(WP0[0].mag*1.3)&&WP[0].dmg>WP0[0].dmg'), '부품을 달면 탄창과 피해가 바뀜');
  await ev('svDropW(0)');
  ok(await ev("WP[0].mag===WP0[0].mag&&WP[0].dmg===WP0[0].dmg&&LOOT.some(function(l){return l.k==='wp'&&l.wi===0&&l.kit&&l.kit.mg})"), '내려놓은 무기에 부품이 남고 수치는 원래 값으로');
  await ev("svTake(LOOT.filter(function(l){return l.k==='wp'&&l.wi===0})[0])");
  ok(await ev("kitText(0).indexOf('확장 탄창')>=0&&WP[0].mag>WP0[0].mag"), '다시 주우면 부품 유지');
  await ev("(function(){showGun(0);nextW=0;swT=0;svLoot('kitA',P.x,P.y,P.z);kitOpen(LOOT[LOOT.length-1])})()");
  await until("state==='pick'&&document.querySelectorAll('#pkl .pkb').length>0");
  await sleep(page, 520);
  await ev('kitChoose(0)');
  await until("state==='play'");
  ok(await ev("(kitCount(KIT[0])===3||KIT[0].mg[1]===2)&&!LOOT.some(function(l){return l.k==='kitA'})"), '키트 사용: 새 부품 장착 또는 Mk.II 개선, 키트 소모');
  await ev(GOD);

  await ev('modOpen()');
  await until("state==='pick'");
  await sleep(page, 600);
  await ev('mdChoose(0)');
  await until("state==='play'");
  ok((await ev('INV.mods.length')) === 1, '모듈 선택');
  await ev('invOpen()');
  await until("state==='inv'");
  await ev('invClose()');
  await until("state==='play'");
  ok(true, '가방 열고 닫기');

  // 1구역 확보 → 저장 → 북쪽 길의 문으로 다가가면 2구역이 열림
  await ev(KILL);
  await until('Z.clear===1');
  const sv = await page.evaluate(() => JSON.parse(localStorage.getItem('ss_save_inf') || 'null'));
  ok(sv && sv.v === 2 && sv.cl.join() === '1' && sv.inv.mods.length === 1, '1구역 확보, 진행 저장');
  ok((await ev("SEC.s.slice(1).map(function(x){return x.st}).join('')")) === '31010000', '갈림길 두 곳이 열림');
  await ev("(function(){var g=svGates.filter(function(x){return x.id==='lnk'})[0];P.x=g.x-g.dx*4;P.z=g.z-g.dz*4;P.px=undefined})()");
  await until('SEC.cur===2&&Z.d===2&&bots.length>0');
  ok(await ev('MW>60&&svGates.filter(function(x){return x.tg}).length===2'), '월드 교체 없이 2구역 진입');
  await ev(GOD);
  await sleep(page, 1200);

  // 섹터 목표: 발전기 두 기를 돌리면 보스 구역 격벽의 잠금이 풀림
  ok(await ev("SEC.ob.k==='gen'&&SEC.ob.need===2&&obLock(8)"), '1섹터 목표는 발전기 2기, 목표 전에는 보스 격벽 잠김');
  await ev("svObjs.filter(function(o){return o.k==='gen'}).forEach(function(o){obStart(o);o.run=.3})");
  await until('SEC.ob.done===1');
  ok(await ev('!obLock(8)&&SEC.pw===1'), '발전기 가동 뒤 보스 격벽 잠금 해제');
  await ev(GOD);

  // 깊은 전투 구역과 보스 구역을 잠깐씩
  for (const [d, name] of [[28, '28구역 전투'], [24, '24구역 보스'], [30, '30구역 보스'], [42, '42구역 보스']]) {
    await ev(`(function(){${GOD}secJump(${d});${GOD}svNoise(80)})()`);
    const t0 = await ev('ST.t');
    await until(`ST.t>${t0}+2.5`);
    ok(await ev("state==='play'&&bots.length>0&&Z.d===" + d + (d % 6 === 0 ? "&&!!bossB&&Z.kind==='boss'" : '')), name + ' 2.5초 진행');
    await ev(GOD);
  }

  // 하이브가 부른 드론이 벽이나 천장 속에 끼지 않음 (지붕 있는 섹터에서 매번 재현되던 문제)
  await ev(`(function(){${GOD}svWipe();secMake(3,5151,'mach');secMark([1,2,3,6,7]);secEnter(8,null);var g=Z.eg;P.x=g.x+g.dx*6;P.z=g.z+g.dz*6;P.px=undefined;flow();${GOD}})()`);
  ok(await ev("!!bossB&&bossB.tp==='hive'&&!!ZC&&bossB.y<5"), '지붕 있는 섹터의 하이브는 천장 아래에 뜸');
  await ev('bossB.k=1;bossB.t=0;bossB.bm=0');
  await until("bots.some(function(b){return b.tp==='flyer'&&b.die<=0})");
  await sleep(page, 900);
  ok(await ev("bots.every(function(b){return b.die>0||b.boss||BT[b.tp].stat||b.tp==='pylon'||spotOk(b,b.x,b.y,b.z)})"), '하이브가 부른 드론이 벽 속에 끼지 않음');
  await ev(GOD);

  // 새 보스 3종: 3.5초 진행한 뒤 반피로 낮춰 2단계 전환까지 확인
  for (const [sec, tp] of [[2, 'warden'], [4, 'mole'], [6, 'siren']]) {
    await ev(`(function(){${GOD}svWipe();secMake(${sec},6161,'depot');secMark([1,2,3,6,7]);secEnter(8,null);var g=Z.eg;P.x=g.x+g.dx*6;P.z=g.z+g.dz*6;P.px=undefined;flow();${GOD}})()`);
    ok(await ev(`!!bossB&&bossB.tp==='${tp}'`), `${sec}섹터 보스는 ${tp}`);
    const t0 = await ev('ST.t');
    await until(`ST.t>${t0}+3.5`);
    await ev('bossB.hp=bossB.mhp*.45');
    await until('!!bossB&&bossB.p2===1');
    ok(await ev("state==='play'&&bots.every(function(b){return b.die>0||b.boss||BT[b.tp].stat||b.tp==='pylon'||spotOk(b,b.x,b.y,b.z)})"), `${tp} 2단계 전환, 벽 속 개체 없음`);
    await ev(GOD);
  }

  // 함정 · 변이 · 이벤트 방
  await ev(`(function(){${GOD}svWipe();secMake(4,7000,'mach');secMark([1]);SEC.def.stages[1].mut='armor';secEnter(2,null);${GOD}})()`);
  ok(await ev("Z.mut==='armor'&&svObjs.some(function(o){return o.k==='trap'})&&svObjs.some(function(o){return o.k==='evt'})"), '섹터에 함정과 이벤트 단말 배치, 변이 구역 진입');
  await ev("(function(){var o=svObjs.filter(function(o){return o.k==='evt'})[0];o.ev=9;P.hp=50;evtOpen(o)})()");
  await until("state==='pick'&&document.querySelectorAll('#pkl .pkb').length===3");
  await sleep(page, 520);
  await ev('evtChoose(1)');
  await until("state==='play'");
  ok(await ev('P.hp===80&&svObjs.filter(function(o){return o.k==="evt"})[0].used===1'), '이벤트 방: 응급 처치로 체력 +30, 단말은 한 번만');
  await ev(`(function(){${GOD}var o=svObjs.filter(function(o){return o.k==='trap'})[0];window.__tr=o;trapBreak(o);if(o.e==='drop')o.fall=1})()`);
  ok(await ev("__tr.used===1||__tr.e==='drop'||__tr.e==='shock'||__tr.e==='flame'"), '함정 무력화');
  await ev(GOD);

  // 보스 격파 → 승강장 → 다음 섹터
  await ev(`(function(){${GOD}secJump(6)})()`);
  await ev(KILL);
  await until('Z.clear===1');
  await sleep(page, 2600);
  if ((await ev('state')) === 'pick') { await ev('mdSkip()'); await until("state==='play'"); }
  await until("svGates.some(function(g){return g.id==='out'&&g.op>.9})");
  await ev('(function(){var ex=SEC.def.exits[0];P.x=ex.x*CS+7;P.z=(ex.z+1)*CS;P.px=undefined})()');
  await until('SEC.n===2&&Z.d===7&&bots.length>0', 15000);
  ok(true, '보스 격파 뒤 승강장에서 2섹터로 이동');
  await ev(GOD);

  // 새로 고침 → 이어하기
  await page.reload();
  await page.waitForFunction(() => typeof window.__ev === 'function', null, { timeout: WAIT });
  ok((await page.textContent('#go')).trim() === '이어하기' && !(await page.isHidden('#newr')), '새로 고침 뒤 타이틀에 이어하기 표시');
  await page.click('#go');
  await until("state==='play'");
  ok(await ev('SV&&SEC.n===2&&Z.d===7&&ST.rs===1&&INV.mods.length===1'), '저장된 2섹터의 승강장에서 재개');

  // 이전 생성 규칙으로 만든 저장(g 없음): 같은 시드라도 배치가 다르므로 그 섹터의 처음부터, 소지품은 그대로
  await page.reload();
  await page.waitForFunction(() => typeof window.__ev === 'function', null, { timeout: WAIT });
  await page.evaluate(() => {
    const o = JSON.parse(localStorage.getItem('ss_save_inf'));
    delete o.g; o.cl = [1, 2, 3]; o.cur = 3; o.used = [3, 4, 5]; o.hid = ['104']; o.ob = 1; o.d = 9;
    localStorage.setItem('ss_save_inf', JSON.stringify(o));
  });
  await page.reload();
  await page.waitForFunction(() => typeof window.__ev === 'function', null, { timeout: WAIT });
  await page.click('#go');
  await until("state==='play'");
  ok(await ev("SV&&SEC.n===2&&SEC.cur===1&&Z.d===7&&!SEC.ob.done&&INV.mods.length===1&&SEC.s.slice(1).every(function(x){return x.st!==3})&&svObjs.every(function(o){return !o.used})"), '이전 생성 규칙의 저장은 섹터 처음부터, 소지품 유지');
  ok((await page.evaluate(() => JSON.parse(localStorage.getItem('ss_save_inf')).g)) === 3, '이어 간 저장에 생성 규칙 판 기록');
  await ev("(function(){ST.cause='스모크 테스트';P.hp=0;over()})()");
  await until("state==='dead'");
  ok((await page.evaluate(() => localStorage.getItem('ss_save_inf'))) === null, '사망 시 저장 삭제');
  ok(errs.length === 0, '예외와 콘솔 오류 0건' + (errs.length ? '\n    ' + errs.slice(0, 5).join('\n    ') : ''));
  await ctx.close();
}

async function touch(browser) {
  head('터치 (가로 800×360, 딥 섹터)');
  const { page, ctx, errs, ev, until } = await open(browser, { w: 800, h: 360, touch: true, ls: { ss_mode: 'inf' } });
  await page.tap('#go');
  await until("state==='play'");
  await ev(GOD + 'for(var q=0;q<bots.length;q++)bots[q].cd=1e9');
  await sleep(page, 500);
  const vis = () => page.evaluate(() => [...document.querySelectorAll('#pad .tb')].filter((e) => !e.hidden && getComputedStyle(e).display !== 'none').map((e) => e.id));
  let v = await vis();
  ok(v.includes('fire') && v.includes('aim') && v.includes('jmp') && v.includes('dsh') && v.includes('crb') && !v.includes('rel') && !v.includes('medb'), `고정 버튼만 표시 (${v.join(', ')})`);
  const s0 = await ev('ST.shots');
  // 사격 버튼을 0.4초 누름. 탭 한 번은 한 프레임 안에 끝나 발사로 이어지지 않을 수 있음
  const box = await page.locator('#fire').boundingBox();
  const cdp = await ctx.newCDPSession(page);
  const pt = [{ x: box.x + box.width / 2, y: box.y + box.height / 2, id: 1 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt });
  await until(`ST.shots>${s0}`, 5000).catch(() => {});
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  ok((await ev('ST.shots')) > s0, '사격 버튼 누름');
  await until("!document.getElementById('rel').hidden");
  v = await vis();
  ok(v.includes('rel'), '탄을 쓰면 장전 버튼 표시');
  ok(errs.length === 0, '예외와 콘솔 오류 0건' + (errs.length ? '\n    ' + errs.slice(0, 5).join('\n    ') : ''));
  await ctx.close();
}

const exe = chromePath();
if (!exe) { console.error('크롬을 찾지 못함. CHROME_PATH로 경로를 지정하세요.'); process.exit(2); }
const t0 = Date.now();
const server = await startServer();
let browser;
try {
  browser = await chromium.launch({ executablePath: exe, args: ARGS });
  for (const run of [blitz, deep, touch]) {
    try { await run(browser); } catch (e) { console.log('  ✗ 중단: ' + String(e.message || e).split('\n')[0]); fails.push(step + ': ' + String(e.message || e).split('\n')[0]); }
  }
} finally {
  if (browser) await browser.close();
  server.kill();
}
console.log(`\n${fails.length ? '실패 ' + fails.length + '건' : '모두 통과'} · ${((Date.now() - t0) / 1000).toFixed(1)}초`);
if (fails.length) { console.log(fails.map((f) => ' - ' + f).join('\n')); process.exit(1); }
