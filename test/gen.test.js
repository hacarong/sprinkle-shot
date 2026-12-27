import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// 생성기는 브라우저 묶음의 일부라 모듈이 아니다. 함수로 감싸 불러온다.
const src = readFileSync(new URL('../client/src/15-gen.js', import.meta.url), 'utf8');
const { genSector, secCheck, GEN_L } = new Function(`${src}; return { genSector, secCheck, GEN_L };`)();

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
    // 북쪽 길은 남쪽 길보다 위에 있고 겹치지 않는다
    assert.ok(d.stages[1].z1 < d.stages[3].z0 && d.stages[2].z1 < d.stages[4].z0, `시드 ${s}: 길이 겹침`);
    assert.equal(d.len, GEN_L + 1);
  }
});

test('구역마다 출현 칸이 충분하고 문에서 떨어져 있다', () => {
  for (let s = 1; s <= 120; s++) {
    const d = make(s);
    for (const st of d.stages) {
      const ground = st.spawn.filter((p) => p[2] === 0);
      assert.ok(ground.length >= 6, `시드 ${s} 구역 ${st.id}: 출현 칸 ${ground.length}`);
      for (const p of ground) for (const g of st.ins) assert.ok(Math.abs(p[0] - g.x - 1) + Math.abs(p[1] - g.z) > 5, `시드 ${s}: 문 앞 출현 칸`);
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
  assert.ok(cuts / cutAsk > 0.6, `지름길 배치 비율 ${(cuts / cutAsk).toFixed(3)}`);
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
    assert.ok(d.grid[0].length <= 184 && d.grid.length <= 112, `시드 ${s}: ${d.grid[0].length}×${d.grid.length}`);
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
