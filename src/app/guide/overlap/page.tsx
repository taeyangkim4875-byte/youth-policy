import type { Metadata } from 'next';
import Card from '@/components/Card';
import { FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '2026 청년 지원금 중복 수혜 기준표 — 같이 받아도 되는 조합',
  description:
    '국민취업지원제도와 실업급여, 청년도약계좌와 청년미래적금, 월세 지원과 전세대출까지. 2026년 기준으로 청년 지원금을 동시에 받아도 되는지 조합별로 정리했습니다. 환수되는 경우와 신청 전 확인 순서도 함께 담았습니다.',
  alternates: { canonical: '/guide/overlap' },
  openGraph: {
    title: '2026 청년 지원금 중복 수혜 기준표',
    description: '같이 받아도 되는 조합, 하나만 골라야 하는 조합을 한 표로 정리했습니다.',
    url: 'https://youth.moduncalc.com/guide/overlap',
  },
};

type Verdict = '가능' | '불가' | '확인 필요';

const ROWS: { pair: string; verdict: Verdict; note: string }[] = [
  {
    pair: '국민취업지원제도 1유형 · 2유형',
    verdict: '불가',
    note: '한 사람이 두 유형을 동시에 신청할 수 없습니다. 신청할 때 유형을 골라야 하고, 1유형 소득 기준을 넘으면 2유형으로 안내됩니다.',
  },
  {
    pair: '국민취업지원제도 1유형(구직촉진수당) · 실업급여',
    verdict: '불가',
    note: '실업급여를 받는 기간에는 구직촉진수당이 중복 지급되지 않습니다. 실업급여가 끝난 뒤에 신청 일정을 잡는 편이 좋습니다.',
  },
  {
    pair: '국민취업지원제도 · 지자체 청년구직활동지원금',
    verdict: '확인 필요',
    note: '지자체 사업마다 다릅니다. 국민취업지원제도 참여 사실을 신청서에 적게 하는 곳이 많으니, 공고문의 중복 수혜 항목을 먼저 확인하세요.',
  },
  {
    pair: '청년도약계좌 · 청년미래적금',
    verdict: '불가',
    note: '두 상품은 한 사람이 함께 가질 수 없습니다. 청년도약계좌 신규가입은 2025년 12월 31일 끝났고, 청년미래적금은 모집 기간에만 가입할 수 있습니다(2026년 1·2차 종료, 3차는 2027년 1분기 예정). 기존 도약계좌 가입자는 청년미래적금 모집 기간에 맞춰 특별중도해지로 갈아탈 수 있고, 2026년 2차 모집에서는 약 6만 1천 명이 갈아탔습니다.',
  },
  {
    pair: '청년내일채움공제 · 중소기업 취업청년 소득세 감면',
    verdict: '가능',
    note: '하나는 목돈, 다른 하나는 세금 감면이라 성격이 다릅니다. 다만 두 제도 모두 중소기업 재직 요건을 보므로, 회사 규모와 재직 기간은 각각 확인해야 합니다.',
  },
  {
    pair: '청년월세 지원(국토교통부) · 지자체 청년 월세 지원',
    verdict: '불가',
    note: '국토교통부 청년월세 지원은 "국토부 또는 지자체에서 시행하는 청년월세 지원사업 중복 수혜 중인 자"를 신청 제외 대상으로 둡니다(수혜가 끝난 뒤에는 신청 가능). 지자체 사업을 먼저 받고 있다면 종료 시점을 확인하세요.',
  },
  {
    pair: '월세 지원 · 전세임대·행복주택',
    verdict: '불가',
    note: '주거 형태가 달라 같은 기간에 함께 받기 어렵습니다. 이사 계획이 있다면 어느 쪽을 먼저 신청할지 순서를 정한 뒤 움직이세요.',
  },
  {
    pair: '버팀목 전세대출 · 청년 전세임대',
    verdict: '불가',
    note: '같은 주택에 대출과 임대 지원을 겹쳐 받을 수 없습니다. 계약 전에 어떤 방식이 유리한지 비교해 보세요.',
  },
  {
    pair: '전세보증금반환보증 보증료 지원 · 전세대출',
    verdict: '가능',
    note: '보증 가입과 대출은 별개입니다. 다만 보증료 지원은 보증 가입 후에 신청하는 사후 정산 방식이 많습니다.',
  },
  {
    pair: 'K-패스 · 지자체 청년 교통비 지원',
    verdict: '확인 필요',
    note: '대체로 별개 사업이지만, 지자체가 같은 교통카드 포인트로 지급하면 중복 지급이 막힐 수 있습니다. 지급 수단이 겹치는지 확인하세요.',
  },
  {
    pair: '학자금 지원(한국장학재단) · 교내 장학금',
    verdict: '확인 필요',
    note: '학자금 지원구간에 따라 등록금 지원이 조정됩니다. 교내 장학금을 받으면 장학재단 지원액이 줄어드는 구조이니, 이중으로 받는다고 생각하지 마세요.',
  },
];

const VERDICT_STYLE: Record<Verdict, string> = {
  가능: 'bg-green-bg text-green',
  불가: 'bg-[#FCE4EC] text-[#C62828]',
  '확인 필요': 'bg-amber-bg text-amber',
};

export default function OverlapGuidePage() {
  return (
    <>
      <FaqJsonLd
        items={[
          {
            q: '청년 지원금은 여러 개를 동시에 받아도 되나요?',
            a: '목적이 다른 사업은 대체로 함께 받을 수 있지만, 같은 목적의 현금 지원은 하나만 인정되는 경우가 많습니다. 예를 들어 국민취업지원제도 1유형과 실업급여, 청년도약계좌와 청년미래적금은 동시에 받을 수 없습니다. 신청 전에 공고문의 중복 수혜 항목을 확인하는 것이 가장 확실합니다.',
          },
          {
            q: '중복으로 받으면 나중에 환수되나요?',
            a: '중복 수혜가 확인되면 이미 받은 금액을 돌려달라는 통보가 옵니다. 고의가 아니어도 환수 대상이 되는 경우가 있고, 허위로 신고하면 부정수급으로 처리되어 추가 제재를 받을 수 있습니다. 신청서의 기수령 여부 항목은 사실대로 적는 것이 안전합니다.',
          },
          {
            q: '지자체 사업과 정부 사업은 같이 받을 수 있나요?',
            a: '근거 법령이 다르면 함께 받을 수 있는 경우가 많습니다. 다만 같은 현금성 지원이면 지자체 조례에서 중복을 제한하기도 하므로, 두 곳에 모두 신청하기 전에 관할 주민센터나 담당 부서에 한 번 확인하는 편이 좋습니다.',
          },
        ]}
      />

      <nav aria-label="위치" className="mb-3 text-[11.5px] text-muted">
        <Link href="/" className="text-muted no-underline hover:text-primary">홈</Link>
        <span className="mx-1">/</span>
        <Link href="/guide" className="text-muted no-underline hover:text-primary">가이드</Link>
        <span className="mx-1">/</span>
        <span className="text-text">중복 수혜 기준표</span>
      </nav>

      <h1 className="text-[22px] font-extrabold leading-tight mb-1">
        2026년 청년 지원금, 같이 받아도 되는 조합 정리
      </h1>
      <p className="text-[13px] text-muted mb-5">
        조합별 중복 수혜 기준 · 작성: 김태양 · 2026년 12월 기준
      </p>

      <Card>
        <p className="text-[12.5px] text-text leading-relaxed mb-3">
          청년 지원금은 담당 부서가 다 다릅니다. 주거는 국토교통부와 지자체, 취업은 고용노동부와
          지자체, 금융은 금융위원회와 서민금융진흥원이 각각 운영합니다. 그래서 한 사이트에서
          &ldquo;중복 불가&rdquo;라고 적혀 있어도 다른 사업은 별개로 받을 수 있는 경우가 많습니다.
        </p>
        <p className="text-[12.5px] text-text leading-relaxed">
          문제는 반대 경우입니다. 목적이 같은 현금 지원을 두 곳에 신청하면 나중에 한쪽이
          환수됩니다. 아래 표는 2026년 12월 기준으로 공개된 제도 설명과 각 사업 공고에서 확인한
          내용을 정리한 것입니다. 표에 &lsquo;확인 필요&rsquo;로 표시한 조합은 기관마다 답이
          달라질 수 있으니, 신청 전에 담당 기관에 한 번 더 물어보시길 권합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-bold mb-3">조합별 중복 수혜 기준표</h2>
        <div className="overflow-x-auto -mx-1">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                <th className="py-2 px-1 text-[11px] font-bold text-muted">조합</th>
                <th className="py-2 px-1 text-[11px] font-bold text-muted whitespace-nowrap">결론</th>
                <th className="py-2 px-1 text-[11px] font-bold text-muted">실무 기준</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.pair} className="border-b border-line align-top">
                  <td className="py-2.5 px-1 text-[11.5px] font-semibold text-text leading-snug min-w-[120px]">
                    {row.pair}
                  </td>
                  <td className="py-2.5 px-1">
                    <span className={`inline-block rounded-md px-1.5 py-0.5 text-[10.5px] font-bold whitespace-nowrap ${VERDICT_STYLE[row.verdict]}`}>
                      {row.verdict}
                    </span>
                  </td>
                  <td className="py-2.5 px-1 text-[11.5px] text-muted leading-relaxed">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-muted leading-relaxed">
          ※ 표는 참고용입니다. 최종 판단은 각 사업 공고문과 담당 기관의 안내를 기준으로 하세요.
          제도가 바뀌면 기준도 달라지므로, 신청 직전에 한 번 더 확인하시길 권합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-bold mb-2">중복 확인, 이 순서로 하면 10분입니다</h2>
        <ol className="space-y-3 mt-2">
          {[
            {
              t: '공고문에서 "중복"을 검색하세요',
              d: '대부분의 공고문에는 지원 제외 대상이나 중복 수혜 제한 항목이 따로 있습니다. 문서 안에서 "중복", "제외", "기수혜"를 찾아보면 대개 한 문단으로 정리되어 있습니다.',
            },
            {
              t: '신청서의 기수령 여부 항목을 사실대로 적으세요',
              d: '같은 목적의 지원을 받은 적이 있다면 숨기지 말고 적는 편이 안전합니다. 적고 나서 조정되면 끝나지만, 숨겼다가 발견되면 환수와 함께 부정수급으로 처리될 수 있습니다.',
            },
            {
              t: '판단이 서지 않으면 담당 기관에 전화하세요',
              d: '온라인 문의보다 전화가 빠릅니다. "A 사업과 B 사업을 같이 받을 수 있느냐"고 조합을 직접 물으면, 상담원이 해당 조합의 기준을 바로 확인해 줍니다.',
            },
          ].map((step, idx) => (
            <li key={idx} className="flex gap-3 items-start">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-bg text-primary text-[11px] font-bold shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-text">{step.t}</p>
                <p className="text-[11.5px] text-muted mt-0.5 leading-relaxed">{step.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <Card>
        <h2 className="text-base font-bold mb-2">환수되는 경우는 대부분 이 세 가지입니다</h2>
        <div className="space-y-2.5 mt-2">
          <div className="rounded-xl bg-[#F7F8FA] p-3">
            <p className="text-[12.5px] font-bold text-text">1. 같은 목적의 현금을 두 번 받은 경우</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-1">
              월세 지원을 두 곳에서 받거나, 구직수당과 실업급여를 같은 기간에 받은 경우입니다.
              시스템으로 사후 확인되므로 금액이 크면 반드시 걸립니다.
            </p>
          </div>
          <div className="rounded-xl bg-[#F7F8FA] p-3">
            <p className="text-[12.5px] font-bold text-text">2. 자격이 바뀐 뒤 신고하지 않은 경우</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-1">
              지원을 받는 중에 취업하거나 소득이 기준을 넘으면 지급이 중단되어야 합니다. 이때
              신고하지 않고 계속 받으면 환수 대상이 됩니다.
            </p>
          </div>
          <div className="rounded-xl bg-[#F7F8FA] p-3">
            <p className="text-[12.5px] font-bold text-text">3. 서류를 사실과 다르게 낸 경우</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-1">
              재직·학적·소득 서류를 다르게 제출하면 부정수급으로 처리됩니다. 고의가 아니어도
              환수는 진행되니, 서류는 발급된 그대로 내는 것이 안전합니다.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-bold mb-2">자주 헷갈리는 세 가지</h2>
        <div className="space-y-3 mt-2">
          <div>
            <p className="text-[12.5px] font-bold text-text">월세 지원을 받으면 전세대출은 못 받나요?</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-1">
              받을 수 있습니다. 다만 같은 집에 살면서 월세 지원과 전세임대를 동시에 받는 것은
              어렵습니다. 월세로 살다가 전세로 옮길 때는 기존 지원을 중단하고 새 사업을 신청하는
              순서가 됩니다.
            </p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-text">청년도약계좌를 갖고 있는데 미래적금도 가입할 수 있나요?</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-1">
              동시에 갖고 있을 수는 없습니다. 다만 청년미래적금 모집 기간에 맞춰
              &lsquo;청년미래적금 가입 목적의 특별중도해지&rsquo;로 갈아탈 수는 있습니다.
              순서를 틀리면 납입이 막히니, 미래적금 계좌를 먼저 개설하고 도약계좌를 해지해야
              합니다. 이때 기존 도약계좌의 기여금과 비과세는 그대로 인정됩니다.
            </p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-text">국민취업지원제도에 참여 중인데 지자체 구직수당도 받을 수 있나요?</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-1">
              지자체마다 다릅니다. 국민취업지원제도 참여 중임을 신고하게 하는 곳이 많으니,
              신청 전에 해당 지자체 담당 부서에 조합을 직접 물어보는 것이 가장 빠릅니다.
            </p>
          </div>
        </div>
      </Card>

      <Card className="text-center">
        <p className="text-[12px] text-muted mb-2">내 조건에서 받을 수 있는 조합을 먼저 확인해 보세요</p>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
          <Link href="/" className="text-[12.5px] font-bold text-primary no-underline hover:underline">
            1분 조합 진단 →
          </Link>
          <Link href="/guide/finance" className="text-[12.5px] font-semibold text-primary no-underline hover:underline">
            청년도약계좌 vs 미래적금 →
          </Link>
          <Link href="/guide/job-seeker" className="text-[12.5px] font-semibold text-primary no-underline hover:underline">
            취준생 지원금 →
          </Link>
        </div>
      </Card>
    </>
  );
}
