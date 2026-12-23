import { NextResponse, type NextRequest } from 'next/server';
import { fetchLightPolicies } from '@/lib/supabase';
import { matchPolicies } from '@/lib/matching';
import { parseConditionFromSearchParams } from '@/lib/matchApi';
import {
  countByCategory,
  filterListPolicies,
  LIST_PAGE_SIZE,
} from '@/lib/policyList';
import type { PolicyLight } from '@/lib/types';

/**
 * GET /api/policies?cat=&region=&q=&page=&ids=&order=
 *
 * - 기본: 목록의 필터·검색·더보기를 서버에서 처리한다.
 * - ids=a,b,c: 비교함에 담은 정책 3건의 내용을 id 순서대로 돌려준다.
 * - birthYear·sido·employment·incomePct…: 저장한 조건에 맞는 정책만 추린다.
 * - order=deadline: 추린 결과를 마감일이 가까운 순으로 정렬한다.
 */
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const policies = await fetchLightPolicies();

  // 비교함: 담아 둔 id로만 돌려준다(담을 때는 id·이름만 저장하므로 내용이 필요하다).
  const idsParam = sp.get('ids');
  if (idsParam) {
    const wanted = idsParam
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean)
      .slice(0, 3);
    const byId = new Map(policies.map((p) => [p.id, p]));
    const items = wanted
      .map((id) => byId.get(id))
      .filter((p): p is PolicyLight => Boolean(p));

    return NextResponse.json(
      { items, total: items.length },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=3600' } }
    );
  }

  const cat = sp.get('cat') ?? '전체';
  const region = sp.get('region') ?? '전체';
  const q = sp.get('q') ?? '';
  const deadlineRaw = sp.get('deadline') ?? '';
  const deadline = deadlineRaw === '7' || deadlineRaw === '30' || deadlineRaw === 'none' ? deadlineRaw : '';
  const page = Math.max(1, Math.min(200, Number(sp.get('page')) || 1));
  const order = sp.get('order') === 'deadline' ? 'deadline' : 'default';

  // 저장한 조건이 함께 오면 매칭을 먼저 돌려 후보를 줄인다.
  const condition = parseConditionFromSearchParams(sp);
  let base = policies;
  if (condition) {
    const matched = new Set(matchPolicies(policies, condition).map((p) => p.id));
    base = policies.filter((p) => matched.has(p.id));
  }

  const filtered = filterListPolicies(base, { cat, region, q, deadline });
  if (order === 'deadline') {
    filtered.sort((a, b) => (a.apply_end ?? '9999-12-31').localeCompare(b.apply_end ?? '9999-12-31'));
  }

  const start = (page - 1) * LIST_PAGE_SIZE;

  return NextResponse.json(
    {
      items: filtered.slice(start, start + LIST_PAGE_SIZE),
      total: filtered.length,
      counts: countByCategory(policies),
    },
    {
      // 배치는 하루 한 번 갱신되고 메모리 캐시도 5분이라, CDN 에 조금 묵혀도 된다.
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=86400' },
    }
  );
}
