import type { Metadata } from 'next';
import Card from '@/components/Card';
import { ArticleJsonLd, FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '2026·2027 기준 중위소득 표 — 60%·100%·150%·200% 계산법',
  description:
    '보건복지부 고시 기준 2026년·2027년 기준 중위소득(1~7인)과 60%·100%·120%·150%·200% 금액, 가구원수 판단, 세전 소득 환산법, 청년 지원금별 소득 기준을 정리했습니다.',
  alternates: { canonical: '/guide/median-income-2026' },
  openGraph: {
    title: '2026·2027 기준 중위소득 표와 소득 기준 읽는 법 | 모든 지원금',
    description:
      '2026년·2027년 기준 중위소득과 비율별 금액, 청년 지원금 소득 기준을 어떻게 읽는지 표와 예시로 정리했습니다.',
    url: 'https://youth.moduncalc.com/guide/median-income-2026',
  },
};

// 보건복지부 고시 (2026년: 제2025-135호, 2027년: 고시 기준값)
const T_2026 = [
  [1, 1538543, 2564238, 3077086, 3846357, 5128476],
  [2, 2519575, 4199292, 5039150, 6298938, 8398584],
  [3, 3215422, 5359036, 6430843, 8038554, 10718072],
  [4, 3896843, 6494738, 7793686, 9742107, 12989476],
  [5, 4534031, 7556719, 9068063, 11335079, 15113438],
  [6, 5133571, 8555952, 10267142, 12833928, 17111904],
  [7, 5709090, 9515150, 11418180, 14272725, 19030300],
];
const T_2027 = [
  [1, 1641625, 2736042, 3283250, 4104063, 5472084],
  [2, 2688387, 4480645, 5376774, 6720968, 8961290],
  [3, 3430855, 5718091, 6861709, 8577136, 11436182],
  [4, 4157931, 6929885, 8315862, 10394828, 13859770],
  [5, 4837811, 8063019, 9675623, 12094528, 16126038],
  [6, 5477521, 9129201, 10955041, 13693802, 18258402],
  [7, 6091599, 10152665, 12183198, 15228998, 20305330],
];

function won(n: number) {
  return n.toLocaleString('ko-KR');
}

function Table({ rows, caption }: { rows: number[][]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11.5px] text-text">
        <thead>
          <tr className="border-b border-line text-left text-muted">
            <th className="py-2 pr-2 font-semibold">가구원</th>
            <th className="py-2 pr-2 font-semibold">60%</th>
            <th className="py-2 pr-2 font-semibold">100%</th>
            <th className="py-2 pr-2 font-semibold">120%</th>
            <th className="py-2 pr-2 font-semibold">150%</th>
            <th className="py-2 font-semibold">200%</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line2">
          {rows.map((r) => (
            <tr key={r[0]}>
              <td className="py-2 pr-2 font-bold">{r[0]}인</td>
              <td className="py-2 pr-2">{won(r[1])}</td>
              <td className="py-2 pr-2 font-semibold text-primary">{won(r[2])}</td>
              <td className="py-2 pr-2">{won(r[3])}</td>
              <td className="py-2 pr-2">{won(r[4])}</td>
              <td className="py-2">{won(r[5])}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-[10.5px] text-muted mt-1.5 leading-relaxed">{caption}</p>
    </div>
  );
}

export default function MedianIncome2026Page() {
  return (
    <>
      <ArticleJsonLd
        title="2026·2027 기준 중위소득 표 — 60%·100%·150%·200% 계산법"
        description="보건복지부 고시 기준 2026년·2027년 기준 중위소득과 비율별 금액, 가구원수 판단, 청년 지원금별 소득 기준을 정리했습니다."
        url="https://youth.moduncalc.com/guide/median-income-2026"
        datePublished="2026-12-23"
        dateModified="2026-12-23"
      />
      <FaqJsonLd
        items={[
          {
            q: '2026년 기준 중위소득 1인 가구는 얼마인가요?',
            a: '2026년 기준 중위소득 100%는 1인 가구 월 2,564,238원, 2인 가구 4,199,292원, 3인 5,359,036원, 4인 6,494,738원입니다(보건복지부 고시 제2025-135호). 2027년에는 1인 2,736,042원, 2인 4,480,645원, 3인 5,718,091원, 4인 6,929,885원으로 고시됐습니다.',
          },
          {
            q: '중위소득 150% 이하는 월 소득이 얼마까지인가요?',
            a: '2026년 기준 1인 가구는 월 3,846,357원, 2인 가구 6,298,938원, 3인 가구 8,038,554원, 4인 가구 9,742,107원 이하입니다. 세전 기준이며, 정책에 따라 연소득(총급여)이나 건강보험료 고지액으로 확인하기도 합니다.',
          },
          {
            q: '소득은 세전인가요, 세후인가요?',
            a: '대부분 세전 총소득(총급여·사업소득 등) 기준입니다. 급여명세서의 공제 전 금액이나 소득금액증명원, 원천징수영수증의 총급여를 기준으로 봅니다. 정책마다 전년도 소득을 볼지 최근 소득을 볼지가 다르므로 공고문의 기준 연도를 확인하세요.',
          },
          {
            q: '가구원수는 어떻게 세나요?',
            a: '정책마다 다릅니다. 주민등록등본상 동일 세대 기준으로 보는 경우(서울시 청년월세 등)와, 청년가구와 부모를 포함한 원가구를 나눠 보는 경우(국토부 청년월세)가 있습니다. 청약·공공임대는 배우자·직계존비속 등 무주택 세대구성원 기준을 씁니다.',
          },
        ]}
      />

      <div className="mb-4">
        <Link href="/" className="text-[12px] text-primary no-underline hover:underline">
          ← 홈으로
        </Link>
      </div>

      <p className="text-[12px] text-primary font-semibold mb-1">기초 지식</p>
      <h1 className="text-[22px] font-extrabold leading-tight mb-2">
        2026·2027 기준 중위소득, 표로 바로 확인하기
      </h1>
      <p className="text-[12px] text-muted mb-4">
        최종 검토 2026년 12월 23일 · 보건복지부 고시 기준 · 읽는 데 6분
      </p>

      <Card>
        <p className="text-[12.5px] text-text leading-relaxed mb-3">
          청년 지원금 공고에는 &ldquo;기준 중위소득 60% 이하&rdquo;, &ldquo;150% 이하&rdquo; 같은
          표현이 자주 나옵니다. 기준 중위소득은 보건복지부가 매년 8월 1일까지 고시하는 가구별
          소득의 중간값이고, 정책마다 여기에 비율을 곱해 소득 상한을 정합니다.
        </p>
        <div className="bg-primary-bg rounded-lg p-3 text-[12px] text-text leading-relaxed">
          <strong className="text-primary">계산식:</strong> 소득 상한 = 내 가구원수 기준 중위소득
          100% × 정책 비율. 예) 2026년 1인 가구 기준 중위소득 150% = 2,564,238원 × 1.5 =
          3,846,357원
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-2 text-text">2026년 기준 중위소득 (월, 원)</h2>
        <Table
          rows={T_2026}
          caption="출처: 보건복지부 고시 제2025-135호(2025.8.1. 공표, 2026.1.1. 시행). 100%는 고시 원값, 60·120·150·200%는 고시값에 비율을 곱해 원 단위로 반올림한 참고값입니다. 8인 이상은 7인 기준에 1인당 959,198원을 더합니다."
        />
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-2 text-text">2027년 기준 중위소득 (월, 원)</h2>
        <Table
          rows={T_2027}
          caption="출처: 보건복지부 2027년 기준 중위소득 고시(2026년 공표). 100%는 고시 원값, 비율별 금액은 계산값입니다. 8인 이상은 7인 기준에 1인당 1,023,464원을 더합니다. 2027년 공고부터 이 표가 적용됩니다."
        />
        <p className="text-[11px] text-muted mt-2 leading-relaxed">
          * 2026년 대비 1인 가구 100% 기준 6.70%(2,564,238원 → 2,736,042원) 올랐습니다. 해가 바뀌면
          전년도 소득으로 심사하더라도 기준 중위소득은 신청 연도 고시를 쓰는 경우가 많으니 공고문의
          기준 연도를 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">청년 지원금별 소득 기준 한눈에 보기</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11.5px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold">사업</th>
                <th className="py-2 pr-2 font-semibold">소득 기준</th>
                <th className="py-2 font-semibold">2026년 1인 기준</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2 align-top">
              <tr>
                <td className="py-2 pr-2 font-bold">국토부 청년월세</td>
                <td className="py-2 pr-2">청년가구 중위 60% 이하 + 원가구 100% 이하</td>
                <td className="py-2">청년가구 월 1,538,543원 이하</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">서울시 청년월세</td>
                <td className="py-2 pr-2">가구 중위 48% 초과 ~ 150% 이하</td>
                <td className="py-2">월 1,230,834원 초과 ~ 3,846,357원 이하</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">청년미래적금</td>
                <td className="py-2 pr-2">총급여 7,500만 원 이하 + 가구 중위 200% 이하 (우대형은 150% 이하)</td>
                <td className="py-2">가구 1인 월 5,128,476원 이하</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">국민취업지원제도 1유형</td>
                <td className="py-2 pr-2">요건심사형 중위 60% 이하 · 청년 선발형 중위 120% 이하</td>
                <td className="py-2">1,538,543원 / 3,077,086원 이하</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">청년전용 버팀목 전세대출</td>
                <td className="py-2 pr-2">부부합산 연소득 5,000만 원 이하 (중위소득 비율이 아님)</td>
                <td className="py-2">월 약 416만 원 이하</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">행복주택 (청년)</td>
                <td className="py-2 pr-2">도시근로자 가구원수별 월평균소득 100% 이하 (1인 120%)</td>
                <td className="py-2">월 457만 6,036원 이하</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-muted mt-2 leading-relaxed">
          * 국민취업지원제도 1유형 선발형 청년특례의 120%는 별도 기준이며, 2026년 구직촉진수당은 월
          60만 원×6개월입니다. 행복주택 등 공공임대는 기준 중위소득이 아니라 도시근로자 월평균소득을
          사용하므로 표를 따로 봐야 합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">내 소득을 기준 중위소득 비율로 바꾸는 법</h2>
        <div className="space-y-3 text-[12.5px] text-text leading-relaxed">
          <div className="rounded-lg bg-[#F7F8FA] p-3">
            <p className="font-bold mb-1">① 월 급여(세전)로 계산</p>
            <p className="text-muted">
              연봉 4,000만 원이면 월 333만 3,333원입니다. 2026년 1인 기준 중위소득(2,564,238원)으로
              나누면 333.3만 ÷ 256.4만 × 100 ≈ 130%입니다. 150% 이하 정책은 신청 가능, 120% 이하
              정책은 초과합니다.
            </p>
          </div>
          <div className="rounded-lg bg-[#F7F8FA] p-3">
            <p className="font-bold mb-1">② 상여·성과급 포함 총급여로 확인</p>
            <p className="text-muted">
              소득 심사는 기본급이 아니라 총급여(상여·수당 포함)나 소득금액증명원 금액으로 합니다.
              홈택스에서 ‘소득금액증명원’을 발급하거나 회사에 원천징수영수증을 요청해 확인하세요.
            </p>
          </div>
          <div className="rounded-lg bg-[#F7F8FA] p-3">
            <p className="font-bold mb-1">③ 건강보험료 고지액으로 확인하는 방법</p>
            <p className="text-muted">
              서울시 청년월세·이사비 지원처럼 건강보험료 고지액을 기준으로 소득을 판정하는 사업도
              있습니다. 이 경우 공고문에 첨부된 ‘소득 기준 건강보험료 표’와 내 고지서를 비교하세요.
              피부양자라면 부양자(부모 등)의 고지액을 기준으로 판정합니다.
            </p>
          </div>
          <div className="rounded-lg bg-[#F7F8FA] p-3">
            <p className="font-bold mb-1">④ 가구원수 정하기</p>
            <p className="text-muted">
              ‘가구’는 주민등록등본상 같은 주소의 세대원을 기준으로 합니다. 다만 국토부 청년월세는
              청년가구(본인·배우자·자녀)와 원가구(청년가구+부모)를 나눠 봅니다. 만 30세 이상·기혼 등은
              원가구를 보지 않는 경우가 있으니 공고문의 가구원 기준을 확인하세요.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">자주 하는 실수</h2>
        <ul className="text-[12.5px] text-text leading-relaxed space-y-2 list-disc pl-4">
          <li>
            <strong>실수령액으로 계산</strong> — 4대 보험·세금을 뗀 실수령액이 아니라 세전 총급여가
            기준입니다.
          </li>
          <li>
            <strong>전년도 기준 중위소득 사용</strong> — 신청 연도 고시를 적용하는 사업이 많습니다.
            2027년 신청이라면 2027년 표를 확인하세요.
          </li>
          <li>
            <strong>가구원수 누락</strong> — 주민등록등본상 함께 등재된 가족 소득이 합산됩니다.
            전입신고·세대 분리 상태를 먼저 확인하세요.
          </li>
          <li>
            <strong>소득 기준과 별개인 연소득 기준</strong> — 청년미래적금은 총급여 7,500만 원 이하와
            가구 중위소득 200% 이하를 <u>동시에</u> 충족해야 합니다.
          </li>
        </ul>
      </Card>

      <div className="mt-3 space-y-2">
        <Link href="/guide/income-check" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">내 소득, 중위소득 몇 %일까 — 1분 계산</span>
        </Link>
        <Link href="/guide/housing-compare-2026" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">2026~2027 청년 주거지원 비교표</span>
        </Link>
        <Link href="/guide/terms" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">청년정책 용어 사전 — 소득인정액·원가구·기준 중위소득</span>
        </Link>
      </div>

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        출처:{' '}
        <a href="https://www.mohw.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">보건복지부 기준 중위소득 고시</a>
        {' · '}
        <a href="https://www.law.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">국민기초생활 보장법 제6조의2</a>
        <br />
        이 글은 2026년 12월 23일 기준 고시를 정리한 참고 정보입니다. 정책별 소득 기준은 해당 공고문을
        최종 기준으로 확인하세요.
      </div>
    </>
  );
}
