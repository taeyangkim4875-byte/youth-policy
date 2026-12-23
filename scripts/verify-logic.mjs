/**
 * 날짜(D-day)·지역 매칭·목록 필터 로직 자체 점검. 브라우저 없이 숫자만 확인한다.
 * 실행: node --experimental-strip-types scripts/verify-logic.mjs
 */
import { register } from 'node:module';

register(new URL('./ts-loader.mjs', import.meta.url));

const { daysUntil, ddayLabel, kstToday } = await import('../src/lib/time.ts');
const { regionMatchesSido, textMentionsSido, otherSidoMentioned, sidoKey } = await import('../src/lib/regionNames.ts');
const { filterListPolicies, LIST_CATEGORIES } = await import('../src/lib/policyList.ts');

let failed = 0;
function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? `: ${detail}` : ''}`);
  if (!ok) failed += 1;
}

// 1) D-day: KST 달력 날짜 기준 — 마감일 당일 = 0, 다음 날 = -1
const at = (iso) => Date.parse(iso);
check('마감일 당일 새벽 → D-day', daysUntil('2026-12-23', at('2026-12-23T00:00:01+09:00')) === 0, ddayLabel(daysUntil('2026-12-23', at('2026-12-23T00:00:01+09:00'))));
check('마감일 당일 밤 → D-day', daysUntil('2026-12-23', at('2026-12-23T23:59:59+09:00')) === 0);
check('마감 다음 날 새벽 → 마감(-1)', daysUntil('2026-12-23', at('2026-12-24T00:00:01+09:00')) === -1);
check('하루 전 → D-1', daysUntil('2026-12-24', at('2026-12-23T23:59:59+09:00')) === 1);
check('8일 후 → D-8', daysUntil('2026-12-31', at('2026-12-23T10:00:00+09:00')) === 8);
check('마감일 없음 → null', daysUntil(null, at('2026-12-23T10:00:00+09:00')) === null);
check('UTC 16:00 은 KST 다음 날', kstToday(at('2026-12-23T16:00:00Z')) === '2026-12-24');

// 2) 지역: 충북/충남, 경북/경남처럼 앞 글자가 같은 시도 구분
check('충북 정책 ≠ 충남 이용자', regionMatchesSido('충청북도', '충청남도') === false);
check('충북 정책 = 충북 약칭', regionMatchesSido('충청북도', '충북') === true);
check('충북 정책 = 충북 정식', regionMatchesSido('충청북도', '충청북도') === true);
check('전남광주 정식 이름 일치', regionMatchesSido('전남광주통합특별시', '전남광주통합특별시') === true);
check('기관명 충청북도는 충북 언급', textMentionsSido('충청북도 청년지원', '충북') === true);
check('기관명 충청남도는 충북 미언급', textMentionsSido('충청남도 청년지원', '충북') === false);
check('다른 시도 언급 판별', otherSidoMentioned('충청남도 청년 지원', '충북') === '충남');
check('시도 키 정리', sidoKey('서울특별시') === '서울' && sidoKey('충청북도') === '충북');

// 3) 목록 필터: 마감 필터(이번 주/30일/상시) · 기타 분야
const base = {
  id: 'x', name: '테스트 정책', summary: '', category: '기타', regions: ['전국'], min_age: null, max_age: null,
  income_pct: null, employment: [], education: null, marriage: null, housing_req: null, benefit: '지원금', benefit_type: null,
  benefit_monthly: null, benefit_total: null, benefit_duration: null, raw_eligibility: null, how_to_apply: null,
  apply_start: null, apply_end: null, apply_url: null, org_name: '테스트기관', status: 'active',
};
const future = new Date(Date.now() + 3 * 86_400_000 + 9 * 3_600_000).toISOString().slice(0, 10);
const far = new Date(Date.now() + 60 * 86_400_000 + 9 * 3_600_000).toISOString().slice(0, 10);
const past = new Date(Date.now() - 2 * 86_400_000 + 9 * 3_600_000).toISOString().slice(0, 10);
const items = [
  { ...base, id: 'week', apply_end: future },
  { ...base, id: 'far', apply_end: far, category: '주거' },
  { ...base, id: 'open', apply_end: null },
  { ...base, id: 'expired', apply_end: past },
];
check('기본 목록은 마감 지난 정책 제외', filterListPolicies(items, {}).map((p) => p.id).join(',') === 'week,far,open');
check('deadline=7 은 이번 주 마감만', filterListPolicies(items, { deadline: '7' }).map((p) => p.id).join(',') === 'week');
check('deadline=30 은 30일 내 마감만', filterListPolicies(items, { deadline: '30' }).map((p) => p.id).join(',') === 'week');
check('deadline=none 은 상시 모집만', filterListPolicies(items, { deadline: 'none' }).map((p) => p.id).join(',') === 'open');
check('기타 분야가 목록 필터에 있음', LIST_CATEGORIES.includes('기타'));
check('기타 분야 필터 동작', filterListPolicies(items, { cat: '기타' }).every((p) => p.category === '기타'));
check('기관명 검색 동작', filterListPolicies(items, { q: '테스트기관' }).length === 3);

console.log(failed === 0 ? '\n모두 통과' : `\n${failed}건 실패`);
if (failed > 0) process.exitCode = 1;
