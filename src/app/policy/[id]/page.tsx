import type { Metadata } from 'next';
import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import Card from '@/components/Card';
import PolicyEditorial from '@/components/PolicyEditorial';
import SeriesNextSteps from '@/components/SeriesNextSteps';
import CompareAddButton from '@/components/CompareAddButton';
import { fetchLightPolicies, fetchSimilarPolicies, getSupabase } from '@/lib/supabase';
import type { Policy } from '@/lib/types';
import { policyNextSteps } from '@/lib/nextSteps';
import { faq, policyQuality, serverNow } from '@/lib/editorial';
import { policyDescription } from '@/lib/policyDescription';

// 정책 목록(배치)은 하루 한 번 갱신되고, 상세 페이지는 정책 2,000여 건의 페이지를
// 크롤러·봇이 자주 찾는다. 요청마다 서버렌더 + Supabase 셀 3번을 태우지 않도록 ISR 로
// 캐시하고 하루 4번(6시간)만 다시 그린다. 첫 방문에 한 번 생성된 뒤에는 CDN 캐시에서 나간다.
export const revalidate = 21600;

/**
 * 빌드 때는 최신 정책 몇 건만 미리 그리고 나머지 2,000여 건은 첫 요청 때 ISR 로 만든다.
 * generateStaticParams 가 없으면 Next 는 이 라우트를 동적(ƒ)으로 분류해 revalidate 를
 * 적용하지 않고 요청마다 서버렌더한다(실제로 빌드 후 Cache-Control 이 no-store 였다).
 */
const PRERENDER_COUNT = 24;
export async function generateStaticParams(): Promise<Array<{ id: string }>> {
  try {
    const policies = await fetchLightPolicies();
    return policies.slice(0, PRERENDER_COUNT).map((p) => ({ id: p.id }));
  } catch {
    return [];
  }
}

/** generateMetadata 와 본문이 같은 정책을 두 번 조회하지 않도록 요청 단위로 캐시한다. */
const getPolicy = cache(async (id: string): Promise<Policy | null> => {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('policies')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) return null;
  return data as Policy;
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = await getPolicy(id);
  if (!p) return { title: '정책을 찾을 수 없습니다', robots: { index: false, follow: true } };

  const quality = policyQuality(p);
  const description = policyDescription(p, new Date(serverNow()));

  // 원문이 지나치게 빈약한 페이지, 그리고 이미 마감(closed)된 정책은 색인하지 않는다.
  // 마감된 페이지를 그대로 두면 "만료된 얇은 콘텐츠"로 평가받아 사이트 전체 품질에 불리하다.
  // 페이지 자체는 열어 두고 링크만 따라가게 한다(follow).
  const noindex = quality.thin || p.status === 'closed';

  return {
    title: p.name,
    description,
    alternates: { canonical: `/policy/${id}` },
    robots: noindex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : { index: true, follow: true },
    openGraph: {
      title: p.name,
      description,
      url: `https://youth.moduncalc.com/policy/${id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: p.name,
      description,
    },
  };
}

const CATEGORY_COLORS: Record<string, string> = {
  '주거': 'bg-[#FFF3E0] text-[#E65100]',
  '취업': 'bg-[#E3F2FD] text-[#1565C0]',
  '금융·자산': 'bg-green-bg text-[#2E7D32]',
  '교육': 'bg-violet-weak text-violet',
  '복지·문화': 'bg-[#FCE4EC] text-[#C62828]',
};

export default async function PolicyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await getPolicy(id);
  if (!p) notFound();

  const now = serverNow();
  const colorClass = CATEGORY_COLORS[p.category] || 'bg-primary-bg text-primary';
  const nextSteps = policyNextSteps(p.category);
  const similar = await fetchSimilarPolicies(p);
  const questions = faq(p, now);

  const endTs = p.apply_end ? new Date(`${p.apply_end.slice(0, 10)}T23:59:59+09:00`).getTime() : null;
  const left = endTs == null || Number.isNaN(endTs) ? null : Math.ceil((endTs - now) / 86_400_000);

  const pageUrl = `https://youth.moduncalc.com/policy/${id}`;

  // 요약과 지원 내용이 같은 문장인 경우가 많다(공공데이터 특성). 같은 글을 두 번 보여 주지 않는다.
  const summaryText = (p.summary ?? '').trim();
  const benefitText = (p.benefit ?? '').trim();
  const showSummary =
    summaryText.length > 0 && summaryText.length < 600 && summaryText !== benefitText;

  return (
    <>
      <FaqJsonLd items={questions} />
      <BreadcrumbJsonLd
        items={[
          { name: '모든 지원금', url: 'https://youth.moduncalc.com' },
          { name: '정책 목록', url: 'https://youth.moduncalc.com/policies' },
          { name: p.name, url: pageUrl },
        ]}
      />

      <nav aria-label="위치" className="mb-3 text-[11.5px] text-muted">
        <Link href="/" className="text-muted no-underline hover:text-primary">홈</Link>
        <span className="mx-1">/</span>
        <Link href="/policies" className="text-muted no-underline hover:text-primary">정책 목록</Link>
        <span className="mx-1">/</span>
        <span className="text-text">{p.category}</span>
      </nav>

      <div className="mb-4">
        <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold mb-2 ${colorClass}`}>
          {p.category}{p.subcategory ? ` · ${p.subcategory.split(',')[0]}` : ''}
        </span>
        <h1 className="text-2xl font-extrabold leading-tight">{p.name}</h1>
        {p.org_name && <p className="text-sm text-muted mt-1">{p.org_name}</p>}
        {(p.min_age != null || p.max_age != null || (p.regions ?? []).length > 0) && (
          <p className="text-[12px] text-muted mt-1.5">
            {p.min_age != null || p.max_age != null
              ? `${p.min_age != null ? `만 ${p.min_age}세` : ''}${p.min_age != null && p.max_age != null ? '~' : ''}${p.max_age != null ? `만 ${p.max_age}세` : ''}`
              : '연령 기준 미표시'}
            {(p.regions ?? []).length > 0 && ` · ${(p.regions ?? []).join('·')}`}
          </p>
        )}
      </div>

      {showSummary && (
        <Card>
          <h2 className="text-base font-bold mb-2">정책 요약</h2>
          <p className="text-sm text-text leading-relaxed">{p.summary}</p>
        </Card>
      )}

      <Card>
        <h2 className="text-base font-bold mb-3">지원 내용</h2>
        <div className="bg-primary-bg rounded-xl p-4">
          <p className="text-sm font-semibold text-primary-d whitespace-pre-line">{p.benefit}</p>
        </div>
        {p.raw_eligibility && (
          <div className="mt-3 p-3 bg-[#F7F8FA] rounded-lg">
            <p className="text-[11px] font-bold text-text mb-1">공고 원문 — 자격 요건</p>
            <p className="text-[11.5px] text-muted leading-relaxed whitespace-pre-line">{p.raw_eligibility}</p>
          </div>
        )}
      </Card>

      <Card>
        <h2 className="text-base font-bold mb-3">신청 기간과 접수처</h2>
        {left != null && (
          <div
            className={`rounded-lg p-3 mb-3 text-sm font-semibold ${
              left < 0
                ? 'bg-[#f3f5f9] text-muted'
                : left <= 7
                  ? 'bg-amber-bg text-amber'
                  : left <= 30
                    ? 'bg-primary-bg text-primary'
                    : 'bg-green-bg text-green'
            }`}
          >
            {left < 0 ? '이번 회차 접수 마감' : left === 0 ? '오늘 마감!' : `마감까지 D-${left}`}
            <span className="font-normal ml-2">({p.apply_end!.replace(/-/g, '.')}까지)</span>
          </div>
        )}
        <dl className="text-[12.5px] space-y-1.5 mb-3">
          <div className="flex gap-2">
            <dt className="w-16 shrink-0 text-muted">접수 기간</dt>
            <dd className="text-text">
              {(p.apply_start ?? '미정').replace(/-/g, '.')} ~ {(p.apply_end ?? '공고 확인').replace(/-/g, '.')}
            </dd>
          </div>
          {p.org_name && (
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-muted">운영 기관</dt>
              <dd className="text-text">{p.org_name}</dd>
            </div>
          )}
        </dl>
        <div className="flex flex-wrap gap-2">
          {p.apply_url && (
            <a
              href={p.apply_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-d transition-colors no-underline"
            >
              공식 사이트에서 확인 →
            </a>
          )}
          <a
            href="https://www.youthcenter.go.kr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-4 py-2.5 bg-surface border border-line text-text rounded-xl text-sm font-semibold hover:border-primary/50 transition-colors no-underline"
          >
            온통청년에서 원문 보기
          </a>
          {p.apply_end && left != null && left >= 0 && (
            <a
              href={`/api/ics?id=${p.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-surface border border-line text-text rounded-xl text-sm font-semibold hover:border-primary/50 transition-colors no-underline"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M8 3v4M16 3v4M3 10h18" strokeLinecap="round" />
              </svg>
              마감일 캘린더에 저장(.ics)
            </a>
          )}
          <CompareAddButton id={p.id} name={p.name} wide />
        </div>
        {p.apply_end && left != null && left >= 0 && (
          <p className="text-[11px] text-muted mt-2 leading-relaxed">
            캘린더 파일을 열면 {p.apply_end.replace(/-/g, '.')} 마감 일정이 하루 전 오전 9시 알림과
            함께 저장됩니다.
          </p>
        )}
      </Card>

      <PolicyEditorial policy={p} now={now} similar={similar} />

      <SeriesNextSteps
        steps={nextSteps}
        note="이 정책을 신청하기 전후로 필요한 계산·점검·서류 작성을 같은 운영자의 사이트에서 바로 할 수 있습니다."
      />

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-xs text-muted leading-relaxed">
        본 정보는 참고용이며, 최종 자격·신청은{' '}
        <strong className="text-text">공식 사이트</strong>에서 확인하세요.
        <br />
        출처:{' '}
        <a
          href={p.source_url || 'https://www.youthcenter.go.kr'}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary no-underline hover:underline"
        >
          한국고용정보원 온통청년
        </a>
        {' '}· 최종 갱신: {p.updated_at?.slice(0, 10).replace(/-/g, '.')}
        <br />
        이 페이지의 해석·주의사항·서류 안내는 공개된 제도 정보를 바탕으로 모든 지원금이 직접 정리한
        내용이며, 지원 여부를 보장하지 않습니다.
      </div>
    </>
  );
}
