import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// 효과음 합성기도 순수 함수라 브라우저 없이 검사합니다.
const src = readFileSync(new URL('../client/src/49-gunsyn.js', import.meta.url), 'utf8');
const { FXP, fxSyn } = new Function(src + ';return {FXP,fxSyn}')();
const SR = 44100;

function rnd(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function rms(a, i0, i1) {
  let e = 0;
  for (let i = i0; i < i1; i++) e += a[i] * a[i];
  return Math.sqrt(e / Math.max(1, i1 - i0));
}

test('효과음: 모든 종류가 유한한 값으로 합성되고 정규화됨', () => {
  for (const k of Object.keys(FXP)) {
    const a = fxSyn(FXP[k], SR, rnd(3));
    assert.equal(a.length, Math.floor(FXP[k].d * SR), k);
    let pk = 0;
    for (const v of a) { assert.ok(Number.isFinite(v), k); pk = Math.max(pk, Math.abs(v)); }
    assert.ok(pk > 0.5 && pk <= 0.9001, `${k} 최대값 ${pk}`);
  }
});

test('효과음: 지속음 없이 빠르게 사그라듦', () => {
  // 삐 소리처럼 일정한 세기로 이어지지 않는지: 가장 큰 구간에 비해 끝 15%가 충분히 작아야 합니다.
  for (const k of Object.keys(FXP)) {
    const a = fxSyn(FXP[k], SR, rnd(11)), n = a.length, w = Math.max(32, Math.floor(n * 0.15));
    let top = 0;
    for (let i = 0; i + w <= n; i += w >> 1) top = Math.max(top, rms(a, i, i + w));
    const tail = rms(a, n - w, n);
    assert.ok(tail < top * 0.3, `${k} 끝 ${tail.toFixed(4)} / 최대 ${top.toFixed(4)}`);
  }
});

test('효과음: 같은 종류라도 만들 때마다 조금씩 다름', () => {
  const a = fxSyn(FXP.hit, SR, rnd(1)), b = fxSyn(FXP.hit, SR, rnd(2));
  let d = 0;
  for (let i = 0; i < a.length; i++) d += Math.abs(a[i] - b[i]);
  assert.ok(d / a.length > 0.01);
});

test('소리 모듈: 소리를 내는 발진기를 쓰지 않음', () => {
  // 남은 발진기는 바람과 타이틀 공기 소리의 느린 세기 변화(1Hz 미만)뿐입니다.
  const audio = readFileSync(new URL('../client/src/50-audio.js', import.meta.url), 'utf8');
  assert.equal((audio.match(/createOscillator/g) || []).length, 2);
  const tone = audio.slice(audio.indexOf('function tone('), audio.indexOf('function fxBuf('));
  assert.ok(!/createOscillator/.test(tone));
});
