import { NextResponse, type NextRequest } from 'next/server';
import { fetchLightPolicies } from '@/lib/supabase';
import { QUICK_MATCH_LIMIT, filterBySituation, findSituation } from '@/lib/quickMatch';

/**
 * GET /api/quick-match?situation=<상황 id>&sido=<시도>
 * 홈의 퀵매치(상황 + 지역) 결과. 점수 높은 순으로 최대 30건만 돌려준다.
 */
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const situation = findSituation(sp.get('situation') ?? '');
  if (!situation) {
    return NextResponse.json({ error: '알 수 없는 상황입니다.' }, { status: 400 });
  }
  const sido = (sp.get('sido') ?? '').slice(0, 30);

  const policies = await fetchLightPolicies();
  const matched = filterBySituation(policies, situation, sido);

  return NextResponse.json(
    { total: matched.length, items: matched.slice(0, QUICK_MATCH_LIMIT) },
    { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=86400' } }
  );
}
