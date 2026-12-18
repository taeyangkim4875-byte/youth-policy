import { NextResponse, type NextRequest } from 'next/server';
import { fetchLightPolicies } from '@/lib/supabase';
import { matchPolicies } from '@/lib/matching';
import { parseConditionFromSearchParams } from '@/lib/matchApi';

/**
 * GET /api/my-condition?birthYear=&sido=&sigungu=&employment=&incomePct=…
 * 저장해 둔 조건으로 '신청 가능 건수'와 '이번 주 마감 건수'만 센다.
 * 재방문 배너가 쓰는 값이라 정책 목록(수백 건)을 내려보내지 않는다.
 */
export async function GET(request: NextRequest) {
  const condition = parseConditionFromSearchParams(request.nextUrl.searchParams);
  if (!condition) {
    return NextResponse.json({ error: '조건을 확인해 주세요.' }, { status: 400 });
  }

  const policies = await fetchLightPolicies();
  const matched = matchPolicies(policies, condition);

  const now = Date.now();
  let week = 0;
  let month = 0;
  for (const p of matched) {
    if (!p.apply_end) continue;
    const end = new Date(`${p.apply_end.slice(0, 10)}T23:59:59+09:00`).getTime();
    if (Number.isNaN(end)) continue;
    const days = Math.ceil((end - now) / 86_400_000);
    if (days < 0) continue;
    if (days <= 7) week += 1;
    if (days <= 30) month += 1;
  }

  return NextResponse.json(
    { total: matched.length, week, month },
    {
      // 응답은 조건(쿼리스트링)만의 함수이고 개인 정보를 담지 않는다.
      // 같은 주소로 다시 여는 방문이 많아 CDN 에 잠시 두어 매칭 연산을 건너뛴다.
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=86400' },
    }
  );
}
