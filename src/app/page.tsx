import MatchingForm from '@/components/MatchingForm';
import QuickMatch from '@/components/QuickMatch';
import DeadlineBanner from '@/components/DeadlineBanner';
import { WebSiteJsonLd, WebAppJsonLd, FaqJsonLd } from '@/components/JsonLd';
import PolicyNotice from '@/components/PolicyNotice';
import { fetchAllPolicies } from '@/lib/supabase';
import Link from 'next/link';

// 배치가 하루 한 번 갱신되므로 1시간마다 ISR로 다시 만든다.
export const revalidate = 3600;

export default async function HomePage() {
  const policies = await fetchAllPolicies();
  const hasPolicies = policies.length > 0;

  return (
    <>
      <WebSiteJsonLd />
      <WebAppJsonLd />
      <FaqJsonLd
        items={[
          {
            q: '모든 지원금은 무료인가요?',
            a: '네, 완전히 무료입니다. 회원가입 없이 조건만 입력하면 바로 결과를 확인할 수 있습니다.',
          },
          {
            q: '입력한 개인정보는 저장되나요?',
            a: '아닙니다. 모든 매칭은 브라우저에서 처리되며, 입력한 조건은 서버에 전송되거나 저장되지 않습니다.',
          },
          {
            q: '매칭 결과가 곧 신청 자격을 보장하나요?',
            a: '아닙니다. 매칭 결과는 참고용이며, 최종 자격 확인과 신청은 각 정책의 공식 사이트에서 해야 합니다.',
          },
        ]}
      />

      <div className="mb-5">
        <h1 className="text-[22px] font-extrabold leading-tight">
          내가 놓치고 있는 <span className="text-primary">지원금</span>,<br />바로 찾아드립니다
        </h1>
        <p className="text-[13px] text-muted mt-1.5">
          {hasPolicies
            ? '출생연도와 지역, 취업 상태만 입력하시면 받을 수 있는 청년 지원금을 바로 알려드립니다.'
            : '지금은 정책 목록을 준비하고 있습니다. 그동안은 정리해 둔 가이드에서 확인하실 수 있어요.'}
        </p>
      </div>

      {hasPolicies ? (
        <>
          <DeadlineBanner policies={policies} />

          <QuickMatch policies={policies} />

          {/* 구분선 */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-line" />
            <span className="text-[11px] text-muted font-semibold">또는 조건을 직접 입력</span>
            <div className="flex-1 h-px bg-line" />
          </div>

          <MatchingForm policies={policies} />
        </>
      ) : (
        <div className="mb-5">
          <PolicyNotice context="home" />
        </div>
      )}

      {/* 가이드 섹션 */}
      <div className="mt-5">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-[15px] font-extrabold text-text">정책 가이드</h2>
          <Link href="/guide" className="text-[11px] text-primary font-semibold no-underline hover:underline">
            전체보기
          </Link>
        </div>

        {/* 인기 가이드 */}
        <div className="space-y-2 mb-3">
          <Link
            href="/guide/seoul"
            className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
          >
            <span className="text-[13px] font-bold text-text">
              서울 청년이면 이것까지 받을 수 있습니다 — 동시 수혜 가능 정책 조합
            </span>
            <p className="text-[11px] text-muted mt-0.5">
              월세·이사비·적금·교통비 중복 수령 가이드
            </p>
          </Link>

          <Link
            href="/guide/housing"
            className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
          >
            <span className="text-[13px] font-bold text-text">
              청년 주거정책 신청 가이드 — 월세 지원부터 전세임대까지
            </span>
            <p className="text-[11px] text-muted mt-0.5">
              자격 요건·서류·신청 방법 한 번에 정리
            </p>
          </Link>

          <Link
            href="/guide/finance"
            className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
          >
            <span className="text-[13px] font-bold text-text">
              청년도약계좌 vs 청년미래적금, 뭐가 유리할까?
            </span>
            <p className="text-[11px] text-muted mt-0.5">
              기여금·금리·만기 금액 비교 정리
            </p>
          </Link>
        </div>

        {/* 상황별 */}
        <p className="text-[11px] font-bold text-muted mb-1.5">상황별 가이드</p>
        <div className="grid grid-cols-2 gap-1.5 mb-3">
          <Link href="/guide/first-independence" className="bg-surface border border-line rounded-lg p-2.5 hover:border-primary/40 transition-colors no-underline">
            <span className="text-[12px] font-bold text-text block">처음 독립할 때</span>
            <span className="text-[10px] text-muted">전입신고부터 정책까지</span>
          </Link>
          <Link href="/guide/job-seeker" className="bg-surface border border-line rounded-lg p-2.5 hover:border-primary/40 transition-colors no-underline">
            <span className="text-[12px] font-bold text-text block">취준생이라면</span>
            <span className="text-[10px] text-muted">구직 중 받을 수 있는 정책</span>
          </Link>
          <Link href="/guide/first-job" className="bg-surface border border-line rounded-lg p-2.5 hover:border-primary/40 transition-colors no-underline">
            <span className="text-[12px] font-bold text-text block">사회초년생이라면</span>
            <span className="text-[10px] text-muted">첫 직장에서 챙길 정책</span>
          </Link>
          <Link href="/guide/newlywed" className="bg-surface border border-line rounded-lg p-2.5 hover:border-primary/40 transition-colors no-underline">
            <span className="text-[12px] font-bold text-text block">결혼 준비 중이라면</span>
            <span className="text-[10px] text-muted">신혼부부 정책 총정리</span>
          </Link>
        </div>

        {/* 신청 실전 */}
        <p className="text-[11px] font-bold text-muted mb-1.5">신청할 때 꼭 보세요</p>
        <div className="space-y-1.5 mb-3">
          <Link href="/guide/terms" className="flex items-center gap-2 bg-surface border border-line rounded-lg p-2.5 hover:border-primary/40 transition-colors no-underline">
            <span className="text-[12px] font-bold text-text">중위소득? 무주택? 정책 용어 쉽게 풀기</span>
          </Link>
          <Link href="/guide/checklist" className="flex items-center gap-2 bg-surface border border-line rounded-lg p-2.5 hover:border-primary/40 transition-colors no-underline">
            <span className="text-[12px] font-bold text-text">정책 신청 서류 준비 가이드</span>
          </Link>
          <Link href="/guide/common-mistakes" className="flex items-center gap-2 bg-surface border border-line rounded-lg p-2.5 hover:border-primary/40 transition-colors no-underline">
            <span className="text-[12px] font-bold text-text">신청할 때 흔히 하는 실수 7가지</span>
          </Link>
          <Link href="/guide/income-check" className="flex items-center gap-2 bg-surface border border-line rounded-lg p-2.5 hover:border-primary/40 transition-colors no-underline">
            <span className="text-[12px] font-bold text-text">내 소득이 중위소득 몇 %인지 확인하는 법</span>
          </Link>
        </div>

        {/* 외부 도구 */}
        <a
          href="https://moduncalc.com"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[12px] font-bold text-text">
            연봉 실수령액·적금 이자·대출 이자 계산기
          </span>
          <span className="text-[10px] text-muted ml-1.5">moduncalc.com</span>
        </a>
      </div>
    </>
  );
}
