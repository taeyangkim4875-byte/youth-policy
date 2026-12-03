import { NextResponse } from 'next/server';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Vercel Hobby 플랜의 함수 실행 상한(초). 이 값 안에서 끝나도록 시간 예산을 둔다.
export const maxDuration = 60;

const YOUTH_API_URL = 'https://www.youthcenter.go.kr/go/ythip/getPlcy';
const API_PAGE_SIZE = 100;
const MAX_API_PAGES = 30; // 3,000건 상한
const FETCH_CONCURRENCY = 5; // API 페이지 병렬 요청 수
const UPSERT_BATCH_SIZE = 100;
// 응답·정리 작업까지 마칠 수 있도록 실행 상한(60초)에서 약 10초를 남긴다.
const TIME_BUDGET_MS = 48_000;

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Supabase env vars not set');
  return createClient(url, key);
}

interface YouthPolicyRaw {
  plcyNo: string;
  plcyNm: string;
  plcyExplnCn: string;
  plcySprtCn: string;
  plcyAplyMthdCn: string;
  aplyUrlAddr: string;
  refUrlAddr1: string;
  refUrlAddr2: string;
  sprvsnInstCdNm: string;
  operInstCdNm: string;
  lclsfNm: string;
  mclsfNm: string;
  sprtTrgtMinAge: string;
  sprtTrgtMaxAge: string;
  sprtTrgtAgeLmtYn: string;
  mrgSttsCd: string;
  earnCndSeCd: string;
  earnMinAmt: string;
  earnMaxAmt: string;
  earnEtcCn: string;
  addAplyQlfcCndCn: string;
  ptcpPrpTrgtCn: string;
  aplyYmd: string;
  bizPrdBgngYmd: string;
  bizPrdEndYmd: string;
  bizPrdEtcCn: string;
  sprtSclCnt: string;
  sprtArvlSeqYn: string;
  srngMthdCn: string;
  sbmsnDcmntCn: string;
  etcMttrCn: string;
  rgtrInstCdNm: string;
  rgtrUpInstCdNm: string;
  rgtrHghrkInstCdNm: string;
  zipCd: string;
  frstRegDt: string;
  lastMdfcnDt: string;
}

interface ExistingPolicy {
  id: string;
  api_id: string;
  name: string | null;
  summary: string | null;
  benefit: string | null;
  raw_eligibility: string | null;
  subcategory: string | null;
  income_pct: number | null;
  employment: string[] | null;
  housing_req: string | null;
  education: string | null;
  needs_review: boolean | null;
  fetched_at: string | null;
}

interface NormalizedFields {
  income_pct: number | null;
  employment: string[] | null;
  housing_req: string | null;
  education: string | null;
  subcategory: string | null;
  needs_review: boolean;
}

// ── 인증 ──────────────────────────────────────────────
// Vercel Cron은 `Authorization: Bearer ${CRON_SECRET}` 헤더로 호출한다.
// 수동 실행은 기존처럼 `?secret=${BATCH_SECRET}` 또는 `x-batch-secret` 헤더를 쓴다.
// 설정되지 않은 secret(빈 문자열)은 어떤 요청도 통과시키지 않는다.
function isAuthorized(request: Request): boolean {
  const cronSecret = process.env.CRON_SECRET || '';
  const batchSecret = process.env.BATCH_SECRET || '';

  const authHeader = request.headers.get('authorization') || '';
  const bearer = authHeader.toLowerCase().startsWith('bearer ')
    ? authHeader.slice(7).trim()
    : '';

  if (cronSecret && bearer === cronSecret) return true;

  if (batchSecret) {
    const { searchParams } = new URL(request.url);
    const querySecret = searchParams.get('secret') || '';
    const headerSecret = request.headers.get('x-batch-secret') || '';
    if (querySecret === batchSecret || headerSecret === batchSecret || bearer === batchSecret) {
      return true;
    }
  }

  return false;
}

function parseIntParam(value: string | null, fallback: number, min: number, max: number): number {
  const parsed = Number.parseInt(value || '', 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

// ── 온통청년 API ──────────────────────────────────────
async function fetchPoliciesFromApi(
  page: number,
  pageSize: number = API_PAGE_SIZE
): Promise<{ policies: YouthPolicyRaw[]; totalCount: number }> {
  const apiKey = process.env.YOUTH_API_KEY || '';
  if (!apiKey) throw new Error('YOUTH_API_KEY not set');

  const params = new URLSearchParams({
    apiKeyNm: apiKey,
    pageNum: String(page),
    pageSize: String(pageSize),
    rtnType: 'json',
  });

  const res = await fetch(`${YOUTH_API_URL}?${params}`, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error(`Youth API error: ${res.status}`);
  }

  const data = await res.json();

  if (data.resultCode !== 200) {
    throw new Error(`Youth API error: ${data.resultMessage}`);
  }

  return {
    policies: data.result?.youthPolicyList || [],
    totalCount: data.result?.pagging?.totCount || 0,
  };
}

// 대분류 → 카테고리 매핑
function mapCategory(lclsfNm: string): string {
  if (!lclsfNm) return '기타';
  if (lclsfNm.includes('주거')) return '주거';
  if (lclsfNm.includes('일자리')) return '취업';
  if (lclsfNm.includes('교육')) return '교육';
  if (lclsfNm.includes('금융') || lclsfNm.includes('복지') || lclsfNm.includes('문화')) return '복지·문화';
  return '기타';
}

// 중분류로 더 정밀한 카테고리 매핑
function mapCategoryPrecise(lclsfNm: string, mclsfNm: string): string {
  const combined = `${lclsfNm || ''} ${mclsfNm || ''}`;
  if (combined.includes('주거') || combined.includes('전세') || combined.includes('월세') || combined.includes('임대')) return '주거';
  if (combined.includes('취업') || combined.includes('일자리') || combined.includes('채용') || combined.includes('인턴')) return '취업';
  if (combined.includes('교육') || combined.includes('학자금') || combined.includes('훈련')) return '교육';
  if (combined.includes('금융') || combined.includes('저축') || combined.includes('대출') || combined.includes('자산')) return '금융·자산';
  if (combined.includes('복지') || combined.includes('문화') || combined.includes('건강') || combined.includes('심리')) return '복지·문화';
  return mapCategory(lclsfNm);
}

// 신청기간 파싱 (예: "20260812 ~ 20260814")
function parseApplyDates(aplyYmd: string): { start: string | null; end: string | null } {
  if (!aplyYmd || !aplyYmd.trim()) return { start: null, end: null };

  const parts = aplyYmd.split('~').map((s) => s.trim());
  const formatDate = (d: string) => {
    const clean = d.replace(/\s/g, '');
    if (clean.length !== 8) return null;
    return `${clean.slice(0, 4)}-${clean.slice(4, 6)}-${clean.slice(6, 8)}`;
  };

  return {
    start: parts[0] ? formatDate(parts[0]) : null,
    end: parts[1] ? formatDate(parts[1]) : null,
  };
}

// 지역 추출 (기관명에서)
function extractRegions(raw: YouthPolicyRaw): string[] {
  const instName = raw.rgtrHghrkInstCdNm || raw.sprvsnInstCdNm || '';
  const regions: string[] = [];

  const REGION_MAP: Record<string, string> = {
    '서울': '서울특별시', '부산': '부산광역시', '대구': '대구광역시',
    '인천': '인천광역시', '광주': '광주광역시', '대전': '대전광역시',
    '울산': '울산광역시', '세종': '세종특별자치시', '경기': '경기도',
    '강원': '강원특별자치도', '충북': '충청북도', '충남': '충청남도',
    '전북': '전북특별자치도', '전남': '전라남도', '경북': '경상북도',
    '경남': '경상남도', '제주': '제주특별자치도',
    '전남광주': '전남광주통합특별시',
  };

  for (const [key, value] of Object.entries(REGION_MAP)) {
    if (instName.includes(key)) {
      regions.push(value);
      break;
    }
  }

  // 중앙부처 등은 전국
  if (regions.length === 0) {
    const centralOrgs = ['고용노동부', '중소벤처기업부', '국토교통부', '금융위원회', '서민금융진흥원', '한국장학재단'];
    if (centralOrgs.some((o) => instName.includes(o))) {
      regions.push('전국');
    }
  }

  return regions.length > 0 ? regions : ['전국'];
}

function buildRawEligibility(raw: YouthPolicyRaw): string | null {
  return (
    [raw.addAplyQlfcCndCn, raw.ptcpPrpTrgtCn, raw.earnEtcCn].filter(Boolean).join(' / ') || null
  );
}

// Claude API로 자격요건 정규화 (선택적)
async function normalizeWithClaude(raw: YouthPolicyRaw): Promise<NormalizedFields | null> {
  const claudeApiKey = process.env.CLAUDE_API_KEY || '';
  if (!claudeApiKey) return null;

  const prompt = `아래 청년정책 정보를 분석해서 JSON으로 변환해줘.

정책명: ${raw.plcyNm}
대분류: ${raw.lclsfNm} / 중분류: ${raw.mclsfNm}
지원내용: ${raw.plcySprtCn}
자격조건: ${raw.addAplyQlfcCndCn}
참여제한: ${raw.ptcpPrpTrgtCn}
소득조건코드: ${raw.earnCndSeCd} (최소: ${raw.earnMinAmt}, 최대: ${raw.earnMaxAmt}, 기타: ${raw.earnEtcCn})

아래 JSON 형식으로만 응답해. 확실하지 않은 필드는 null로:
{
  "income_pct": number | null,
  "employment": string[] | null,
  "housing_req": string | null,
  "education": string | null,
  "subcategory": string | null,
  "needs_review": boolean
}`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': claudeApiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 300,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!res.ok) return null;

    const data = await res.json();
    const text = data.content?.[0]?.text || '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;

    return JSON.parse(jsonMatch[0]) as NormalizedFields;
  } catch {
    return null;
  }
}

// ── Supabase 조회 ─────────────────────────────────────
// 기존 행을 api_id 기준으로 모아둔다. 원문이 그대로면 Claude 호출을 건너뛰고
// 이미 정규화된 값을 재사용하기 위함이다.
async function fetchExistingPolicies(supabaseAdmin: SupabaseClient): Promise<Map<string, ExistingPolicy>> {
  const existing = new Map<string, ExistingPolicy>();
  const pageSize = 1000;

  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabaseAdmin
      .from('policies')
      .select(
        'id, api_id, name, summary, benefit, raw_eligibility, subcategory, income_pct, employment, housing_req, education, needs_review, fetched_at'
      )
      .order('api_id', { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      console.error('Existing policies fetch error:', error);
      break;
    }
    if (!data || data.length === 0) break;

    for (const row of data as ExistingPolicy[]) {
      if (row.api_id) existing.set(row.api_id, row);
    }
    if (data.length < pageSize) break;
  }

  return existing;
}

interface PolicyRow {
  api_id: string;
  name: string;
  summary: string;
  category: string;
  subcategory: string | null;
  min_age: number | null;
  max_age: number | null;
  regions: string[];
  income_pct: number | null;
  employment: string[];
  housing_req: string | null;
  education: string | null;
  marriage: null;
  benefit: string;
  how_to_apply: string | null;
  apply_start: string | null;
  apply_end: string | null;
  apply_url: string | null;
  org_name: string | null;
  status: 'active';
  needs_review: boolean;
  raw_eligibility: string | null;
  source_url: string;
  fetched_at: string;
}

// 원문이 그대로면 기존 정규화 결과를 그대로 쓴다.
function pickNormalizedFromExisting(existing: ExistingPolicy): NormalizedFields {
  return {
    income_pct: existing.income_pct ?? null,
    employment: existing.employment ?? [],
    housing_req: existing.housing_req ?? null,
    education: existing.education ?? null,
    subcategory: existing.subcategory ?? null,
    needs_review: existing.needs_review ?? true,
  };
}

function isUnchanged(raw: YouthPolicyRaw, existing: ExistingPolicy): boolean {
  return (
    (existing.name ?? '') === (raw.plcyNm || '') &&
    (existing.summary ?? '') === (raw.plcyExplnCn || '') &&
    (existing.benefit ?? '') === (raw.plcySprtCn || '') &&
    (existing.raw_eligibility ?? null) === buildRawEligibility(raw)
  );
}

// ── 배치 실행 ─────────────────────────────────────────
export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const startedAt = Date.now();
  const { searchParams } = new URL(request.url);

  // 청크 실행: ?page=1&limit=5 → 1페이지부터 5페이지(=500건)까지만 처리
  const startPage = parseIntParam(searchParams.get('page'), 1, 1, MAX_API_PAGES);
  const maxPages = parseIntParam(searchParams.get('limit'), MAX_API_PAGES, 1, MAX_API_PAGES);
  // ?force=1 → 원문이 그대로여도 Claude로 다시 정규화
  const force = searchParams.get('force') === '1';

  let supabaseAdmin: SupabaseClient;
  try {
    supabaseAdmin = getSupabaseAdmin();
  } catch (e) {
    return NextResponse.json({ error: 'Batch failed', message: String(e) }, { status: 500 });
  }

  try {
    const existing = await fetchExistingPolicies(supabaseAdmin);

    const allPolicies: YouthPolicyRaw[] = [];
    let totalCount = 0;
    let pagesFetched = 0;
    let lastFetchedPage = startPage - 1;
    // fetchComplete = 1페이지부터 API 목록 끝까지 전부 받아온 실행인지
    // (이 경우에만 'API에서 사라진 정책' 정리를 수행한다)
    let fetchComplete = false;
    let timedOut = false;

    const lastPage = Math.min(MAX_API_PAGES, startPage + maxPages - 1);
    const pageNumbers: number[] = [];
    for (let page = startPage; page <= lastPage; page++) pageNumbers.push(page);

    // 100건씩 순차로 받으면 30페이지에서 60초를 넘길 수 있어 몇 장씩 병렬로 받는다.
    let apiEndPage: number | null = null; // 100건 미만이 나온 마지막 페이지
    let fetchFailed = false;

    for (let i = 0; i < pageNumbers.length; i += FETCH_CONCURRENCY) {
      if (Date.now() - startedAt > TIME_BUDGET_MS) {
        timedOut = true;
        break;
      }

      const group = pageNumbers.slice(i, i + FETCH_CONCURRENCY);
      const settled = await Promise.allSettled(
        group.map((page) => fetchPoliciesFromApi(page, API_PAGE_SIZE))
      );

      for (let g = 0; g < settled.length; g++) {
        const page = group[g];
        const result = settled[g];

        if (result.status === 'rejected') {
          console.error('Youth API page fetch error:', page, result.reason);
          fetchFailed = true;
          break;
        }

        if (apiEndPage !== null) break; // 이미 목록 끝을 지난 페이지

        const { policies, totalCount: total } = result.value;
        if (total) totalCount = total;
        pagesFetched++;
        lastFetchedPage = page;
        if (policies.length < API_PAGE_SIZE) apiEndPage = page;
        allPolicies.push(...policies);
      }

      if (fetchFailed || apiEndPage !== null) break;
    }

    // 1페이지부터 끝까지 빈틈없이 받아온 경우에만 전체 목록 확보로 본다.
    fetchComplete = startPage === 1 && !fetchFailed && apiEndPage !== null;

    if (fetchFailed && allPolicies.length === 0) {
      return NextResponse.json(
        { error: 'Youth API fetch failed', startPage, elapsedMs: Date.now() - startedAt },
        { status: 502 }
      );
    }

    // 오래된 것부터 처리해, 시간 예산에 걸려도 다음 실행이 이어서 채우도록 한다.
    const ordered = [...allPolicies].sort((a, b) => {
      const ea = existing.get(a.plcyNo);
      const eb = existing.get(b.plcyNo);
      const ta = ea?.fetched_at ? Date.parse(ea.fetched_at) : 0;
      const tb = eb?.fetched_at ? Date.parse(eb.fetched_at) : 0;
      return ta - tb;
    });

    let processed = 0;
    let upserted = 0;
    let reused = 0;
    let normalized = 0;
    let failed = 0;
    let batch: PolicyRow[] = [];

    const flush = async () => {
      if (batch.length === 0) return;
      const { error } = await supabaseAdmin
        .from('policies')
        .upsert(batch, { onConflict: 'api_id' });
      if (error) {
        console.error('Upsert batch error:', error);
        failed += batch.length;
      } else {
        upserted += batch.length;
      }
      batch = [];
    };

    for (const raw of ordered) {
      if (Date.now() - startedAt > TIME_BUDGET_MS) {
        timedOut = true;
        break;
      }

      try {
        const prior = existing.get(raw.plcyNo);
        let fields: NormalizedFields | null = null;

        if (prior && !force && isUnchanged(raw, prior)) {
          fields = pickNormalizedFromExisting(prior);
          reused++;
        } else {
          fields = await normalizeWithClaude(raw);
          if (fields) normalized++;
        }

        const category = mapCategoryPrecise(raw.lclsfNm, raw.mclsfNm);
        const dates = parseApplyDates(raw.aplyYmd);
        const minAge = raw.sprtTrgtAgeLmtYn === 'Y' ? parseInt(raw.sprtTrgtMinAge) || null : null;
        const maxAge = raw.sprtTrgtAgeLmtYn === 'Y' ? parseInt(raw.sprtTrgtMaxAge) || null : null;

        batch.push({
          api_id: raw.plcyNo,
          name: raw.plcyNm,
          summary: raw.plcyExplnCn || '',
          category,
          subcategory: fields?.subcategory || raw.mclsfNm || null,
          min_age: minAge,
          max_age: maxAge,
          regions: extractRegions(raw),
          income_pct: fields?.income_pct ?? null,
          employment: fields?.employment ?? [],
          housing_req: fields?.housing_req ?? null,
          education: fields?.education ?? null,
          marriage: null,
          benefit: raw.plcySprtCn || '',
          how_to_apply: raw.plcyAplyMthdCn || null,
          apply_start: dates.start,
          apply_end: dates.end,
          apply_url: raw.aplyUrlAddr || raw.refUrlAddr1 || null,
          org_name: raw.operInstCdNm || raw.sprvsnInstCdNm || null,
          status: 'active' as const,
          needs_review: fields?.needs_review ?? true,
          raw_eligibility: buildRawEligibility(raw),
          source_url: 'https://www.youthcenter.go.kr',
          fetched_at: new Date().toISOString(),
        });

        processed++;

        if (batch.length >= UPSERT_BATCH_SIZE) {
          await flush();
        }
      } catch (e) {
        console.error('Processing error:', raw.plcyNo, e);
        failed++;
      }
    }

    await flush();

    // ── 마감된 정책 status → 'closed' 처리 ──
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const { error: expErr, count: expiredCount } = await supabaseAdmin
      .from('policies')
      .update({ status: 'closed' }, { count: 'exact' })
      .eq('status', 'active')
      .lt('apply_end', today)
      .not('apply_end', 'is', null);
    if (expErr) console.error('Expire update error:', expErr);

    // ── API에서 사라진 정책 status → 'closed' 처리 ──
    // 전체 목록을 다 받아온 실행에서만 수행한다. 청크 실행에서 돌리면
    // 이번에 가져오지 않은 정책을 전부 마감 처리하는 사고가 난다.
    let orphanedCount = 0;
    if (fetchComplete && allPolicies.length > 0) {
      const fetchedApiIds = new Set(allPolicies.map((p) => p.plcyNo));
      const activeRows: { id: string; api_id: string }[] = [];

      for (let from = 0; ; from += 1000) {
        const { data, error } = await supabaseAdmin
          .from('policies')
          .select('id, api_id')
          .eq('status', 'active')
          .order('id', { ascending: true })
          .range(from, from + 999);
        if (error) {
          console.error('Active policies fetch error:', error);
          break;
        }
        if (!data || data.length === 0) break;
        activeRows.push(...(data as { id: string; api_id: string }[]));
        if (data.length < 1000) break;
      }

      const orphanIds = activeRows.filter((row) => !fetchedApiIds.has(row.api_id)).map((r) => r.id);
      if (orphanIds.length > 0) {
        for (let i = 0; i < orphanIds.length; i += UPSERT_BATCH_SIZE) {
          const slice = orphanIds.slice(i, i + UPSERT_BATCH_SIZE);
          const { error: orphErr } = await supabaseAdmin
            .from('policies')
            .update({ status: 'closed' })
            .in('id', slice);
          if (orphErr) {
            console.error('Orphan update error:', orphErr);
            break;
          }
        }
        orphanedCount = orphanIds.length;
      }
    }

    return NextResponse.json({
      success: true,
      startPage,
      pagesFetched,
      totalCount,
      fetchComplete,
      timedOut,
      fetched: allPolicies.length,
      existing: existing.size,
      processed,
      upserted,
      reused,
      normalized,
      failed,
      remaining: Math.max(0, allPolicies.length - processed),
      expired: expiredCount ?? 0,
      orphaned: orphanedCount,
      nextPage: apiEndPage !== null ? null : lastFetchedPage + 1,
      // 청크 실행 시에는 nextPage로 이어서 호출하면 된다. (예: ?page=6&limit=5)
      elapsedMs: Date.now() - startedAt,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    console.error('Batch error:', e);
    return NextResponse.json(
      { error: 'Batch failed', message: String(e), elapsedMs: Date.now() - startedAt },
      { status: 500 }
    );
  }
}
