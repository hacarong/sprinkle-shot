import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// 생성기는 브라우저 묶음의 일부라 모듈이 아니다. 함수로 감싸 불러온다.
const src = readFileSync(new URL('../client/src/15-gen.js', import.meta.url), 'utf8');
const { genZone, genCheck, GEN_L } = new Function(`${src}; return { genZone, genCheck, GEN_L };`)();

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

const TYPES = [['hall', 'ring', 'cells'], ['hall', 'bal', 'pit'], ['cross', 'hall'], ['bal', 'pit', 'ring', 'cells', 'cross', 'hall']];
const KINDS = ['fight', 'elite', 'boss', 'shop', 'supply', 'perk'];
function make(seed) {
  const kind = KINDS[seed % 6];
  const rest = kind === 'shop' || kind === 'supply' || kind === 'perk';
  return genZone({
    depth: 1 + (seed % 14), kind, exits: seed % 3 ? ['fight', 'shop'] : ['fight'], types: rest ? ['hall'] : TYPES[seed % 4], plain: rest,
    size: rest ? [11, 7] : null, roof: seed % 2 === 0, hidden: !rest && seed % 2 === 0,
    dens: { crate: 0.2, barrel: 0.05, bar: 0.08 }, feat: { pod: 2, vent: 2, sentry: 1, box: 0.5 }, rnd: rng(seed),
  });
}

test('구역 생성: 600개 시드 모두 입구에서 출구·출현 칸·기믹까지 이어진다', () => {
  for (let s = 1; s <= 600; s++) {
    const d = make(s);
    assert.ok(d, `시드 ${s}: 생성 실패`);
    assert.deepEqual(genCheck(d), [], `시드 ${s}`);
  }
});

test('구역 생성: 연결 통로 규격과 출구 구성', () => {
  let two = 0;
  let hidden = 0;
  for (let s = 1; s <= 200; s++) {
    const d = make(s);
    const w = d.grid[0].length;
    assert.equal(d.len, GEN_L + 1);
    // 입구 통로: 폭 2칸, 길이 len칸이 모두 통로 표시(1)인 바닥
    for (let x = 0; x < d.len; x++) {
      for (let q = 0; q < 2; q++) {
        assert.equal(d.grid[d.entry.z + q][d.entry.x + x], '.', `시드 ${s} 입구`);
        assert.equal(d.tag[(d.entry.z + q) * w + d.entry.x + x], 1, `시드 ${s} 입구 표시`);
      }
    }
    // 출구 통로도 같은 규격이고 끝은 벽
    for (const e of d.exits) {
      for (let x = 0; x < d.len; x++) assert.equal(d.tag[e.z * w + e.x + x], 1, `시드 ${s} 출구 표시`);
      assert.equal(d.grid[e.z][e.x + d.len], '#', `시드 ${s} 출구 끝`);
    }
    assert.equal(d.gates.filter((g) => g.id === 'out').length, d.exits.length);
    assert.equal(d.gates.filter((g) => g.id === 'in').length, 1);
    if (d.kind === 'boss') assert.ok(d.grid.length >= 13);
    if (d.exits.length > 1) two++;
    if (d.objs.some((o) => o.k === 'crack')) hidden++;
    if (d.ceil) assert.equal(d.ceil.length, w * d.grid.length);
  }
  assert.ok(two > 50, '두 갈래 출구가 충분히 나온다');
  assert.ok(hidden > 30, '숨은 방이 충분히 나온다');
});

test('구역 생성: 쉬어 가는 구역의 기물', () => {
  const shop = genZone({ depth: 3, kind: 'shop', exits: ['fight'], types: ['hall'], plain: true, size: [13, 7], roof: true, rnd: rng(7) });
  assert.ok(shop.objs.filter((o) => o.k === 'stall').length >= 4);
  const supply = genZone({ depth: 3, kind: 'supply', exits: ['fight'], types: ['hall'], plain: true, size: [11, 7], roof: true, rnd: rng(8) });
  assert.ok(supply.objs.some((o) => o.k === 'box'));
  assert.ok(supply.objs.some((o) => o.k === 'lock'));
  const perk = genZone({ depth: 3, kind: 'perk', exits: ['fight'], types: ['hall'], plain: true, size: [11, 7], roof: true, rnd: rng(9) });
  assert.equal(perk.objs.filter((o) => o.k === 'perk').length, 1);
});

test('구역 생성: 전투 구역은 입구 안쪽에 엄폐물이 있고 지뢰는 입구에서 떨어져 있음', () => {
  let covered = 0;
  const N = 200;
  for (let s = 1; s <= N; s++) {
    const d = genZone({ depth: 1 + (s % 9), kind: 'fight', exits: ['fight'], types: ['hall', 'ring', 'cells', 'cross', 'pit', 'bal'], roof: true,
      dens: { crate: 0.1, barrel: 0.05, bar: 0.1 }, feat: { mine: 3 }, rnd: rng(s) });
    assert.deepEqual(genCheck(d), [], `seed ${s}`);
    const gx = d.gates.find((g) => g.id === 'in').x, gz = d.gates.find((g) => g.id === 'in').z;
    const near = d.crates.concat(d.bars).filter((c) => c[0] - gx >= 1 && c[0] - gx <= 5 && Math.abs(c[1] - gz) <= 3);
    if (near.length) covered++;
    for (const o of d.objs) if (o.k === 'mine') assert.ok(Math.abs(o.x - gx) + Math.abs(o.z - gz) > 6, `seed ${s} 지뢰가 입구 근처`);
  }
  assert.ok(covered > N * 0.9, `입구 엄폐 ${covered}/${N}`);
});
