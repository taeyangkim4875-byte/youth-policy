import type { Metadata } from 'next';
import Card from '@/components/Card';
import { ArticleJsonLd, FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '청년 취·창업 지원 비교 — 국민취업지원·내일배움카드·창업사관학교·창업자금',
  description:
    '국민취업지원제도 1유형(월 60만 원), 국민내일배움카드(300만 원), 청년창업사관학교(평균 0.7억 원), 예비창업패키지(평균 0.4억 원), 중진공 청년전용창업자금(1억 원·2.5%)을 2026년 공고 기준으로 비교했습니다.',
  alternates: { canonical: '/guide/youth-startup-support' },
  openGraph: {
    title: '청년 취·창업 지원 비교 — 2026년 공고 기준 | 모든 지원금',
    description:
      '취업 준비와 창업 단계별로 받을 수 있는 청년 지원사업 5가지의 지원 금액, 자격, 신청처를 정리했습니다.',
    url: 'https://youth.moduncalc.com/guide/youth-startup-support',
  },
};

const ITEMS = [
  {
    n: '1',
    name: '국민취업지원제도 1유형',
    tag: '월 60만 원 × 6개월',
    who: '요건심사형: 만 15~69세, 중위소득 60% 이하, 재산 4억 원(청년 5억 원) 이하, 최근 2년 내 취업경험 100일 또는 800시간 이상. 청년 선발형: 만 15~34세, 중위소득 120% 이하, 재산 5억 원 이하(취업경험은 선발 시 고려)',
    what: '2026년 기준 구직촉진수당 월 60만 원 × 6개월. 미성년자·70세 이상·중증장애인 부양가족이 있으면 1인당 월 10만 원(최대 40만 원) 추가. 개인별 취업활동계획에 따른 상담·직업훈련·일경험 연계, 취업성공수당(최대 150만 원)',
    apply: '고용24(work24.go.kr) 또는 거주지 고용센터. 상시 신청',
    src: '고용노동부·고용24',
  },
  {
    n: '2',
    name: '국민내일배움카드',
    tag: '훈련비 300만~500만 원 한도',
    who: '실업자·재직자·자영업자 등 취업·직무능력 향상을 원하는 사람(재학생 등 일부 제외). 발급일부터 5년 유효',
    what: '기본 300만 원, 기본 한도 소진 후 고용센터 심사를 거쳐 200만 원 추가 가능. 훈련비 지원율은 직종 평균 취업률과 훈련생 유형에 따라 달라 본인부담 15~55%(국취 1유형 등은 전액 지원도 가능). 140시간 이상 훈련을 듣는 실업자는 출석률 80% 이상일 때 월 최대 11만 6,000원(특화훈련 20만 원) 훈련장려금',
    apply: '고용24 온라인 신청 → 고용센터 발급. 훈련과정별 자부담은 고용24 화면에서 확인',
    src: '고용노동부 국민내일배움카드 운영규정(2026.5.11. 시행)',
  },
  {
    n: '3',
    name: '청년창업사관학교 (창업성공패키지)',
    tag: '평균 0.7억 원 · 최대 1억 원',
    who: '대표자 만 39세 이하, 창업 후 3년 이내 기업(경험창업자는 창업 후 7년 이내). 예비창업자도 합격 후 협약 전까지 사업자등록',
    what: '사업화 자금 평균 0.7억 원(최대 1억 원), 정부지원 70% 이하 + 자기부담 30% 이상. 창업공간, 기술·멘토링, 투자 연계 프로그램을 약 9개월간 패키지로 지원. 졸업 후 청년전용창업자금 추천 등 연계',
    apply: 'K-Startup(k-startup.go.kr) 온라인. 2026년 모집은 1월 30일~2월 13일, 650개사 내외 → 2027년 공고 확인',
    src: '중소벤처기업부 공고 제2026-60호',
  },
  {
    n: '4',
    name: '예비창업패키지',
    tag: '평균 0.4억 원 (자기부담 없음)',
    who: '혁신적인 기술·사업모델을 가진 예비창업자. 공고일 기준 사업자등록·법인 대표가 아닌 사람 등',
    what: '시제품 제작·마케팅·지식재산권 취득 등 사업화 자금 평균 0.4억 원(2단계 차등, 1단계 2,000만 원 내외). 협약기간 8개월 이내, 창업교육·멘토링 프로그램',
    apply: 'K-Startup 온라인. 2026년 2차는 3월 6~26일, 300명 내외 → 2027년 공고 확인',
    src: '중소벤처기업부 공고 제2026-207호',
  },
  {
    n: '5',
    name: '중진공 청년전용창업자금',
    tag: '최대 1억 원 · 연 2.5% 고정',
    who: '대표자 만 39세 이하, 업력 3년 미만 중소기업 또는 창업 준비 중인 예비창업자(최종 융자 시 사업자등록 필요). 제조업·중점지원분야는 한도 2억 원',
    what: '기업당 최대 1억 원 융자. 금리 연 2.5% 고정, 운전자금 6년 이내(거치 3년)·시설자금 10년 이내(거치 최대 4년). 사업계획서와 평가위원회 심사로 선정',
    apply: '중소벤처기업진흥공단(kosmes.or.kr) 온라인. 2026년 1월 5일부터 예산 소진 시까지 접수 → 2027년 공고 확인',
    src: '중소벤처기업부 2026년 정책자금 융자계획, 중진공',
  },
];

export default function YouthStartupSupportPage() {
  return (
    <>
      <ArticleJsonLd
        title="청년 취·창업 지원 비교 — 국민취업지원·내일배움카드·창업사관학교·창업자금"
        description="국민취업지원제도 1유형, 국민내일배움카드, 청년창업사관학교, 예비창업패키지, 중진공 청년전용창업자금을 2026년 공고 기준으로 비교했습니다."
        url="https://youth.moduncalc.com/guide/youth-startup-support"
        datePublished="2026-12-23"
        dateModified="2026-12-23"
      />
      <FaqJsonLd
        items={[
          {
            q: '국민취업지원제도 1유형과 2유형은 어떻게 다른가요?',
            a: '1유형은 소득·재산·취업경험 요건을 충족한 사람에게 구직촉진수당(2026년 월 60만 원×6개월)을 지급합니다. 2유형은 1유형에 해당하지 않는 구직자에게 직업훈련·일경험 등 취업지원과 참여수당 등 취업활동비용을 제공하며, 청년은 소득·재산 기준 없이 참여할 수 있습니다. 두 유형은 동시에 신청할 수 없습니다.',
          },
          {
            q: '예비창업패키지와 청년창업사관학교는 뭐가 다른가요?',
            a: '예비창업패키지는 아직 사업자등록 전인 예비창업자를 대상으로 사업화 자금 평균 0.4억 원을 8개월간 지원합니다. 청년창업사관학교는 만 39세 이하 창업 3년 이내 기업(예비창업자 포함)을 대상으로 평균 0.7억 원과 창업공간·멘토링을 약 9개월간 패키지로 지원하고, 자기부담(총사업비의 30% 이상)이 있습니다. 같은 해 중앙정부 창업사업화 지원사업에 동시에 수행 중이면 신청이 제한됩니다.',
          },
          {
            q: '창업자금(융자)과 사업화 지원금은 어떻게 다른가요?',
            a: '청년전용창업자금은 빌렸다가 갚는 정책자금 융자(연 2.5% 고정, 최대 1억 원)입니다. 청년창업사관학교·예비창업패키지의 사업화 자금은 갚지 않는 보조금이지만, 협약기간 내 사업화와 성과평가를 전제로 합니다.',
          },
          {
            q: '2026년 모집이 끝났다면 지금 무엇을 준비해야 하나요?',
            a: '2027년 공고는 사업별로 1~3월에 나오는 경우가 많습니다. K-Startup과 중진공·고용24를 주기적으로 확인하고, 사업계획서(아이템·시장·자금 사용계획·매출 계획)와 사업자등록 시점을 미리 정리해 두세요. 취업 준비 중이라면 국민취업지원제도와 내일배움카드는 상시 신청이 가능합니다.',
          },
        ]}
      />

      <div className="mb-4">
        <Link href="/" className="text-[12px] text-primary no-underline hover:underline">
          ← 홈으로
        </Link>
      </div>

      <p className="text-[12px] text-primary font-semibold mb-1">취·창업 가이드</p>
      <h1 className="text-[22px] font-extrabold leading-tight mb-2">
        청년 취·창업 지원, 단계별로 무엇을 받을 수 있나
      </h1>
      <p className="text-[12px] text-muted mb-4">
        최종 검토 2026년 12월 23일 · 고용노동부·중소벤처기업부 2026년 공고 기준 · 읽는 데 7분
      </p>

      <Card>
        <p className="text-[12.5px] text-text leading-relaxed mb-3">
          취업 준비와 창업 준비는 지원사업의 성격이 다릅니다. 취업 준비 단계에서는 <strong>현금·훈련비</strong>
          (국민취업지원제도, 국민내일배움카드)를 받고, 창업 단계에서는 <strong>사업화 보조금</strong>
          (청년창업사관학교, 예비창업패키지)과 <strong>융자</strong>(청년전용창업자금)를 받습니다.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-[11.5px]">
          <div className="rounded-lg bg-primary-bg p-3">
            <p className="font-extrabold text-primary mb-1">① 준비·훈련</p>
            <p className="text-text">국민취업지원제도로 상담·훈련을 받고, 내일배움카드로 훈련비를 지원받습니다.</p>
          </div>
          <div className="rounded-lg bg-green-bg p-3">
            <p className="font-extrabold text-green mb-1">② 창업 실행</p>
            <p className="text-text">예비창업패키지·청년창업사관학교로 사업화 자금을 받습니다.</p>
          </div>
          <div className="rounded-lg bg-[#F7F8FA] p-3">
            <p className="font-extrabold text-text mb-1">③ 자금 확장</p>
            <p className="text-text">사업자등록 후 청년전용창업자금(융자)을 신청합니다.</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">5가지 지원사업 비교</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11.5px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold">사업</th>
                <th className="py-2 pr-2 font-semibold">지원 형태</th>
                <th className="py-2 pr-2 font-semibold">핵심 자격</th>
                <th className="py-2 font-semibold">신청</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2 align-top">
              {ITEMS.map((it) => (
                <tr key={it.n}>
                  <td className="py-2.5 pr-2 font-bold">{it.name}</td>
                  <td className="py-2.5 pr-2 font-semibold text-primary">{it.tag}</td>
                  <td className="py-2.5 pr-2">{it.who.split('.').slice(0, 2).join('.')}</td>
                  <td className="py-2.5">{it.apply.split('.')[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {ITEMS.map((it) => (
        <Card key={it.n}>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h2 className="text-[14px] font-extrabold text-text">
              {it.n}. {it.name}
            </h2>
            <span className="shrink-0 text-[10.5px] font-bold text-green bg-green-bg px-2 py-0.5 rounded-full">
              {it.tag}
            </span>
          </div>
          <table className="w-full border-collapse text-[12px] text-text">
            <tbody className="divide-y divide-line2">
              <tr>
                <td className="w-16 py-2 pr-2 align-top font-semibold text-muted">자격</td>
                <td className="py-2 leading-relaxed">{it.who}</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 align-top font-semibold text-muted">내용</td>
                <td className="py-2 leading-relaxed">{it.what}</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 align-top font-semibold text-muted">신청</td>
                <td className="py-2 leading-relaxed">{it.apply}</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 align-top font-semibold text-muted">근거</td>
                <td className="py-2 text-muted">{it.src}</td>
              </tr>
            </tbody>
          </table>
        </Card>
      ))}

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">자주 겹치는 질문</h2>
        <ul className="text-[12.5px] text-text leading-relaxed space-y-2.5 list-disc pl-4">
          <li>
            <strong>국민취업지원제도와 청년창업사관학교를 동시에?</strong> 국민취업지원제도는
            창업을 위한 사업화 지원사업이 아니므로, 같은 해 창업사업화 지원사업 수행 여부와 별개로
            각 공고문의 참여 제한을 확인하세요. 국민취업지원제도 참여 중에는 서울시 청년수당 등
            다른 소득지원 사업과 중복이 제한됩니다.
          </li>
          <li>
            <strong>내일배움카드 훈련비는 다 무료인가요?</strong> 아닙니다. 직종 평균 취업률과
            훈련생 유형에 따라 본인부담률이 15~55%까지 다릅니다. 국민취업지원제도 1유형·기초생활수급자
            등은 전액 지원 또는 경감될 수 있습니다.
          </li>
          <li>
            <strong>청년전용창업자금은 예비창업자도 신청되나요?</strong> 신청·상담은 가능하지만 최종
            융자 시점에는 사업자등록이 필요합니다. 소상공인 중 중점지원분야가 아니면 신청이 제한될
            수 있습니다.
          </li>
        </ul>
      </Card>

      <div className="mt-3 space-y-2">
        <Link href="/guide/job-seeker" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">취준생이 받을 수 있는 지원금 총정리</span>
        </Link>
        <Link href="/guide/median-income-2026" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">2026·2027 중위소득 기준표와 소득 기준 읽는 법</span>
        </Link>
        <a href="https://www.k-startup.go.kr" target="_blank" rel="noopener noreferrer" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">K-Startup 공고 확인하기</span>
        </a>
      </div>

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        이 글은 2026년 공고(K-Startup·고용24·중진공)를 정리한 것입니다. 2027년 모집 일정과 금액은
        바뀔 수 있으므로 신청 전 각 기관 공고문을 확인하세요.
        <br />
        출처:{' '}
        <a href="https://www.k-startup.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">K-Startup</a>
        {' · '}
        <a href="https://www.work24.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">고용24</a>
        {' · '}
        <a href="https://www.kosmes.or.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">중소벤처기업진흥공단</a>
        {' · '}
        <a href="https://www.gov.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">정부24 보조금24</a>
      </div>
    </>
  );
}
