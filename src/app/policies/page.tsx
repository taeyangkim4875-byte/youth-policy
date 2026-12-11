import type { Metadata } from 'next';
import Link from 'next/link';
import { fetchLightPolicies } from '@/lib/supabase';
import PolicyList from './PolicyList';
import PolicyNotice from '@/components/PolicyNotice';
import SavedConditionBanner from '@/components/SavedConditionBanner';
import Card from '@/components/Card';
import { countByCategory, filterListPolicies, LIST_PAGE_SIZE } from '@/lib/policyList';

// 배치가 하루 한 번 갱신되므로 1시간마다 ISR로 다시 만든다.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: '청년 지원금 전체 목록 — 지금 신청되는 것만',
  description:
    '같은 이름의 사업이 지역마다 따로 있어서, 카드에 붙은 지역부터 보면 헷갈리지 않아요. 마감이 급한 것만 보고 싶으면 마감 임박 목록으로 넘어가면 돼요.',
  alternates: { canonical: '/policies' },
  openGraph: {
    title: '청년 지원금 전체 목록 — 지금 신청되는 것만',
    description:
      '같은 이름의 사업이 지역마다 따로 있어서, 카드에 붙은 지역부터 보면 헷갈리지 않아요. 마감이 급한 것만 보고 싶으면 마감 임박 목록으로 넘어가면 돼요.',
    url: 'https://youth.moduncalc.com/policies',
  },
};

/** 실시간 목록이 비어 있을 때 보여 줄 대표 가이드. 빈 목록 화면을 그대로 두지 않는다. */
const FALLBACK_LINKS = [
  { href: '/guide/housing', label: '청년 월세·이사비 지원' },
  { href: '/guide/finance', label: '청년도약계좌 vs 청년미래적금' },
  { href: '/guide/job-seeker', label: '취준생이 받을 수 있는 지원금' },
  { href: '/guide/housing-loan', label: '청년 전세대출 3종 비교' },
  { href: '/guide/seoul', label: '서울 청년 정책 조합' },
  { href: '/guide/newlywed', label: '신혼부부 정책 조합' },
];

export default async function PoliciesPage() {
  // 경량 필드만 읽는다. 전체 레코드를 그대로 넘기면 직렬화 데이터가 3MB를 넘었다.
  const policies = await fetchLightPolicies();

  // 첫 화면은 기본 필터의 30건만 HTML 로 그린다. 나머지는 /api/policies 로 이어 받는다.
  const firstPage = filterListPolicies(policies, { cat: '전체', region: '전체' });
  const initialItems = firstPage.slice(0, LIST_PAGE_SIZE);
  const initialCounts = countByCategory(policies);

  return (
    <>
      <div className="mb-5">
        <h1 className="text-[22px] font-extrabold leading-tight">
          청년정책 <span className="text-primary">전체 목록</span>
        </h1>
        <p className="text-[13px] text-muted mt-1.5">
          분야별로 현재 신청 가능한 청년 정책을 확인하세요.
        </p>
        {policies.length > 0 && (
          <p className="text-[11.5px] text-muted mt-1">
            현재 {policies.length.toLocaleString('ko-KR')}건 · 한국고용정보원 온통청년 공공데이터를
            매일 새벽에 갱신합니다.
          </p>
        )}
      </div>

      {policies.length > 0 && (
        <SavedConditionBanner context="list" />
      )}

      {policies.length > 0 && (
        <Card className="mb-4">
          <p className="text-[12.5px] text-text leading-relaxed mb-2">
            목록에는 중앙정부 사업과 지자체 사업이 함께 들어 있습니다. 같은 이름의 사업이 여러
            지역에 흩어져 있는 경우가 많아서, 카드에 표시된 지역을 먼저 보시는 편이 빠릅니다.
          </p>
          <p className="text-[11.5px] text-muted leading-relaxed">
            각 정책을 누르면 자격 요약, 신청 전 주의사항, 준비 서류와 절차, 비슷한 다른 지원금까지
            함께 정리되어 있습니다. 마감이 급한 사업만 보려면{' '}
            <Link href="/deadline" className="text-primary font-semibold no-underline hover:underline">
              마감 임박 목록
            </Link>
            을, 같은 목적의 사업 중복 여부는{' '}
            <Link href="/guide/overlap" className="text-primary font-semibold no-underline hover:underline">
              중복 수혜 기준표
            </Link>
            를 확인하세요.
          </p>
        </Card>
      )}

      {policies.length > 0 ? (
        <PolicyList
          initialItems={initialItems}
          initialTotal={firstPage.length}
          initialCounts={initialCounts}
        />
      ) : (
        <>
          <PolicyNotice context="list" />

          <section className="mt-6">
            <h2 className="text-[15px] font-extrabold text-text mb-2">
              목록을 기다리는 동안, 많이 찾는 제도부터
            </h2>
            <p className="text-[12px] text-muted leading-relaxed mb-3">
              실시간 정책 목록은 매일 새벽에 갱신됩니다. 그동안 자격 요건과 신청 방법을
              정리해 둔 가이드에서 먼저 확인하실 수 있습니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {FALLBACK_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block bg-surface border border-line rounded-[var(--radius)] p-3 no-underline hover:border-primary/50 transition-colors"
                >
                  <span className="text-[12.5px] font-bold text-text">{l.label}</span>
                </Link>
              ))}
            </div>
            <Link
              href="/guide"
              className="inline-block mt-3 text-[12px] text-primary font-semibold no-underline hover:underline"
            >
              가이드 19편 전체 보기 →
            </Link>
          </section>
        </>
      )}
    </>
  );
}
