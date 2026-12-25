// 클라이언트 소스는 한 범위로 이어 붙으므로, 같은 이름의 함수 선언이 둘이면 뒤의 것이 앞의 것을 조용히 덮습니다.
// 최상위 함수 선언의 이름이 겹치지 않는지 검사합니다.
import { readdirSync, readFileSync } from 'node:fs';
const dir = new URL('../client/src/', import.meta.url);
const seen = new Map();
let bad = 0;
for (const f of readdirSync(dir).filter((n) => n.endsWith('.js')).sort()) {
  const lines = readFileSync(new URL(f, dir), 'utf8').split('\n');
  lines.forEach((l, i) => {
    const m = /^function\s+([A-Za-z_$][\w$]*)\s*\(/.exec(l);
    if (!m) return;
    if (seen.has(m[1])) { console.error(`중복 함수 ${m[1]}: ${seen.get(m[1])} 와 ${f}:${i + 1}`); bad++; }
    else seen.set(m[1], `${f}:${i + 1}`);
  });
}
console.log(`최상위 함수 ${seen.size}개 검사, 중복 ${bad}개`);
process.exit(bad ? 1 : 0);
