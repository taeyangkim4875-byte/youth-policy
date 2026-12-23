import type { Metadata } from 'next';
import MatchingForm from '@/components/MatchingForm';
import QuickMatch from '@/components/QuickMatch';
import SupportDiagnosis from '@/components/SupportDiagnosis';
import DeadlineBanner from '@/components/DeadlineBanner';
import { WebSiteJsonLd, WebAppJsonLd, FaqJsonLd } from '@/components/JsonLd';
import PolicyNotice from '@/components/PolicyNotice';
import SavedConditionBanner from '@/components/SavedConditionBanner';
import { fetchLightPolicies } from '@/lib/supabase';
import { daysUntil, nowMs } from '@/lib/time';
import Link from 'next/link';

// 배치가 하루 한 번 갱신되므로 1시간마다 ISR로 다시 만든다.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: '청년 지원금, 나는 뭐 받을 수 있을까? | 모든 지원금' },
  description:
    '월 20만 원 월세 지원부터 월 50만 원 구직촉진수당, 3년 만기 청년미래적금까지. 5문항 1분 진단으로 내 조건에 맞는 2026년 청년 지원금 조합을 먼저 뽑아보세요.',
  alternates: { canonical: '/' },
  openGraph: {
    title: '청년 지원금, 나는 뭐 받을 수 있을까?',
    description:
      '월 20만 원 월세 지원부터 월 50만 원 구직촉진수당, 3년 만기 청년미래적금까지. 5문항 1분 진단으로 내 조건에 맞는 2026년 청년 지원금 조합을 먼저 뽑아보세요.',
    url: 'https://youth.moduncalc.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: '청년 지원금, 나는 뭐 받을 수 있을까?',
    description:
      '월 20만 원 월세 지원부터 월 50만 원 구직촉진수당, 3년 만기 청년미래적금까지. 1분 진단으로 내 조건에 맞는 지원금만 추려 드려요.',
  },
};

/**
 * 홈에서 바로 보여 주는 FAQ.
 * 화면에 그대로 노출되고, 같은 배열로 FAQPage 구조화 데이터를 만든다.
 * (구조화 데이터와 화면 내용이 다르면 구글 정책 위반이므로 한 곳에서만 관리한다.)
 */
const FAQS = [
  {
    q: '청년 지원금은 어디서 확인해야 하나요?',
    a: '전국 단위 정책은 온통청년(youthcenter.go.kr)에서, 지역 정책은 거주하는 시·군·구 홈페이지에서 확인하실 수 있습니다. 다만 두 곳을 함께 뒤져야 해서 놓치기 쉬우므로, 이 사이트에서 출생연도·지역·취업 상태를 입력하시면 신청 가능성이 있는 정책만 먼저 추려 드립니다.',
  },
  {
    q: '나이 기준은 만 나이인가요?',
    a: '네, 2023년 6월부터 모든 행정 기준이 만 나이로 통일되어 만 나이로 심사합니다. 대부분의 청년 정책은 만 19~34세를 기준으로 하고, 일부 지자체 사업은 만 39세까지 대상을 넓혀 운영합니다. 생년월일만 입력하시면 만 나이로 자동 계산됩니다.',
  },
  {
    q: '소득 기준은 세전인가요, 세후인가요?',
    a: '세전 소득이 기준입니다. 정책 대부분이 가구 기준 중위소득의 몇 % 이하인지로 자격을 정합니다. 2026년 기준 1인 가구 중위소득 100%는 월 약 256만 원, 150%는 월 약 385만 원입니다. 내 소득이 몇 %인지 계산하는 방법은 소득 확인 가이드에 정리해 두었습니다.',
  },
  {
    q: '부모님과 같은 집에 살면 소득이 합산되나요?',
    a: '주민등록등본상 같은 세대에 올라가 있으면 가구 소득이 합산됩니다. 독립해서 전입신고를 마치면 1인 가구로 인정되어 본인 소득만 봅니다. 같은 방을 쓰더라도 등본이 갈라져 있으면 별도 가구로 심사되므로, 신청 전에 등본을 먼저 확인하시는 편이 안전합니다.',
  },
  {
    q: '여러 지원금을 동시에 받을 수 있나요?',
    a: '사업이 서로 다르면 대부분 동시에 받으실 수 있습니다. 예를 들어 월세 지원과 이사비 지원은 각각 별개 사업이라 함께 이용할 수 있습니다. 다만 청년도약계좌와 청년미래적금은 한 사람이 함께 가질 수 없고, 같은 사업 안에서 중복 수령을 제한하거나 다른 지원을 받으면 감액되는 경우가 있으니 공고문의 중복 수혜 조항을 확인하세요.',
  },
  {
    q: '신청했다가 탈락하면 다시 신청할 수 있나요?',
    a: '다음 모집 회차에 다시 신청하실 수 있습니다. 다만 같은 사유로 반복 탈락하는 경우가 많으므로, 먼저 탈락 사유를 확인하고 소득·서류·거주 요건 중 어디가 걸렸는지 보완하는 것이 좋습니다. 자주 나오는 탈락 사유와 대처법은 별도 가이드로 정리했습니다.',
  },
  {
    q: '이 사이트의 정보는 믿을 수 있나요?',
    a: '정책 목록은 한국고용정보원 온통청년 Open API와 각 기관 공고를 바탕으로 매일 갱신합니다. 다만 제도는 예산과 공고에 따라 자주 바뀌므로, 최종 자격 확인과 신청은 반드시 각 정책의 공식 사이트에서 진행하시기 바랍니다. 본 서비스는 정부·공공기관의 공식 서비스가 아닌 비공식 민간 서비스입니다.',
  },
];

/** 2026년 기준으로 신청 문의가 가장 많은 가이드 6편. */
const TOP_GUIDES = [
  {
    href: '/guide/housing',
    tag: '주거',
    amount: '월 20만 원 × 최대 12개월',
    title: '청년 월세·이사비 지원 총정리',
    desc: '무주택·중위소득 150% 이하라면 신청 가능. 이사비는 20~40만 원 선착순.',
  },
  {
    href: '/guide/finance',
    tag: '금융',
    amount: '기여금 6~12% (월 최대 6만 원)',
    title: '청년도약계좌 vs 청년미래적금',
    desc: '3년 만기·기여금 6~12%, 도약계좌는 5년·3~6%. 갈아탈지 판단하는 계산까지.',
  },
  {
    href: '/guide/seoul',
    tag: '지역',
    amount: '연 300~400만 원대',
    title: '서울 청년이 받을 수 있는 조합',
    desc: '월세·이사비·적금·교통비를 겹쳐 받는 방법과 신청 순서.',
  },
  {
    href: '/guide/housing-loan',
    tag: '대출',
    amount: '연 1.0~2.7%',
    title: '청년 전세대출 3종 비교',
    desc: '버팀목·중기청·시중은행을 한도와 금리로 비교. 계약 전 확인 순서.',
  },
  {
    href: '/guide/job-seeker',
    tag: '취업',
    amount: '월 50만 원 × 6개월',
    title: '취준생이 받을 수 있는 지원금',
    desc: '국민취업지원제도 구직촉진수당부터 월세 지원까지 신청 순서대로.',
  },
  {
    href: '/guide/newlywed',
    tag: '신혼',
    amount: '연 1.5~2.7% 대출',
    title: '신혼부부 정책 조합 가이드',
    desc: '전세대출·특별공급·전세임대·출산 지원을 시기별로 정리.',
  },
];

/** /guide 의 6개 분류 요약. 23편 전체 구조와 숫자를 맞춰 둔다. */
const CATEGORIES = [
  {
    name: '주거',
    count: 4,
    href: '/guide/housing',
    linkLabel: '주거 가이드 보기',
    summary:
      '청년 정책에서 금액이 가장 큰 영역입니다. 월세 지원, 이사비, 전세임대, 행복주택처럼 임대료를 직접 낮춰 주는 사업과, 전세보증금을 빌려 주는 대출 상품을 나눠서 봐야 합니다. 대부분 무주택이면서 가구 소득이 중위소득 150% 이하일 때 신청할 수 있습니다.',
  },
  {
    name: '금융·자산',
    count: 2,
    href: '/guide/finance',
    linkLabel: '적금 비교 보기',
    summary:
      '목돈을 만드는 쪽은 청년도약계좌와 청년미래적금 두 갈래입니다. 청년미래적금은 3년 만기에 기여금 6~12%, 청년도약계좌는 5년 만기에 기여금 3~6%이고 둘 다 이자소득 비과세입니다. 도약계좌는 2025년 12월 31일로 신규 가입이 끝나 기존 가입자만 유지할 수 있으므로, 남은 기간과 기여금 차이를 계산해 갈아탈지 정하시는 편이 좋습니다.',
  },
  {
    name: '지역별',
    count: 3,
    href: '/guide/seoul',
    linkLabel: '지역 가이드 보기',
    summary:
      '서울·경기·부산은 자체 예산으로 운영하는 사업이 따로 있어, 같은 조건이라도 거주지에 따라 받을 수 있는 금액이 달라집니다. 지자체 사업은 모집 기간이 짧고 선착순이 많으므로, 거주 지역 가이드에서 모집 시기와 신청 창구를 먼저 확인해 두시면 좋습니다.',
  },
  {
    name: '상황별',
    count: 4,
    href: '/guide/job-seeker',
    linkLabel: '상황별 가이드 보기',
    summary:
      '취업 준비 중인지, 첫 직장에 다니는지, 결혼을 준비하는지에 따라 챙길 제도가 완전히 달라집니다. 취준생은 구직촉진수당과 취업 지원, 사회초년생은 재정·주거·세금, 신혼부부는 전세대출과 특별공급이 우선입니다.',
  },
  {
    name: '신청 실전',
    count: 7,
    href: '/guide/checklist',
    linkLabel: '신청 가이드 보기',
    summary:
      '자격이 되어도 서류가 빠지거나 기간을 놓쳐 탈락하는 경우가 훨씬 많습니다. 주민등록등본·소득 증빙·재직 증명이 기본 서류이고, 정부24에서 무료로 발급받을 수 있습니다. 신청 캘린더와 흔한 실수, 탈락 사유 대처법을 함께 정리했습니다.',
  },
  {
    name: '기초 지식',
    count: 3,
    href: '/guide/terms',
    linkLabel: '용어 사전 보기',
    summary:
      '"중위소득 150% 이하", "무주택 세대주" 같은 문장이 어렵게 느껴지면 자격 판단 자체를 포기하게 됩니다. 중위소득·무주택·전입신고·확정일자 같은 기본 용어와, 내 소득이 몇 %인지 확인하는 방법을 쉬운 말로 풀어 두었습니다.',
  },
];

export default async function HomePage() {
  const policies = await fetchLightPolicies();
  const hasPolicies = policies.length > 0;

  // 마감 배너에 필요한 8건만 골라 넘긴다(나머지 목록은 브라우저로 보내지 않는다).
  // 남은 일수는 KST 달력 기준 — 마감일 당일은 0(D-day)으로 잡힌다.
  const reference = nowMs();
  const urgentItems = policies
    .filter((p) => p.status === 'active' && p.apply_end)
    .map((p) => ({ policy: p, days: daysUntil(p.apply_end, reference) }))
    .filter((x) => x.days !== null && x.days >= 0 && x.days <= 7)
    .sort((a, b) => {
      if ((a.days ?? 0) !== (b.days ?? 0)) return (a.days ?? 0) - (b.days ?? 0);
      return (a.policy.apply_end ?? '').localeCompare(b.policy.apply_end ?? '');
    })
    .slice(0, 8)
    .map((x) => ({
      id: x.policy.id,
      name: x.policy.name,
      dday: (x.days ?? 0) <= 0 ? 'D-day' : `D-${x.days}`,
    }));

  return (
    <>
      <WebSiteJsonLd />
      <WebAppJsonLd />
      <FaqJsonLd items={FAQS} />

      <div className="mb-5">
        <h1 className="text-[22px] font-extrabold leading-tight">
          내가 놓치고 있는 <span className="text-primary">지원금</span>,<br />바로 찾아드립니다
        </h1>
        <p className="text-[13px] text-muted mt-1.5">
          {hasPolicies
            ? '5문항 1분 진단으로 받을 수 있는 제도 조합을 먼저 확인하시고, 아래 실시간 정책 목록에서 더 찾아보세요.'
            : '5문항 1분 진단으로 가이드에 정리된 2026년 제도 중 내 조건에 맞는 조합을 바로 확인하실 수 있어요.'}
        </p>
      </div>

      {/* 다시 찾아온 분에게는 저장해 둔 조건과 지금 신청할 수 있는 건수를 먼저 보여 준다. */}
      <SavedConditionBanner context="home" />

      {/* 1분 스텝 진단 — 정책 DB 연결 여부와 상관없이 항상 동작한다. */}
      <SupportDiagnosis />
      {hasPolicies ? (
        <>
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-line" />
            <span className="text-[11px] text-muted font-semibold">실시간 정책 목록에서 더 찾기</span>
            <div className="flex-1 h-px bg-line" />
          </div>

          <DeadlineBanner items={urgentItems} />

          <QuickMatch />

          {/* 구분선 */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-line" />
            <span className="text-[11px] text-muted font-semibold">또는 조건을 직접 입력</span>
            <div className="flex-1 h-px bg-line" />
          </div>

          <MatchingForm />
        </>
      ) : (
        <div className="mb-5">
          <PolicyNotice context="home" />
        </div>
      )}

      {/* ── 2026 핵심 가이드 TOP 6 ───────────────────────────── */}
      <section className="mt-6">
        <div className="flex items-end justify-between mb-2.5">
          <h2 className="text-[16px] font-extrabold text-text">
            2026년 핵심 청년 지원금 가이드 <span className="text-primary">TOP 6</span>
          </h2>
          <Link
            href="/guide"
            className="text-[11px] text-primary font-semibold no-underline hover:underline shrink-0 ml-2"
          >
            전체 23편
          </Link>
        </div>
        <p className="text-[12px] text-muted leading-relaxed mb-3">
          신청 문의가 가장 많은 제도부터 정리했습니다. 카드를 누르시면 자격 요건, 필요 서류,
          신청 절차까지 한 번에 확인하실 수 있습니다.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {TOP_GUIDES.map((g, i) => (
            <Link
              key={g.href}
              href={g.href}
              className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 no-underline hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="flex items-center gap-1.5 min-w-0">
                  <span className="flex-none w-4 h-4 rounded bg-primary-bg text-primary text-[9px] font-bold grid place-items-center">
                    {i + 1}
                  </span>
                  <span className="text-[10px] font-bold text-muted">{g.tag}</span>
                </span>
                <span className="text-[11px] font-extrabold text-green whitespace-nowrap">
                  {g.amount}
                </span>
              </div>
              <p className="text-[13px] font-bold text-text leading-snug">{g.title}</p>
              <p className="text-[11px] text-muted leading-relaxed mt-1">{g.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 확인 3단계 ─────────────────────────────────────── */}
      <section className="mt-6">
        <h2 className="text-[16px] font-extrabold text-text mb-2.5">
          지원금, 이 순서로 확인하시면 놓치지 않습니다
        </h2>
        <div className="bg-surface border border-line rounded-[var(--radius)] p-4">
          <p className="text-[12.5px] text-text leading-relaxed mb-3">
            청년 지원금은 중앙정부(고용노동부·국토교통부·금융위원회)와 지방자치단체가 각각
            운영하고, 신청 창구도 기관마다 다릅니다. 그래서 &ldquo;무엇을 받을 수 있는지&rdquo;를
            먼저 정리해 두지 않으면, 자격이 되는데도 존재를 몰라 지나치는 일이 생깁니다.
            실제로 지원금을 놓치는 가장 흔한 이유는 탈락이 아니라 미신청입니다.
          </p>
          <ol className="space-y-2.5 list-none p-0 m-0">
            <li className="flex gap-2.5">
              <span className="flex-none w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold grid place-items-center">
                1
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-text">나이·거주지로 1차 후보 추리기</p>
                <p className="text-[11.5px] text-muted leading-relaxed mt-0.5">
                  만 19~34세가 기본이고, 일부 지자체 사업은 만 39세까지 포함합니다. 거주지는
                  주민등록상 주소가 기준이므로, 이사 후 전입신고를 미뤄 두면 신청 자체가
                  막히는 경우가 있습니다.
                </p>
              </div>
            </li>
            <li className="flex gap-2.5">
              <span className="flex-none w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold grid place-items-center">
                2
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-text">소득이 중위소득 몇 %인지 확인</p>
                <p className="text-[11.5px] text-muted leading-relaxed mt-0.5">
                  2026년 기준 1인 가구 중위소득 100%는 월 약 256만 원, 150%는 약 385만 원입니다.
                  세전 소득을 이 금액과 비교하면 대부분의 소득 요건을 판단하실 수 있습니다.
                </p>
              </div>
            </li>
            <li className="flex gap-2.5">
              <span className="flex-none w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold grid place-items-center">
                3
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-text">서류를 미리 발급받아 두기</p>
                <p className="text-[11.5px] text-muted leading-relaxed mt-0.5">
                  주민등록등본, 소득금액증명(또는 건강보험료 납부확인서), 재직·구직 증명이
                  기본입니다. 정부24와 홈택스에서 무료로 발급되며, 선착순 사업은 접수 당일
                  서류가 없으면 순번을 놓칩니다.
                </p>
              </div>
            </li>
          </ol>
          <div className="mt-3.5 pt-3 border-t border-line2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
            <Link href="/guide/income-check" className="text-primary font-semibold no-underline hover:underline">
              내 소득 확인 방법 →
            </Link>
            <Link href="/guide/checklist" className="text-primary font-semibold no-underline hover:underline">
              필요 서류 체크리스트 →
            </Link>
            <Link href="/guide/timeline" className="text-primary font-semibold no-underline hover:underline">
              신청 일정 캘린더 →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 카테고리별 안내 요약 ───────────────────────────── */}
      <section className="mt-6">
        <h2 className="text-[16px] font-extrabold text-text mb-2.5">카테고리별 안내</h2>
        <div className="space-y-2">
          {CATEGORIES.map((c) => (
            <div
              key={c.name}
              className="bg-surface border border-line rounded-[var(--radius)] p-3.5"
            >
              <div className="flex items-center justify-between mb-1.5">
                <h3 className="text-[13px] font-extrabold text-text">{c.name}</h3>
                <span className="text-[10px] text-muted font-semibold">{c.count}편</span>
              </div>
              <p className="text-[11.5px] text-muted leading-relaxed">{c.summary}</p>
              <Link
                href={c.href}
                className="inline-block mt-1.5 text-[11px] text-primary font-semibold no-underline hover:underline"
              >
                {c.linkLabel} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── 자주 묻는 질문 ────────────────────────────────── */}
      <section className="mt-6">
        <h2 className="text-[16px] font-extrabold text-text mb-2.5">
          지원금 신청 전 자주 묻는 질문
        </h2>
        <div className="bg-surface border border-line rounded-[var(--radius)] divide-y divide-line2">
          {FAQS.map((f) => (
            <div key={f.q} className="p-3.5">
              <h3 className="text-[12.5px] font-bold text-text leading-snug mb-1.5">
                <span className="text-primary mr-1">Q.</span>
                {f.q}
              </h3>
              <p className="text-[11.5px] text-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 마무리 CTA ────────────────────────────────────── */}
      <section className="mt-5 space-y-2">
        <Link
          href="/guide"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 no-underline hover:border-primary/50 transition-colors"
        >
          <span className="text-[13px] font-bold text-text">청년정책 가이드 23편 전체 보기</span>
          <p className="text-[11px] text-muted mt-0.5">
            주거·금융·지역별·상황별·신청 실전·기초 지식으로 나눠 정리했습니다.
          </p>
        </Link>
        <a
          href="https://moduncalc.com"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3 no-underline hover:border-primary/50 transition-colors"
        >
          <span className="text-[12px] font-bold text-text">
            연봉 실수령액·적금 이자·대출 이자 계산기
          </span>
          <span className="text-[10px] text-muted ml-1.5">moduncalc.com</span>
        </a>
      </section>

      <p className="mt-4 text-[10.5px] text-muted leading-relaxed">
        정책 정보는 한국고용정보원 온통청년 Open API와 각 기관 공고를 바탕으로 매일 갱신합니다.
        제도는 예산과 공고에 따라 달라질 수 있으므로, 최종 자격 확인과 신청은 반드시 각 정책의
        공식 사이트에서 진행하시기 바랍니다.
      </p>
    </>
  );
}
