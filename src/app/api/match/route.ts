import { NextResponse } from 'next/server';
import { fetchLightPolicies } from '@/lib/supabase';
import { matchPolicies, summarizeMatches } from '@/lib/matching';
import { smartRecommend } from '@/lib/recommend';
import { parseUserCondition, type MatchResponse } from '@/lib/matchApi';

/**
 * POST /api/match — 5문항 조건으로 정책을 매칭한다.
 *
 * 예전에는 홈이 활성 정책 2,300여 건을 전부 클라이언트로 내려보내고
 * 브라우저에서 matchPolicies 를 돌렸다(초기 HTML 3.8MB). 지금은 서버가
 * 같은 함수를 돌려 결과에 필요한 필드만 돌려준다.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: '요청 형식이 올바르지 않습니다.' }, { status: 400 });
  }

  const condition = parseUserCondition(body);
  if (!condition) {
    return NextResponse.json({ error: '조건을 다시 확인해 주세요.' }, { status: 400 });
  }

  const policies = await fetchLightPolicies();
  const matched = matchPolicies(policies, condition);
  const recommend = smartRecommend(matched, condition);

  const payload: MatchResponse = {
    total: matched.length,
    items: matched,
    summary: summarizeMatches(matched),
    recommend,
  };

  return NextResponse.json(payload, {
    headers: { 'Cache-Control': 'private, no-store' },
  });
}
