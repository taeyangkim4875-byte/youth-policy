import type { Metadata } from 'next';
import Card from '@/components/Card';
import { FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '2026년 청년 정책 캘린더 — 올해 모집 일정과 2027년 준비',
  description:
    '2026년에 청년월세·이사비·청년미래적금·창업 지원이 언제 모집됐는지 월별로 정리했습니다. 2027년 모집을 앞두고 미리 확인할 일정과 알림 방법도 함께 안내합니다.',
  alternates: { canonical: '/guide/timeline' },
  openGraph: {
    title: '2026년 청년 정책 캘린더 — 모집 일정과 2027년 준비 | 모든 지원금',
    description:
      '2026년 청년 정책 모집 일정을 월별로 정리하고, 2027년에 대비해 확인할 사항을 안내합니다.',
    url: 'https://youth.moduncalc.com/guide/timeline',
  },
};

const SCHEDULE = [
  {
    month: '1월~2월',
    color: 'text-primary',
    items: [
      ['청년전용창업자금 접수 시작', '중소벤처기업진흥공단 정책자금. 1월 5일부터 예산 소진 시까지 접수 (월별 일정은 중진공 공지 확인)'],
      ['청년창업사관학교 모집', '2026년 1월 30일~2월 13일, 만 39세 이하·창업 3년 이내, 650개사 내외'],
    ],
  },
  {
    month: '3월~5월',
    color: 'text-primary',
    items: [
      ['국토부 청년월세 지원', '3월 30일~5월 29일, 복지로·행정복지센터, 전국 6만 명. 9월 선정 발표'],
      ['서울시 청년월세지원', '5월 6일~19일, 서울주거포털 온라인, 15,000명 전산 추첨'],
      ['서울시 청년수당', '1차 3월, 2차 5월 27일~29일 모집 (회차별 공고 확인)'],
      ['예비창업패키지', '2차 3월 6일~26일, 예비창업자 대상 사업화 자금 평균 0.4억 원'],
    ],
  },
  {
    month: '6월~8월',
    color: 'text-primary',
    items: [
      ['청년미래적금 1차 모집', '6월 22일~7월 3일 가입신청 → 계좌 개설'],
      ['서울시 중개보수·이사비 지원', '상반기 4월 1~14일, 하반기 8월 18~31일. 2024년 1월 이후 서울 전입·이사자, 실비 최대 40만 원'],
      ['청년 전세임대 1순위 수시모집', '2월 24일~12월 31일, LH청약플러스, 7,000호'],
    ],
  },
  {
    month: '9월~12월',
    color: 'text-primary',
    items: [
      ['청년미래적금 2차 모집', '10월 7~16일 가입신청 → 11월 16~27일 계좌 개설. 도약계좌 갈아타기 허용'],
      ['중소기업 취업청년 소득세 감면', '2026년 12월 31일까지 취업한 만 15~34세 청년이 대상(5년간 90%). 2027년 이후 취업분은 연장 여부 확인'],
      ['행복주택·전세임대 수시 공고', 'LH·SH·GH 단지별 공고. LH청약플러스·지자체 공고 확인'],
    ],
  },
];

export default function TimelineGuidePage() {
  return (
    <>
      <FaqJsonLd
        items={[
          {
            q: '2026년에 놓친 청년 정책은 2027년에 언제 다시 신청하나요?',
            a: '사업마다 다릅니다. 국토부 청년월세는 2026년 3~5월, 서울시 청년월세는 5월, 서울시 중개보수·이사비는 상반기 4월·하반기 8월, 청년미래적금은 6월·10월에 모집했습니다. 2027년 일정은 각 기관 공고가 나와야 확정되므로, 전년도 모집 시기를 기준으로 알림을 걸어 두는 것이 안전합니다.',
          },
          {
            q: '상시 신청할 수 있는 제도는 무엇인가요?',
            a: '국민취업지원제도(고용24), 국민내일배움카드, K-패스(카드 발급 후 등록), 청년전용 버팀목 전세대출(잔금일·전입일부터 3개월 이내), 청년전용창업자금(예산 소진 시까지) 등이 있습니다.',
          },
          {
            q: '모집 공고를 놓치지 않으려면 어떻게 해야 하나요?',
            a: '온통청년 앱 알림을 켜고 거주 지자체의 공식 채널(청년몽땅정보통, 서울주거포털, 경기청년포털 등)을 확인하세요. 관심 사업의 전년도 모집 시기를 달력에 등록해 두고, 고용24·K-Startup·중진공 공지도 함께 보는 것이 좋습니다.',
          },
        ]}
      />

      <div className="mb-4">
        <Link href="/" className="text-[12px] text-primary no-underline hover:underline">
          ← 홈으로
        </Link>
      </div>

      <p className="text-[12px] text-primary font-semibold mb-1">정책 캘린더</p>
      <h1 className="text-[22px] font-extrabold leading-tight mb-2">
        2026년 청년 정책은 언제 모집했나
      </h1>
      <p className="text-[12px] text-muted mb-4">
        최종 검토 2026년 12월 23일 · 2026년 공고 일정 정리 · 읽는 데 5분
      </p>

      <Card>
        <p className="text-[12.5px] text-text leading-relaxed mb-3">
          청년 지원사업은 모집 기간이 2주 안팎으로 짧은 경우가 많습니다. 2026년에 실제로 모집한
          일정을 정리해 두었습니다. 2027년 일정은 아직 공고되지 않았으므로, 아래 시기를 기준으로 한 달
          전부터 공식 사이트를 확인하세요. 일정은 기관 사정에 따라 바뀔 수 있습니다.
        </p>
        <div className="bg-primary-bg rounded-lg p-3 text-[11.5px] text-text leading-relaxed">
          <strong className="text-primary">2026년 12월 현재 신청 가능:</strong> 국민취업지원제도,
          국민내일배움카드, K-패스, 중소기업 취업청년 소득세 감면(2026년 12월 31일까지 취업),
          LH 청년 전세임대 1순위(12월 31일까지), 청년전용창업자금(예산 소진 시까지)
        </div>
      </Card>

      {SCHEDULE.map((group) => (
        <Card key={group.month}>
          <h2 className={`text-[14px] font-extrabold mb-3 ${group.color}`}>{group.month}</h2>
          <div className="space-y-3">
            {group.items.map(([title, desc]) => (
              <div key={title}>
                <p className="text-[12.5px] font-bold text-text mb-0.5">{title}</p>
                <p className="text-[12px] text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Card>
      ))}

      <Card>
        <h2 className="text-[14px] font-extrabold mb-3 text-text">2027년을 준비한다면</h2>
        <ul className="text-[12.5px] text-text leading-relaxed space-y-2 list-disc pl-4 mb-3">
          <li>
            <strong>기준 중위소득이 올라갑니다.</strong> 2027년 1인 가구 100% 기준은 월 2,736,042원
            (2026년 2,564,238원)입니다. 소득 기준을 조금 넘던 분이라면 다시 계산해 보세요.
          </li>
          <li>
            <strong>청년 버팀목 전세대출 완화.</strong> 2026년 12월 22일 정부 발표로 연령 상한 만 39세,
            보증금 4억 원으로 넓히는 방안이 나왔습니다. 시행 고시를 확인하세요.
          </li>
          <li>
            <strong>청년미래적금 3차 모집.</strong> 2027년 예산안(가입 대상 확대·우대형 기여금 상향)이
            국회를 통과하면 그에 맞춰 모집 방식이 정해집니다. 금융위원회 공고를 확인하세요.
          </li>
          <li>
            <strong>중소기업 소득세 감면은 일몰 대상입니다.</strong> 2026년 12월 31일까지 취업한
            사람까지만 현행 감면(5년간 90%)이 적용됩니다. 2027년 취업자는 연장 여부를 확인하세요.
          </li>
        </ul>
        <div className="text-[11px] text-muted">
          확인할 곳:{' '}
          <a href="https://www.youthcenter.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">온통청년</a>
          {' · '}
          <a href="https://www.work24.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">고용24</a>
          {' · '}
          <a href="https://www.k-startup.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">K-Startup</a>
          {' · '}
          <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">서울주거포털</a>
        </div>
      </Card>

      <Card>
        <h2 className="text-[14px] font-extrabold mb-3 text-text">모집 공고를 놓치지 않는 방법</h2>
        <ol className="text-[12.5px] text-text leading-relaxed space-y-2 list-decimal pl-4">
          <li>온통청년 앱에서 관심 정책을 저장하고 알림을 허용합니다.</li>
          <li>거주 지자체 공식 채널(서울 청년몽땅정보통, 경기청년포털, 부산 청년포털 등)을 확인합니다.</li>
          <li>전년도 모집 시작일 1~2주 전에 휴대폰 캘린더 알림을 걸어 둡니다.</li>
          <li>필요 서류(주민등록등본, 임대차계약서, 소득금액증명원, 월세 이체내역)를 미리 PDF로 준비합니다.</li>
        </ol>
      </Card>

      <div className="mt-3 space-y-2">
        <Link href="/guide/housing-compare-2026" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">2026~2027 청년 주거지원 비교표</span>
        </Link>
        <Link href="/guide/apply-experience" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">청년 정책 5개 신청 실전 정리</span>
        </Link>
        <Link href="/deadline" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">지금 마감 임박한 정책 보기</span>
        </Link>
      </div>

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        이 글은 2026년 각 기관 공고를 정리한 것입니다. 2027년 일정과 제도는 변경될 수 있으므로 신청 전
        공식 공고를 확인하세요.
      </div>
    </>
  );
}
