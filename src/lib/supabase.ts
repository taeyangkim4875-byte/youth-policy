import { createClient } from '@supabase/supabase-js';
import type { Policy } from './types';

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

  const { data, error } = await supabase
    .from('policies')
    .select('id, name, summary, category, regions, apply_end, org_name, benefit, min_age, max_age, income_pct')
    .eq('status', 'active')
    .eq('category', policy.category)
    .neq('id', policy.id)
    .limit(40);

  if (error || !data) return [];

  const mine = new Set((policy.regions ?? []).filter(Boolean));
  const today = new Date().toISOString().slice(0, 10);

  const scored = (data as unknown as Policy[]).map((candidate) => {
    const regions = (candidate.regions ?? []).filter(Boolean);
    let score = 0;
    if (regions.includes('전국') && mine.size > 0) score += 1;
    if (regions.some((r) => mine.has(r))) score += 3;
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

export async function fetchAllPolicies(): Promise<Policy[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  const all: Policy[] = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await supabase
      .from('policies')
      .select('*')
      .eq('status', 'active')
      .order('updated_at', { ascending: false })
      .range(from, from + pageSize - 1);

    if (error || !data || data.length === 0) break;
    all.push(...(data as Policy[]));
    if (data.length < pageSize) break;
    from += pageSize;
  }

  return all;
}
