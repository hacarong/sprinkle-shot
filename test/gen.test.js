import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// 생성기는 브라우저 묶음의 일부라 모듈이 아니다. 함수로 감싸 불러온다.
const src = readFileSync(new URL('../client/src/15-gen.js', import.meta.url), 'utf8');
const { genSector, secCheck, GEN_L, GEN_TPL, GEN_SHP } = new Function(`${src}; return { genSector, secCheck, GEN_L, GEN_TPL, GEN_SHP };`)();
const DV = [[1, 0], [0, 1], [-1, 0], [0, -1]];

// 재현 가능한 난수
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TYPES = [['hall', 'ring', 'cells'], ['hall', 'cells', 'pit', 'cross'], ['hall', 'ring', 'cross'], ['bal', 'pit', 'hall'], ['cells', 'ring', 'hall']];
const HID = [['crack', 'h_arm'], ['vent', 'h_sup'], ['crate', 'h_vault'], ['elock', 'h_lab'], ['holo', 'h_smug'], ['sdoor', 'h_amb']];
function make(seed) {
  return genSector({
    types: TYPES[seed % 5], roof: seed % 2 === 0, rest: seed % 3 ? ['supply', 'shop', 'perk'] : ['supply', 'shop', 'perk', 'supply'],
    hid: [HID[seed % 6], HID[(seed + 2) % 6]].slice(0, 1 + (seed % 2)), cut: seed % 4 === 0,
    dens: { crate: 0.16, barrel: 0.05, bar: 0.1 }, feat: { pod: 2, vent: 2, sentry: 1, mine: 1, box: 0.5 }, rnd: rng(seed),
  });
}

test('섹터 300개: 모든 구역 · 문 · 출구 · 출현 칸 · 기믹 · 곁방이 입구와 이어진다', () => {
  for (let s = 1; s <= 300; s++) {
    const d = make(s);
    assert.ok(d, `시드 ${s}: 생성 실패`);
    assert.deepEqual(secCheck(d), [], `시드 ${s}`);
  }
});

test('구조: 구역 8개(갈림길 2 × 2), 문 10개, 보스는 마지막 열', () => {
  for (let s = 1; s <= 120; s++) {
    const d = make(s);
    assert.equal(d.stages.length, 8);
    assert.deepEqual(d.stages.map((x) => x.col), [0, 1, 2, 1, 2, 3, 4, 5]);
    assert.deepEqual(d.stages.map((x) => x.lane), [0, 1, 1, 2, 2, 0, 0, 0]);
    assert.equal(d.stages[7].kind, 'boss');
    assert.equal(d.stages.filter((x) => x.lane && x.kind === 'elite').length, 1, '갈림길 한쪽에만 정예');
    assert.equal(d.gates.length, 10);
    assert.equal(d.gates.filter((g) => g.id === 'lnk').length, 8);
    assert.deepEqual(d.stages[0].nxt, [2, 4]);
    assert.deepEqual(d.stages[5].pre, [3, 5]);
    // 구역끼리 겹치지 않는다
    for (const a of d.stages) for (const b of d.stages) if (a.id < b.id) assert.ok(a.x1 < b.x0 || b.x1 < a.x0 || a.z1 < b.z0 || b.z1 < a.z0, `시드 ${s}: 구역 ${a.id} · ${b.id} 겹침`);
    // 문은 동 · 남 · 북을 향하고 폭은 2칸 또는 4칸, 도착 구역은 그 방향의 이웃
    for (const l of d.links) {
      const g = d.gates[l.g], a = d.stages[l.a - 1], b = d.stages[l.b - 1];
      assert.ok([0, 1, 3].includes(g.d) && [2, 4].includes(g.w), `시드 ${s}: 문 ${l.a}→${l.b} 방향 ${g.d} 폭 ${g.w}`);
      if (g.d === 0) assert.ok(b.x0 > a.x1); else if (g.d === 1) assert.ok(b.z0 > a.z1); else assert.ok(b.z1 < a.z0);
    }
    assert.equal(d.lanes.length, 3);
    assert.equal(d.len, GEN_L + 1);
  }
});

test('구역마다 출현 칸이 충분하고 문에서 떨어져 있다', () => {
  for (let s = 1; s <= 120; s++) {
    const d = make(s);
    for (const st of d.stages) {
      const ground = st.spawn.filter((p) => p[2] === 0);
      assert.ok(ground.length >= 6, `시드 ${s} 구역 ${st.id}: 출현 칸 ${ground.length}`);
      for (const p of ground) for (const g of st.ins) assert.ok(Math.abs(p[0] - g.x - DV[g.d][0]) + Math.abs(p[1] - g.z - DV[g.d][1]) > 5, `시드 ${s}: 문 앞 출현 칸`);
    }
  }
});

test('곁방: 보급 · 상점 · 증강이 대부분 배치되고 내용물이 있다', () => {
  let n = 0, full = 0;
  for (let s = 1; s <= 200; s++) {
    const d = make(s);
    const kinds = d.rooms.map((r) => r.kind);
    n++;
    if (['supply', 'shop', 'perk'].every((k) => kinds.includes(k))) full++;
    for (const r of d.rooms.filter((x) => x.kind === 'shop')) assert.ok(d.objs.filter((o) => o.k === 'stall' && o.room === r.id).length >= 4, `시드 ${s}: 상점 진열대`);
    for (const r of d.rooms.filter((x) => x.kind === 'perk')) assert.equal(d.objs.filter((o) => o.k === 'perk' && o.room === r.id).length, 1);
    for (const r of d.rooms.filter((x) => x.kind === 'supply')) assert.ok(d.objs.filter((o) => (o.k === 'box' || o.k === 'lock') && o.room === r.id).length >= 3, `시드 ${s}: 보급 상자`);
  }
  assert.ok(full / n > 0.97, `세 곁방이 모두 있는 비율 ${(full / n).toFixed(3)}`);
});

test('숨은 방: 가림이 문 자리에 있고 방 전체가 미니맵에서 가려진다', () => {
  let asked = 0, got = 0, cuts = 0, cutAsk = 0;
  for (let s = 1; s <= 200; s++) {
    const d = make(s), w = d.grid[0].length;
    asked += 1 + (s % 2);
    const hid = d.rooms.filter((r) => r.hid && r.kind !== 'h_cut');
    got += hid.length;
    for (const r of hid) {
      const b = d.objs.filter((o) => o.k === 'hid' && o.room === r.id);
      assert.equal(b.length, 1, `시드 ${s}: 가림 수`);
      assert.equal(d.tag[b[0].z * w + b[0].x], 2);
      assert.equal(d.tag[r.cz * w + r.cx], 2);
      assert.ok(d.objs.some((o) => (o.k === 'cache' || o.smug) && o.room === r.id), `시드 ${s}: 내용물`);
    }
    if (s % 4 === 0) { cutAsk++; const c = d.rooms.filter((r) => r.kind === 'h_cut'); cuts += c.length; if (c.length) assert.equal(d.objs.filter((o) => o.k === 'hid' && o.room === 99).length, 2); }
  }
  assert.ok(got / asked > 0.95, `숨은 방 배치 비율 ${(got / asked).toFixed(3)}`);
  // 지름길은 문으로 이어지지 않은 위아래 이웃이 있는 배치에서만 나온다(고리형 · 갈고리형에는 없음)
  assert.ok(cuts / cutAsk > 0.4, `지름길 배치 비율 ${(cuts / cutAsk).toFixed(3)}`);
});

test('같은 시드는 같은 섹터를 만든다', () => {
  for (const s of [3, 17, 256]) {
    const a = make(s), b = make(s);
    assert.deepEqual(a.grid, b.grid);
    assert.deepEqual(a.objs, b.objs);
    assert.deepEqual(a.stages, b.stages);
  }
});

test('크기: 섹터 격자가 한도 안이고 생성이 빠르다', () => {
  const t0 = Date.now();
  let cells = 0, open = 0;
  for (let s = 1; s <= 100; s++) {
    const d = make(s);
    assert.ok(d.grid[0].length <= 150 && d.grid.length <= 96, `시드 ${s}: ${d.grid[0].length}×${d.grid.length}`);
    cells += d.grid[0].length * d.grid.length;
    open += d.grid.join('').split('').filter((c) => c !== '#').length;
  }
  const ms = (Date.now() - t0) / 100;
  assert.ok(ms < 40, `섹터 하나에 ${ms.toFixed(1)}ms`);
  assert.ok(open / 100 > 900 && open / 100 < 2600, `열린 칸 평균 ${(open / 100).toFixed(0)}`);
});

test('장치 자리: 보스 구역을 뺀 모든 구역에 두 곳 이상, 상자나 기믹과 겹치지 않는다', () => {
  for (let s = 1; s <= 200; s++) {
    const d = make(s);
    for (const st of d.stages) {
      if (st.kind === 'boss') { assert.equal(st.slots.length, 0); continue; }
      assert.ok(st.slots.length >= 2, `시드 ${s} 구역 ${st.id}: 자리 ${st.slots.length}곳`);
      for (const [x, z] of st.slots) {
        assert.equal(d.grid[z][x], '.', `시드 ${s}: 자리 (${x},${z})가 바닥이 아님`);
        assert.ok(x >= st.x0 && x <= st.x1 && z >= st.z0 && z <= st.z1, `시드 ${s}: 자리가 구역 밖`);
        assert.ok(!d.objs.some((o) => o.x === x && o.z === z), `시드 ${s}: 자리에 기믹`);
        assert.ok(!d.crates.some((c) => c[0] === x && c[1] === z) && !d.barrels.some((c) => c[0] === x && c[1] === z), `시드 ${s}: 자리에 상자`);
      }
    }
  }
});

test('배치 유형: 7종이 모두 나오고 길이 동 · 남 · 북으로 이어진다', () => {
  const seen = {}, dirs = [0, 0, 0, 0];
  for (let s = 1; s <= 300; s++) { const d = make(s); seen[d.tpl] = 1; for (const l of d.links) dirs[l.d]++; }
  assert.deepEqual(Object.keys(seen).sort(), Object.keys(GEN_TPL).sort());
  assert.ok(dirs[1] > 200 && dirs[3] > 200 && dirs[0] > dirs[1] + dirs[3] && dirs[2] === 0, `방향 분포 ${dirs}`);
  for (const k of Object.keys(GEN_TPL)) assert.equal(make.call(null, 1) && genSector({ tpl: k, rnd: rng(9) }).tpl, k, `tpl 지정 ${k}`);
});

test('연결: 긴 통로가 없다. 목 길이는 대부분 3칸 이하, 벽 하나를 사이에 둔 문이 흔하다', () => {
  const n = [];
  let wide = 0;
  for (let s = 1; s <= 300; s++) for (const l of make(s).links) { n.push(l.n); if (l.w === 4) wide++; }
  n.sort((a, b) => a - b);
  assert.ok(n[n.length - 1] <= 8, `가장 긴 목 ${n[n.length - 1]}칸`);
  assert.ok(n[Math.floor(n.length * 0.9)] <= 4, `90% 지점 ${n[Math.floor(n.length * 0.9)]}칸`);
  assert.ok(n.filter((v) => v === 0).length / n.length > 0.3, '맞붙은 문 비율');
  assert.ok(wide / n.length > 0.08, '넓은 셔터 비율');
});

test('구역 모양: 윤곽 9종이 모두 나오고, 넓이가 충분하며, 문은 바닥에 닿는다', () => {
  const seen = {};
  for (let s = 1; s <= 300; s++) {
    const d = make(s);
    for (const st of d.stages) {
      seen[st.shape] = 1;
      assert.ok(st.area >= (st.kind === 'boss' ? 150 : 95), `시드 ${s} 구역 ${st.id}: 넓이 ${st.area}`);
      assert.ok(st.nmod >= 1 && st.nmod <= 3);
    }
  }
  const all = genSector({ shapes: ['cave'], rnd: rng(5) });
  assert.ok(all.stages.filter((x) => x.shape === 'cave').length >= 4, '윤곽 지정');
  assert.deepEqual(Object.keys(seen).sort(), GEN_SHP.slice().sort());
});
