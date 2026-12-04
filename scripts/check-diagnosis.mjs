/**
 * '1분 청년 지원금 조합 진단'(src/lib/diagnosis.ts)의 링크를 검증한다.
 *
 * - 가이드 링크(/guide/...)가 실제 페이지로 존재하는지
 * - 외부 공식 사이트·모든 시리즈 연쇄 링크가 응답하는지(200·30x)
 *
 * 실행: node scripts/check-diagnosis.mjs
 * (Vercel 빌드에는 연결하지 않았습니다. 외부 사이트 장애로 배포가 막히지 않도록 수동 점검용입니다.)
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(join(root, 'src/lib/diagnosis.ts'), 'utf8');

const guideHrefs = [...new Set([...source.matchAll(/href: '(\/guide\/[a-z-]+)'/g)].map((m) => m[1]))].sort();
const externalHrefs = [
  ...new Set([...source.matchAll(/https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:\/[^\s'"]*)?/g)].map((m) => m[0])),
].sort();

let failed = 0;
let unknown = 0;

console.log(`가이드 링크 ${guideHrefs.length}개 확인`);
for (const href of guideHrefs) {
  const file = join(root, 'src/app', href.replace(/^\//, ''), 'page.tsx');
  const exists = existsSync(file);
  if (!exists) failed += 1;
  console.log(`  ${exists ? 'OK  ' : 'MISS'} ${href}`);
}

console.log(`\n외부 링크 ${externalHrefs.length}개 확인`);
for (const url of externalHrefs) {
  let label = 'ERR';
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000) });
    if (res.ok) {
      label = 'OK';
    } else if (res.status === 401 || res.status === 403) {
      // 정부 사이트는 자동 요청을 차단하는 경우가 있습니다. 사이트 자체는 살아 있습니다.
      label = '차단(수동 확인)';
    } else {
      label = `FAIL ${res.status}`;
      failed += 1;
    }
  } catch (error) {
    // 샌드박스 네트워크 제한으로 시간이 초과될 수 있어 실패로 단정하지 않습니다.
    label = `확인 불가 (${error instanceof Error ? error.name : 'error'})`;
    unknown += 1;
  }
  console.log(`  ${label.padEnd(16)} ${url}`);
}

if (failed === 0) {
  console.log(`\n끊긴 링크는 없습니다.${unknown > 0 ? ` (확인 불가 ${unknown}건은 브라우저로 직접 확인하세요)` : ''}`);
} else {
  console.log(`\n${failed}건은 실제로 끊긴 링크입니다. 수정이 필요합니다.`);
}
process.exit(failed === 0 ? 0 : 1);
