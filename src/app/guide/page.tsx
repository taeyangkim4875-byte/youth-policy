import type { Metadata } from 'next';
import Card from '@/components/Card';
import GuideExplorer from '@/components/GuideExplorer';
import Link from 'next/link';

export const metadata: Metadata = {
  alternates: { canonical: '/guide' },
  title: '청년정책 가이드 23편 — 뭐부터 읽어야 할까',
  description:
    '월세·전세대출·중위소득·취업·창업 지원금까지. 처음이면 기초 지식 → 주거 → 금융 → 신청 실전 순서로 읽으면 자격 판단부터 서류 준비까지 한 번에 정리됩니다.',
  openGraph: {
    title: '청년정책 가이드 23편 — 뭐부터 읽어야 할까',
    description:
      '월세·전세대출·중위소득·취업·창업 지원금까지. 처음이면 기초 지식 → 주거 → 금융 → 신청 실전 순서로 읽으면 자격 판단부터 서류 준비까지 한 번에 정리됩니다.',
    url: 'https://youth.moduncalc.com/guide',
  },
};

import type { GuideCategory } from '@/components/GuideExplorer';

const categories: GuideCategory[] = [
  {
    name: '주거',
    items: [
      {
        href: '/guide/housing',
        title: '서울시 청년월세지원·이사비 2026',
        desc: '월세 지원·이사비 신청 조건, 소득 기준, 준비 서류 정리',
      },
      {
        href: '/guide/housing-loan',
        title: '2026 청년 전세대출 — 청년전용 버팀목',
        desc: '청년전용 버팀목 조건·금리·한도, 중기청 신규 접수 종료와 우대금리',
      },
      {
        href: '/guide/housing-compare-2026',
        title: '2026~2027 청년 주거지원 비교표',
        desc: '월세·중개보수·전세대출·전세임대·행복주택을 한 표로 비교',
      },
      {
        href: '/guide/first-independence',
        title: '처음 독립하는 청년을 위한 가이드',
        desc: '첫 독립 준비부터 활용 가능한 정책까지 단계별 안내',
      },
    ],
  },
  {
    name: '금융·자산',
    items: [
      {
        href: '/guide/finance',
        title: '청년도약계좌 vs 청년미래적금',
        desc: '3년 만기·기여금 6~12% 기준 비교와 갈아탈지 판단하는 계산',
      },
      {
        href: '/guide/savings-compare',
        title: '청년 적금 상품 비교',
        desc: '시중은행·인터넷은행 청년 우대 적금 금리와 조건 한눈에 비교',
      },
    ],
  },
  {
    name: '지역별',
    items: [
      {
        href: '/guide/seoul',
        title: '서울 청년 정책 총정리',
        desc: '서울시 청년 월세, 취업, 창업 등 주요 정책 모아보기',
      },
      {
        href: '/guide/gyeonggi',
        title: '경기도 청년 정책 총정리',
        desc: '경기도 청년 기본소득, 주거, 취업 지원 정책 안내',
      },
      {
        href: '/guide/busan',
        title: '부산 청년 정책 총정리',
        desc: '부산시 청년 지원금, 주거, 일자리 정책 핵심 정리',
      },
    ],
  },
  {
    name: '상황별',
    items: [
      {
        href: '/guide/job-seeker',
        title: '취준생이 꼭 챙겨야 할 정책',
        desc: '취업 준비 중 받을 수 있는 수당, 교육, 주거 지원 총정리',
      },
      {
        href: '/guide/first-job',
        title: '사회초년생 정책 체크리스트',
        desc: '첫 직장인이 놓치기 쉬운 재정·주거·세금 관련 정책 안내',
      },
      {
        href: '/guide/newlywed',
        title: '신혼부부 정책 총정리',
        desc: '신혼부부 전세대출, 주거지원, 출산 관련 정책 한눈에 보기',
      },
      {
        href: '/guide/youth-startup-support',
        title: '청년 취·창업 지원 비교',
        desc: '국민취업지원·내일배움카드·창업사관학교·예비창업패키지·청년창업자금',
      },
    ],
  },
  {
    name: '신청 실전',
    items: [
      {
        href: '/guide/checklist',
        title: '정책 신청 서류 준비 가이드',
        desc: '소득확인서, 주민등록등본 등 공통 서류 발급 방법과 준비 팁',
      },
      {
        href: '/guide/timeline',
        title: '2026년 청년 정책 신청 캘린더',
        desc: '월별 주요 정책 신청 일정과 마감 기한 정리',
      },
      {
        href: '/guide/apply-experience',
        title: '청년 정책 5개 신청 실전 정리',
        desc: '월세·이사비·청년미래적금·K-패스를 공식 공고 기준으로 정리',
      },
      {
        href: '/guide/after-receipt',
        title: '지원금 받은 뒤 변경 신고·환수 예방',
        desc: '이사·취업·군입대 때 해야 할 신고와 중지 사유 체크리스트',
      },
      {
        href: '/guide/common-mistakes',
        title: '청년정책 신청 시 흔한 실수',
        desc: '서류 누락, 기간 착각 등 자주 발생하는 실수와 예방법',
      },
      {
        href: '/guide/rejection-reasons',
        title: '정책 탈락 사유 5가지와 대처법',
        desc: '탈락 통보를 받았을 때 확인할 사항과 이의신청 방법',
      },
      {
        href: '/guide/overlap',
        title: '2026 중복 수혜 기준표',
        desc: '같이 받아도 되는 조합, 하나만 골라야 하는 조합을 표로 정리',
      },
    ],
  },
  {
    name: '기초 지식',
    items: [
      {
        href: '/guide/terms',
        title: '청년정책 용어 사전',
        desc: '중위소득, 기준소득, 자산 기준 등 자주 나오는 용어 해설',
      },
      {
        href: '/guide/income-check',
        title: '내 소득 기준 확인하는 법',
        desc: '건강보험료, 홈택스 등으로 내 소득분위를 확인하는 방법',
      },
      {
        href: '/guide/median-income-2026',
        title: '2026·2027 기준 중위소득 표',
        desc: '60%·100%·120%·150%·200% 금액과 가구원수·세전 소득 계산법',
      },
    ],
  },
];

export default function GuidePage() {
  return (
    <>
      <Link
        href="/"
        className="inline-block text-[12px] text-muted mb-4 hover:text-primary"
      >
        &larr; 홈으로
      </Link>

      <h1 className="text-[16px] font-extrabold mb-1 text-text">
        청년정책 가이드 <span className="text-primary">{categories.reduce((n, c) => n + c.items.length, 0)}편</span>
      </h1>
      <p className="text-[12px] text-muted mb-4">
        상황에 맞는 가이드를 찾아보세요
      </p>

      <Card className="mb-4">
        <p className="text-[12.5px] text-text leading-relaxed mb-2.5">
          청년 지원금은 주거·금융·취업·지역 사업이 서로 다른 기관에서 운영되기 때문에, 한 곳만
          보면 받을 수 있는 제도를 절반도 못 찾는 경우가 많습니다. 이 가이드는 처음 신청하시는
          분이 어디서부터 확인해야 하는지를 기준으로 23편을 나눠 정리했습니다.
        </p>
        <p className="text-[12px] text-muted leading-relaxed mb-3">
          처음이라면 <strong className="text-text">기초 지식 → 주거 → 금융·자산 → 신청 실전</strong>{' '}
          순서로 읽으시면 자격 판단부터 서류 준비까지 한 번에 정리됩니다. 이미 받을 제도를 정하셨다면
          카테고리에서 해당 가이드만 보셔도 됩니다.
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
          <Link href="/guide/terms" className="text-primary font-semibold no-underline hover:underline">
            용어부터 보기 →
          </Link>
          <Link href="/guide/income-check" className="text-primary font-semibold no-underline hover:underline">
            내 소득 확인 →
          </Link>
          <Link href="/guide/timeline" className="text-primary font-semibold no-underline hover:underline">
            신청 일정 보기 →
          </Link>
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="text-[15px] font-extrabold text-text mb-1">2026년 청년 지원금 신청 전략</h2>
        <p className="text-[12px] text-muted mb-3">
          가이드 23편을 한 번에 다 읽기 어렵다면, 아래 다섯 가지만 기억하시면 됩니다.
        </p>
        <ol className="space-y-3">
          {[
            {
              t: '중앙정부 → 지자체 → 기관 순으로 훑으세요',
              d: '고용노동부·국토교통부가 운영하는 전국 사업을 먼저 확인하고, 그다음 거주 시·도와 시·군·구 사업을 봅니다. 같은 목적의 사업이라도 운영 주체가 다르면 신청 창구와 기준이 완전히 다릅니다.',
            },
            {
              t: '같은 목적이면 하나만 고르세요',
              d: '월세 지원을 두 곳에서 받거나 구직수당과 실업급여를 같은 기간에 받으면 나중에 환수됩니다. 조합별 기준은 중복 수혜 기준표에 정리해 두었습니다.',
            },
            {
              t: '마감일이 없는 사업부터 신청하세요',
              d: '상시·수시 모집처럼 보이는 사업도 예산이 소진되면 조기 마감됩니다. 반대로 마감일이 정해진 사업은 접수 기간이 남아 있으니, 예산 소진형 사업을 먼저 처리하는 편이 안전합니다.',
            },
            {
              t: '서류는 발급처 순서대로 모으세요',
              d: '정부24(등본·초본) → 홈택스(소득금액증명원) → 건강보험공단(납부확인서) → 회사·학교(재직·재학증명서) 순으로 받으면 하루 안에 다 모입니다. 발급에 며칠 걸리는 서류는 접수 마감 직전에 문제가 됩니다.',
            },
            {
              t: '받은 뒤에 신고할 것이 남습니다',
              d: '지원을 받는 중에 취업하거나 소득이 기준을 넘으면 지급이 중단되어야 합니다. 신고하지 않고 계속 받으면 환수 대상이 되니, 상태가 바뀌면 담당 기관에 먼저 알리세요.',
            },
          ].map((item, idx) => (
            <li key={idx} className="flex gap-3 items-start">
              <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-text">{item.t}</p>
                <p className="text-[11.5px] text-muted mt-0.5 leading-relaxed">{item.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-3 rounded-xl bg-[#F7F8FA] p-3">
          <p className="text-[11.5px] font-bold text-text mb-1.5">자주 헷갈리는 중복 조합</p>
          <ul className="space-y-1 text-[11.5px] text-muted">
            <li>· 국민취업지원제도 1유형 + 실업급여 → <strong className="text-text">같은 기간 중복 불가</strong></li>
            <li>· 청년도약계좌 + 청년미래적금 → <strong className="text-text">동시 가입 불가</strong></li>
            <li>· 월세 지원 + 전세임대·행복주택 → <strong className="text-text">주거 형태가 달라 함께 이용 어려움</strong></li>
          </ul>
          <Link
            href="/guide/overlap"
            className="inline-block mt-2 text-[12px] font-bold text-primary no-underline hover:underline"
          >
            2026 중복 수혜 기준표 전체 보기 →
          </Link>
        </div>
      </Card>

      <GuideExplorer categories={categories} />

      <Card className="text-center mt-8">
        <p className="text-[12px] text-muted mb-2">
          조건을 입력하시면 나에게 맞는 정책을 바로 확인할 수 있습니다
        </p>
        <Link
          href="/"
          className="inline-block text-[13px] font-bold text-primary hover:underline"
        >
          나에게 맞는 정책 찾기 &rarr;
        </Link>
      </Card>
    </>
  );
}
