import { createClient } from '@supabase/supabase-js';
import type { Policy, PolicyLight } from './types';
import { POLICY_LIGHT_COLUMNS } from './policyLight';
import { kstToday } from './time';

export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

/**
 * 정책 상세의 '비슷한 지원금' 후보.
 * 같은 분야를 우선으로 넓게 가져온 뒤, 같은 지역·마감이 남은 사업을 앞세워 고른다.
 * 상세 페이지 한 건당 쿼리 한 번이라 페이지 응답에는 영향이 작다.
 */
export async function fetchSimilarPolicies(policy: Policy, limit = 4): Promise<Policy[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  const columns =
    'id, name, summary, category, regions, apply_end, org_name, benefit, min_age, max_age, income_pct';
  const regions = (policy.regions ?? []).filter(Boolean);
  const myRegion = regions.find((r) => r !== '전국');

  const rows: Policy[] = [];

  // 1) 같은 지역 + 같은 분야: 이 페이지를 읽는 사람에게 가장 가까운 후보
  if (myRegion) {
    const { data } = await supabase
      .from('policies')
      .select(columns)
      .eq('status', 'active')
      .eq('category', policy.category)
      .neq('id', policy.id)
      .contains('regions', [myRegion])
      .limit(12);
    if (data) rows.push(...(data as unknown as Policy[]));
  }

  // 2) 같은 분야 전체(전국 사업 포함)
  const { data: sameCategory } = await supabase
    .from('policies')
    .select(columns)
    .eq('status', 'active')
    .eq('category', policy.category)
    .neq('id', policy.id)
    .order('updated_at', { ascending: false })
    .limit(20);
  if (sameCategory) rows.push(...(sameCategory as unknown as Policy[]));

  const seen = new Set<string>();
  const unique = rows.filter((row) => {
    if (seen.has(row.id)) return false;
    seen.add(row.id);
    return true;
  });

  // 날짜 비교는 모두 KST 달력 기준. 서버가 UTC 로 돌아도 자정 근처에 하루씩 밀리지 않는다.
  const today = kstToday();
  const mine = new Set(regions);

  const scored = unique.map((candidate) => {
    const candidateRegions = (candidate.regions ?? []).filter(Boolean);
    let score = 0;
    if (candidateRegions.some((r) => mine.has(r) && r !== '전국')) score += 4;
    else if (candidateRegions.includes('전국')) score += 1;
    if (candidate.apply_end && candidate.apply_end >= today) score += 2;
    if (candidate.apply_end && candidate.apply_end >= today && candidate.apply_end <= addDays(today, 30)) score += 1;
    if ((candidate.summary ?? '').length >= 60) score += 1;
    return { candidate, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((row) => row.candidate);
}

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/* ── 서버 메모리 캐시 ────────────────────────────────────────
 * 배치가 하루 한 번 도는 데이터라 5분 정도 묵어도 문제가 없다.
 * 목록 필터·매칭 API 가 요청마다 Supabase 를 다시 읽지 않게 한다. */
const CACHE_MS = 5 * 60 * 1000;
const PAGE_SIZE = 1000;
/** 활성 정책이 이보다 많아지면 아래 병렬 조회 범위를 늘려야 한다. */
const MAX_PAGES = 6;

let lightCache: { at: number; rows: PolicyLight[] } | null = null;

/**
 * 화면·API 로 내려보낼 경량 정책 목록 (활성 정책 전체).
 * 무거운 원문 필드(api_id, fetched_at, created_at 등)는 아예 읽지 않는다.
 *
 * 1,000행씩 나눠 받는데, 순서대로 기다리면 콜드 스타트에 3초 넘게 걸려
 * 필요한 페이지를 한꺼번에 요청하고 짧게 끝난 응답은 버린다.
 */
export async function fetchLightPolicies(): Promise<PolicyLight[]> {
  if (lightCache && Date.now() - lightCache.at < CACHE_MS) return lightCache.rows;

  const supabase = getSupabase();
  if (!supabase) return [];

  const pages = await Promise.all(
    Array.from({ length: MAX_PAGES }, (_, i) => {
      const from = i * PAGE_SIZE;
      return supabase
        .from('policies')
        .select(POLICY_LIGHT_COLUMNS)
        .eq('status', 'active')
        .order('updated_at', { ascending: false })
        .order('id', { ascending: true })
        .range(from, from + PAGE_SIZE - 1);
    })
  );

  const all: PolicyLight[] = [];
  for (const { data, error } of pages) {
    if (error || !data) continue;
    all.push(...(data as unknown as PolicyLight[]));
  }

  if (all.length > 0) lightCache = { at: Date.now(), rows: all };
  return all;
}
