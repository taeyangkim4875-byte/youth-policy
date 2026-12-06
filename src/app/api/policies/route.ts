import { NextResponse, type NextRequest } from 'next/server';
import { fetchLightPolicies } from '@/lib/supabase';
import {
  countByCategory,
  filterListPolicies,
  LIST_PAGE_SIZE,
} from '@/lib/policyList';

/**
 * GET /api/policies?cat=&region=&q=&page=
 * 정책 목록의 필터·검색·더보기를 서버에서 처리한다.
 * 초기 HTML 에는 첫 페이지 30건만 들어가고, 나머지는 이 API 로 이어 받는다.
 */
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const cat = sp.get('cat') ?? '전체';
  const region = sp.get('region') ?? '전체';
  const q = sp.get('q') ?? '';
  const page = Math.max(1, Math.min(200, Number(sp.get('page')) || 1));

  const policies = await fetchLightPolicies();
  const filtered = filterListPolicies(policies, { cat, region, q });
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
