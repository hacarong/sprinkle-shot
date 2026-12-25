import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// 발포음 합성기는 순수 함수라 브라우저 없이 검사합니다.
const src = readFileSync(new URL('../client/src/49-gunsyn.js', import.meta.url), 'utf8');
const { GSP, gunSyn } = new Function(src + ';return {GSP,gunSyn}')();
const SR = 44100;

function rnd(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function rms(a, i0, i1) {
  let e = 0;
  for (let i = i0; i < i1; i++) e += a[i] * a[i];
  return Math.sqrt(e / (i1 - i0));
}
// 단일 주파수 성분의 세기(괴르첼). 음높이가 들리는 소리인지 가려냅니다.
function bin(a, n, f) {
  const w = (2 * Math.PI * f) / SR, c = 2 * Math.cos(w);
  let s1 = 0, s2 = 0;
  for (let i = 0; i < n; i++) { const s0 = a[i] + c * s1 - s2; s2 = s1; s1 = s0; }
  return s1 * s1 + s2 * s2 - c * s1 * s2;
}

test('발포음: 모든 화기가 유한한 값으로 합성되고 정규화됨', () => {
  for (const k of Object.keys(GSP)) for (const env of [0, 1]) {
    const s = gunSyn(GSP[k], SR, env, rnd(7));
    assert.equal(s.l.length, s.r.length, k);
    let pk = 0;
    for (let i = 0; i < s.l.length; i++) {
      assert.ok(Number.isFinite(s.l[i]) && Number.isFinite(s.r[i]), `${k} 유한하지 않은 값`);
      pk = Math.max(pk, Math.abs(s.l[i]), Math.abs(s.r[i]));
    }
    assert.ok(pk > 0.85 && pk <= 1, `${k} 최대값 ${pk}`);
    assert.ok(Math.abs(s.l[s.l.length - 1]) < 0.01, `${k} 끝이 끊김`);
  }
});

test('발포음: 타격은 처음 수 ms에 몰리고 뒤는 빠르게 잦아듦', () => {
  for (const k of ['rifle', 'ar', 'smg', 'pst', 'lmg', 'sg', 'snp', 'dmr', 'e_rifle']) {
    const s = gunSyn(GSP[k], SR, 1, rnd(11)).l;
    const head = rms(s, 0, SR * 0.008 | 0), mid = rms(s, SR * 0.12 | 0, SR * 0.16 | 0);
    assert.ok(head > mid * (GSP[k].td > 0.4 ? 3 : 5), `${k} 처음 8ms ${head.toFixed(3)} / 120ms 뒤 ${mid.toFixed(3)}`);
  }
});

test('발포음: 특정 음높이가 두드러지지 않음(삐 소리 아님)', () => {
  for (const k of ['rifle', 'ar', 'ar2', 'smg', 'pdw', 'mp', 'lmg', 'dmr', 'snp', 'amr', 'sg', 'sg2', 'pst', 'rev', 'e_rifle', 'e_mg']) {
    const s = gunSyn(GSP[k], SR, 1, rnd(3)).l, n = Math.min(s.length, SR * 0.25 | 0);
    const p = [];
    for (let f = 300; f < 6000; f *= 1.06) p.push(bin(s, n, f));
    const sorted = p.slice().sort((a, b) => a - b), med = sorted[sorted.length >> 1], max = sorted[sorted.length - 1];
    // 순수한 잡음도 대역별로 10~15dB는 출렁입니다. 발진음이면 30dB 넘게 솟습니다.
    assert.ok(10 * Math.log10(max / med) < 22, `${k} 대역 돌출 ${(10 * Math.log10(max / med)).toFixed(1)}dB`);
  }
});

test('발포음: 소음 화기는 일반 화기보다 어두움', () => {
  const hf = (k) => { const s = gunSyn(GSP[k], SR, 1, rnd(5)).l, n = SR * 0.05 | 0; return (bin(s, n, 5000) + bin(s, n, 6500) + bin(s, n, 8000)) / (bin(s, n, 400) + bin(s, n, 600) + bin(s, n, 900)); };
  assert.ok(hf('sup') < hf('pst') * 0.5);
});
