import type { Metadata } from 'next';
import Card from '@/components/Card';
import { ArticleJsonLd, FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  alternates: { canonical: '/guide/first-independence' },
  title: '자취 첫날, 전입신고 다음에 뭐 해야 할까',
  description:
    '이사 후 14일 안에 전입신고와 확정일자, 그다음 월세 지원·이사비·전세대출·청년미래적금까지. 처음 자취할 때 해야 할 일을 순서대로 정리했습니다.',
  openGraph: {
    title: '자취 첫날, 전입신고 다음에 뭐 해야 할까',
    description:
      '이사하고 14일 안에 전입신고와 확정일자, 그다음 월세 지원과 이사비 신청. 이 순서를 몰라 이사비를 한 달 놓쳤던 경험까지 같이 담았어요.',
    url: 'https://youth.moduncalc.com/guide/first-independence',
  },
};

export default function FirstIndependencePage() {
  return (
    <>
      <ArticleJsonLd
        title="자취 처음 시작하는 청년을 위한 정책 총정리"
        description="이사 후 14일 안에 전입신고와 확정일자, 그다음 월세 지원·이사비·전세대출·청년미래적금까지. 처음 자취할 때 해야 할 일을 순서대로 정리했습니다."
        url="https://youth.moduncalc.com/guide/first-independence"
        datePublished="2026-08-13"
        dateModified="2026-12-23"
      />
      <FaqJsonLd
        items={[
          {
            q: '자취를 처음 시작할 때 가장 먼저 해야 할 행정 처리는?',
            a: '이사 후 14일 이내에 주민센터에 전입신고를 해야 합니다. 전입신고와 동시에 확정일자도 받아두세요. 이 두 가지가 보증금을 지키는 기본 중의 기본입니다.',
          },
          {
            q: '서울에서 자취하면 월세 지원을 얼마나 받을 수 있나요?',
            a: '서울시 청년월세지원은 월 최대 20만 원을 최대 12개월간(총 240만 원) 지원합니다. 2026년 기준 서울 거주 19~39세 무주택 청년으로, 임차보증금 8천만 원 이하·월세 60만 원 이하 주택에 거주하고 가구 기준 중위소득 48% 초과~150% 이하에 해당해야 합니다. 취업 여부와 무관합니다.',
          },
          {
            q: '자취 첫 달에 신청할 수 있는 청년정책이 있나요?',
            a: '전입신고 후 바로 신청할 수 있는 정책이 여러 가지입니다. 서울시 기준으로 월세 지원, 이사비 지원(최대 40만 원), K-패스 교통비 환급을 우선 챙기세요. 전입신고 기준으로 신청 자격이 생기는 경우가 많습니다.',
          },
        ]}
      />

      <Link
        href="/"
        className="text-sm text-primary no-underline hover:underline mb-4 inline-block"
      >
        ← 홈으로
      </Link>

      {/* Hero */}
      <div className="mb-5">
        <p className="text-xs text-primary font-semibold mb-1">자취 입문 가이드</p>
        <h1 className="text-[22px] font-extrabold leading-tight mb-2">
          자취 처음 시작하는 청년을 위한 정책 총정리
        </h1>
        <p className="text-[13px] text-muted">
          최종 검토: 2026년 12월 23일 · 공식 공고 기준 · 읽는 데 7분
        </p>
      </div>

      {/* 도입 */}
      <div className="bg-primary text-white rounded-[var(--radius)] p-4 mb-3">
        <p className="text-[13px] font-bold mb-1">자취 처음이라 뭐부터 해야 할지 모르겠다면</p>
        <p className="text-[15px] font-extrabold leading-snug">
          전입신고 → 확정일자 → 월세 지원 신청. 이 순서만 기억하세요.
        </p>
        <p className="text-[12px] opacity-80 mt-1">
          이사 후 14일 안에 전입신고와 확정일자를 끝내고, 월세·이사비 지원 모집 기간을 확인하세요.
        </p>
      </div>

      {/* 들어가며 */}
      <Card>
        <h2 className="text-base font-bold mb-3">들어가며</h2>
        <div className="space-y-3 text-[13px] text-text leading-relaxed">
          <p>
            처음 자취를 시작하면 전입신고·확정일자 같은 행정 절차부터 월세 지원·이사비
            지원 같은 정책까지 챙길 것이 한꺼번에 생깁니다. 순서를 모르면 모집 기간을
            그냥 지나치기 쉽습니다.
          </p>
          <p>
            서울시 청년월세지원만 해도 최대 240만 원, 중개보수·이사비 지원은 최대 40만 원입니다.
            조건만 맞으면 받을 수 있는데도 존재를 몰라 넘기는 경우가 많아, 처음 자취하는
            분들이 놓치지 않도록 신청 순서대로 정리했습니다.
          </p>
          <p>
            거창하게 준비하려고 하면 오히려 못 합니다. 일단 이사하고 며칠 안에
            해야 할 것들부터 순서대로 보여드릴게요.
          </p>
        </div>
      </Card>

      {/* 체크리스트 */}
      <Card>
        <h2 className="text-base font-bold mb-3">자취 시작 전 · 직후 체크리스트</h2>
        <p className="text-[12px] text-muted mb-3">이사 당일~2주 이내에 해야 하는 것들입니다.</p>
        <div className="space-y-2">
          {[
            { done: true, text: '전입신고 (이사 후 14일 이내 필수)', sub: '주민센터 또는 정부24 온라인' },
            { done: true, text: '확정일자 받기 (보증금 보호)', sub: '전입신고와 동시에 가능, 600원' },
            { done: true, text: '서울시 월세 지원 신청', sub: '서울주거포털 또는 주민센터' },
            { done: true, text: '이사비 지원 신청 (선착순!)', sub: '서울시 기준 최대 40만 원' },
            { done: false, text: 'K-패스 카드 발급', sub: '대중교통 환급 20~53%' },
            { done: false, text: '공과금 자동이체 설정', sub: '전기·가스·수도·관리비' },
            { done: false, text: '청년미래적금 가입 검토', sub: '월 50만 원, 3년, 정부기여금 납입액의 6~12%' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-2.5 bg-[#F7F8FA] rounded-lg">
              <div className={`shrink-0 w-4 h-4 rounded-full mt-0.5 flex items-center justify-center text-[10px] font-bold ${item.done ? 'bg-primary text-white' : 'border-2 border-line bg-white text-muted'}`}>
                {item.done ? '✓' : ''}
              </div>
              <div>
                <p className="text-[13px] font-semibold text-text">{item.text}</p>
                <p className="text-[11px] text-muted">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 정책 목록 */}
      <div className="mb-2">
        <h2 className="text-base font-extrabold text-text">바로 신청할 수 있는 정책</h2>
        <p className="text-[12px] text-muted mt-0.5">신청해야 하는 순서대로 정리했습니다.</p>
      </div>

      {/* 1. 전입신고 */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary text-white text-[11px] font-bold shrink-0">1</span>
          <h3 className="text-[14px] font-bold text-text">전입신고 — 이사 후 14일 이내 필수</h3>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-xl p-3 mb-3">
          <p className="text-[12px] font-bold text-red-700">14일 넘기면 과태료 최대 5만 원!</p>
          <p className="text-[11px] text-red-600 mt-0.5">이게 진짜 중요합니다. 까먹지 마세요.</p>
        </div>
        <div className="space-y-2 text-[13px] text-text leading-relaxed">
          <p>
            전입신고는 새 주소지로 주민등록을 옮기는 겁니다. 월세 지원, 이사비 지원을
            비롯한 대부분의 청년정책이 <strong>해당 지역에 전입신고된 날짜를 기준</strong>으로
            자격을 판단하기 때문에, 이사하자마자 바로 하는 게 좋습니다.
          </p>
          <p>
            방법은 두 가지입니다. 가까운 주민센터에 직접 가거나,
            정부24(gov.kr)에서 온라인으로 신청할 수 있습니다. 신분증 하나만 있으면 됩니다.
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
          <div className="bg-[#F7F8FA] rounded-lg p-2.5 text-center">
            <p className="font-bold text-text">오프라인</p>
            <p className="text-muted">주민센터 방문<br />신분증 지참</p>
          </div>
          <div className="bg-primary-bg rounded-lg p-2.5 text-center">
            <p className="font-bold text-primary">온라인</p>
            <p className="text-muted">정부24(gov.kr)<br />공동인증서 필요</p>
          </div>
        </div>
      </Card>

      {/* 2. 확정일자 */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary text-white text-[11px] font-bold shrink-0">2</span>
          <h3 className="text-[14px] font-bold text-text">확정일자 받기 — 보증금을 지키는 방어막</h3>
        </div>
        <div className="space-y-2 text-[13px] text-text leading-relaxed">
          <p>
            전입신고와 세트로 처리해야 합니다. 확정일자는 임대차 계약서에 날짜 도장을
            찍어주는 건데, 이게 있어야 나중에 집이 경매로 넘어가도 보증금을 돌려받을
            우선순위가 생깁니다.
          </p>
          <p>
            주민센터에서 전입신고할 때 &ldquo;확정일자도 같이 주세요&rdquo;라고 하면
            됩니다. 비용은 <strong>600원</strong>입니다. 이 600원이 수백만 원 보증금을
            지켜줍니다.
          </p>
        </div>
        <div className="mt-3 bg-amber-50 rounded-xl p-3 text-[12px]">
          <strong className="text-amber-800">주의:</strong>
          <span className="text-amber-700"> 전입신고와 확정일자는 둘 다 해야 합니다. 하나만 해서는 보증금 보호가 완전하지 않습니다.</span>
        </div>
      </Card>

      {/* 3. 월세 지원 */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary text-white text-[11px] font-bold shrink-0">3</span>
          <h3 className="text-[14px] font-bold text-text">월세 지원 신청 — 서울시 기준 월 최대 20만 원</h3>
        </div>
        <div className="bg-primary-bg rounded-xl p-4 mb-3">
          <div className="text-[22px] font-extrabold text-primary-d">월 20만 원 × 최대 12개월</div>
          <div className="text-[11px] text-muted mt-1">생애 1회 · 최대 12개월 · 240만 원</div>
        </div>
        <div className="space-y-2 text-[13px] text-text leading-relaxed">
          <p>
            2026년 서울시 청년월세지원은 월세 거주 무주택 청년이면 취업 여부와 관계없이
            신청할 수 있습니다. 소득 기준은 가구 기준 중위소득 48% 초과~150% 이하이고,
            소득이 낮을수록 유리한 것은 아닙니다(48% 이하는 주거급여·국토부 월세 대상).
          </p>
          <p>
            &ldquo;나는 직장인도 아닌데 되겠어?&rdquo;라고 미리 포기할 필요가 없습니다.
            공고문의 제외 대상(주택 소유, 청년수당 수혜 중 등)에 해당하지 않으면 신청할 수 있습니다.
          </p>
        </div>
        <div className="mt-3 space-y-1.5 text-[12px]">
          <p className="font-bold text-text mb-1">주요 신청 요건 (서울시 기준)</p>
          {[
            '만 19세 ~ 39세 청년 (제대군인 최대 만 42세)',
            '서울시 거주 + 임대차계약 주소에 전입신고 완료',
            '무주택 임차인 본인',
            '가구 기준 중위소득 48% 초과 ~ 150% 이하 (2026년 1인 3,846,357원 이하)',
            '임차보증금 8천만 원 이하, 월세 60만 원 이하 주택',
          ].map((req, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-primary shrink-0 mt-0.5">•</span>
              <span className="text-text">{req}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 text-[12px] text-muted bg-[#F7F8FA] rounded-lg p-2.5">
          <strong>신청 방법:</strong> 서울주거포털(housing.seoul.go.kr) 또는 거주지 주민센터 방문
        </div>
      </Card>

      {/* 4. 이사비 */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary text-white text-[11px] font-bold shrink-0">4</span>
          <h3 className="text-[14px] font-bold text-text">중개보수·이사비 지원 — 서울시 최대 40만 원</h3>
        </div>
        <div className="bg-[#FFF3E0] rounded-xl p-4 mb-3">
          <div className="text-[22px] font-extrabold text-[#E65100]">최대 40만 원 지급</div>
          <div className="text-[11px] text-muted mt-1">실제 지출액 기준 · 생애 1회 · 청년몽땅정보통</div>
        </div>
        <div className="space-y-2 text-[13px] text-text leading-relaxed">
          <p>
            2026년 사업명은 ‘청년 부동산 중개보수 및 이사비 지원’입니다. 중개보수 또는 이사비 중
            한 항목을 골라 실제 지출액만큼 최대 40만 원을 받습니다(정액 아님). 2024년 1월 1일
            이후 서울로 전입·이사한 만 19~39세 무주택 청년가구가 대상이고, 거래금액 2억 원 이하·
            가구 중위소득 150% 이하 조건이 붙습니다.
          </p>
          <p>
            <strong>신청 기간이 짧습니다.</strong> 2026년에는 상반기 4월 1~14일, 하반기 8월 18~31일에
            모집했고, 자격 충족자가 많으면 사회적 약자·주거취약청년 우선, 소득 낮은 순으로 선정합니다.
          </p>
        </div>
        <div className="mt-3 bg-[#FFF3E0] rounded-lg p-2.5 text-[12px] text-[#E65100]">
          <strong>주의:</strong> 이사비 지원은 이사 후에 신청하는 경우가 많으니, 영수증·계약서를 꼭 보관해두세요.
        </div>
      </Card>

      {/* 5. K-패스 */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary text-white text-[11px] font-bold shrink-0">5</span>
          <h3 className="text-[14px] font-bold text-text">K-패스 교통비 환급 — 최대 53% 돌려받기</h3>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3 text-center text-[12px]">
          <div className="bg-[#F7F8FA] rounded-lg p-2.5">
            <p className="font-bold text-text">일반</p>
            <p className="text-primary font-extrabold text-[16px]">20%</p>
            <p className="text-muted">환급</p>
          </div>
          <div className="bg-primary-bg rounded-lg p-2.5">
            <p className="font-bold text-primary">청년</p>
            <p className="text-primary font-extrabold text-[16px]">30%</p>
            <p className="text-muted">환급</p>
          </div>
          <div className="bg-[#F7F8FA] rounded-lg p-2.5">
            <p className="font-bold text-text">저소득층</p>
            <p className="text-primary font-extrabold text-[16px]">53%</p>
            <p className="text-muted">환급</p>
          </div>
        </div>
        <div className="space-y-2 text-[13px] text-text leading-relaxed">
          <p>
            매달 지하철·버스를 15회 이상 타면 교통비 일부를 다음 달에 돌려줍니다.
            청년(만 19~34세)이면 30% 환급입니다. 별도 카드를 만들어서 교통비를
            결제하면 알아서 계산됩니다.
          </p>
          <p>
            서울에서 자취하면 출퇴근·외출 때 대중교통을 많이 탈 수밖에 없어서,
            K-패스 효과가 꽤 큽니다. 월 교통비 7만 원이면 30% 환급 시 월 2.1만 원,
            연간 25만 원 정도 돌려받습니다.
          </p>
        </div>
        <div className="mt-3 text-[12px] text-muted bg-[#F7F8FA] rounded-lg p-2.5">
          <strong>신청:</strong> K-패스 앱 설치 또는 카드사 K-패스 카드 발급 → 교통비 자동 환급
        </div>
      </Card>

      {/* 6. 전세대출 */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary text-white text-[11px] font-bold shrink-0">6</span>
          <h3 className="text-[14px] font-bold text-text">청년 전세대출 — 버팀목·청년전용 버팀목</h3>
        </div>
        <div className="space-y-2 text-[13px] text-text leading-relaxed">
          <p>
            월세보다 전세가 장기적으로 이득인 경우가 많지만, 목돈이 없는 청년에겐
            진입 장벽이 높습니다. 그래서 정부가 저금리 전세대출을 지원합니다.
          </p>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-2 pr-2 text-muted font-bold">상품</th>
                <th className="text-left py-2 px-2 font-bold text-text">금리</th>
                <th className="text-left py-2 pl-2 font-bold text-text">한도</th>
              </tr>
            </thead>
            <tbody className="text-text">
              <tr className="border-b border-line2">
                <td className="py-2 pr-2">버팀목 전세대출</td>
                <td className="py-2 px-2 text-primary font-semibold">연 2.5% 내외~</td>
                <td className="py-2 pl-2">수도권 최대 1억 2,000만 원</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2">청년전용 버팀목</td>
                <td className="py-2 px-2 text-primary font-semibold">연 2.2~3.3%</td>
                <td className="py-2 pl-2">최대 1억 5,000만 원 (보증금의 80%)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2">중소기업 취업청년 대출</td>
                <td className="py-2 px-2 text-primary font-semibold">1.5% (기존 차주)</td>
                <td className="py-2 pl-2">2024년 12월 신규 접수 종료</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-3 text-[12px] text-muted">
          * 2026년 10월 고시 기준입니다. 금리는 소득·보증금에 따라 달라지고, 주택도시기금 기금e든든·수탁은행에서 최신 조건을 확인하세요.
        </div>
      </Card>

      {/* 7. 적금 */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary text-white text-[11px] font-bold shrink-0">7</span>
          <h3 className="text-[14px] font-bold text-text">청년미래적금 가입 — 정부가 돈을 얹어주는 적금</h3>
        </div>
        <div className="bg-primary-bg rounded-xl p-4 mb-3">
          <div className="text-[20px] font-extrabold text-primary-d">월 50만 원 × 3년 = 목돈</div>
          <div className="text-[11px] text-muted mt-1">정부기여금 납입액의 6~12% (월 3만~6만 원) + 이자 비과세</div>
        </div>
        <div className="space-y-2 text-[13px] text-text leading-relaxed">
          <p>
            자취 첫 달부터 고민할 게 하나 더 있습니다. 바로 목돈 마련입니다.
            자취 시작하면 지출이 갑자기 늘어나서 &ldquo;적금은 나중에&rdquo; 하기 쉬운데,
            청년미래적금은 늦게 시작할수록 손해입니다.
          </p>
          <p>
            여유 금액이 작아도 됩니다. 월 10만 원부터 시작할 수 있고,
            정부가 기여금을 얹어주니까 일반 적금보다 확실히 유리합니다.
          </p>
        </div>
        <div className="mt-3 text-[12px] text-muted bg-[#F7F8FA] rounded-lg p-2.5">
          <strong>신청:</strong> 취급 은행 앱에서 비대면 가입. 2026년 2차 모집은 10월 7~16일 신청,
          11월 16~27일 계좌 개설이었습니다. 다음 모집 일정은 금융위원회 공고를 확인하세요.
        </div>
      </Card>

      {/* 놓치기 쉬운 것들 */}
      <Card>
        <h2 className="text-base font-bold mb-3">처음 자취할 때 놓치기 쉬운 것들</h2>
        <div className="space-y-4 text-[13px] text-text leading-relaxed">
          <p>
            첫 자취에서 가장 흔히 놓치는 것은 행정 처리와 모집 기간입니다. 전입신고를 늦게 하면
            월세 지원의 거주 요건 판단이 밀리고, 이사비 지원처럼 짧게 모집하는 사업은 공고를
            지나치면 다음 회차까지 기다려야 합니다.
          </p>
          <div className="bg-red-50 rounded-xl p-3 border-l-4 border-red-300">
            <p className="font-semibold text-red-800 mb-1">놓치기 쉬운 항목</p>
            <ul className="text-red-700 space-y-1 list-disc pl-4 text-[12px]">
              <li>중개보수·이사비 지원 — 모집 기간이 2주 남짓이라 지나치기 쉬움</li>
              <li>K-패스 — 카드만 만들고 앱 등록을 안 하면 환급 없음</li>
              <li>전입신고 — 이사 후 14일 이내, 월세 지원은 전입신고가 필수</li>
              <li>공과금 자동이체 — 연체 전에 신청해 두면 관리가 편함</li>
            </ul>
          </div>
          <p>
            이 순서대로 처리해 두면 놓치는 일이 줄어듭니다.
          </p>
          <div className="bg-primary-bg rounded-xl p-3">
            <p className="text-[12px] font-bold text-primary mb-2">추천 순서 (이사 당일~1개월)</p>
            <ol className="text-[12px] text-text space-y-1 list-decimal pl-4">
              <li>이사 당일 또는 다음 날: 전입신고 + 확정일자</li>
              <li>이사 3일 이내: 공과금 자동이체 설정</li>
              <li>이사 1주일 이내: 중개보수·이사비 지원 공고 확인</li>
              <li>이사 2주 이내: 서울시 또는 국토부 청년월세 모집 기간 확인</li>
              <li>이사 1개월 이내: K-패스 카드 등록, 청년미래적금 모집 일정 확인</li>
            </ol>
          </div>
        </div>
      </Card>

      {/* 월별 지출 시뮬레이션 */}
      <Card>
        <h2 className="text-base font-bold mb-1">월별 지출 시뮬레이션</h2>
        <p className="text-[12px] text-muted mb-3">서울 원룸 기준 (관악구·노원구·은평구 수준), 정책 활용 전후 비교</p>
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-[#F7F8FA] rounded-xl p-3">
            <p className="text-[11px] text-muted font-semibold mb-2">정책 활용 전</p>
            <div className="space-y-1.5 text-[12px] text-text">
              <div className="flex justify-between"><span>월세</span><span className="font-semibold">55만 원</span></div>
              <div className="flex justify-between"><span>교통비</span><span className="font-semibold">7만 원</span></div>
              <div className="flex justify-between"><span>식비</span><span className="font-semibold">30만 원</span></div>
              <div className="flex justify-between"><span>공과금</span><span className="font-semibold">5만 원</span></div>
              <div className="flex justify-between"><span>통신비</span><span className="font-semibold">4만 원</span></div>
              <div className="border-t border-line mt-1 pt-1 flex justify-between font-extrabold">
                <span>합계</span><span>101만 원</span>
              </div>
            </div>
          </div>
          <div className="bg-primary-bg rounded-xl p-3">
            <p className="text-[11px] text-primary font-semibold mb-2">정책 활용 후</p>
            <div className="space-y-1.5 text-[12px] text-text">
              <div className="flex justify-between"><span>월세</span><span className="font-semibold">55만 원</span></div>
              <div className="flex justify-between text-primary"><span>월세 지원</span><span className="font-semibold">-20만 원</span></div>
              <div className="flex justify-between"><span>교통비</span><span className="font-semibold">7만 원</span></div>
              <div className="flex justify-between text-primary"><span>K-패스 환급</span><span className="font-semibold">-2.1만 원</span></div>
              <div className="flex justify-between"><span>식비</span><span className="font-semibold">30만 원</span></div>
              <div className="flex justify-between"><span>공과금</span><span className="font-semibold">5만 원</span></div>
              <div className="flex justify-between"><span>통신비</span><span className="font-semibold">4만 원</span></div>
              <div className="border-t border-primary/20 mt-1 pt-1 flex justify-between font-extrabold text-primary">
                <span>합계</span><span>78.9만 원</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-primary text-white rounded-xl p-3 text-center">
          <p className="text-[12px] mb-0.5">정책 활용만으로 월</p>
          <p className="text-[22px] font-extrabold">약 22만 원 절약</p>
          <p className="text-[11px] opacity-80">연간 264만 원 · 이사비·적금 기여금 제외 수치</p>
        </div>
        <p className="text-[11px] text-muted mt-2">
          * 실제 금액은 거주지·소득 수준에 따라 다릅니다. 참고 수치입니다.
        </p>
      </Card>

      {/* 유의사항 & FAQ */}
      <Card>
        <h2 className="text-base font-bold mb-3">자주 받는 질문</h2>
        <div className="space-y-3">
          <div className="p-3 bg-[#F7F8FA] rounded-xl">
            <p className="text-[13px] font-semibold text-text mb-1">
              &ldquo;취준생인데 월세 지원 받을 수 있나요?&rdquo;
            </p>
            <p className="text-[12px] text-muted">
              취업 여부는 자격 요건이 아닙니다. 서울시 청년월세지원은 가구 기준 중위소득
              48% 초과~150% 이하이면서 무주택·거주 요건을 충족하면 신청할 수 있습니다.
              소득이 48% 이하이면 국토부 청년월세나 주거급여 쪽을 확인하세요.
            </p>
          </div>
          <div className="p-3 bg-[#F7F8FA] rounded-xl">
            <p className="text-[13px] font-semibold text-text mb-1">
              &ldquo;월세 지원이랑 이사비 지원 동시에 받을 수 있나요?&rdquo;
            </p>
            <p className="text-[12px] text-muted">
              서울시 월세 지원과 서울시 중개보수·이사비 지원은 별개 사업이라 함께 받을 수 있습니다.
              다만 같은 목적의 다른 기관 지원(국토부 월세, 자치구 월세 등)과는 중복이 제한되므로
              공고문의 제외 대상 확인이 필요합니다.
            </p>
          </div>
          <div className="p-3 bg-[#F7F8FA] rounded-xl">
            <p className="text-[13px] font-semibold text-text mb-1">
              &ldquo;원룸 보증금이 높으면 월세 지원을 못 받나요?&rdquo;
            </p>
            <p className="text-[12px] text-muted">
              2026년 서울시 기준 임차보증금 8천만 원 이하, 월세 60만 원 이하 주택이어야 합니다.
              월세가 60만 원을 넘어도 보증금 월세 환산액(4.5%)과 합산해 90만 원 이하면 신청할 수 있습니다.
            </p>
          </div>
        </div>
      </Card>

      {/* 관련 가이드 */}
      <div className="mb-2 mt-1">
        <p className="text-[12px] font-bold text-muted">관련 가이드</p>
      </div>
      <div className="space-y-2">
        <Link
          href="/guide/housing"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            서울시 청년월세지원·이사비 2026 신청 조건과 서류
          </span>
          <p className="text-[11px] text-muted mt-0.5">자격 요건·신청 기간·준비 서류 정리</p>
        </Link>
        <Link
          href="/guide/finance"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            청년도약계좌 vs 청년미래적금 — 3년이면 얼마 모일까
          </span>
          <p className="text-[11px] text-muted mt-0.5">자취 첫 달부터 적금 시작을 권하는 이유</p>
        </Link>
        <Link
          href="/guide/seoul"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            서울 청년 정책 총정리 — 겹쳐 받는 조합
          </span>
          <p className="text-[11px] text-muted mt-0.5">서울시 주요 청년 지원 정책 모아보기</p>
        </Link>
      </div>

      {/* 나에게 맞는 정책 CTA */}
      <div className="mt-4">
        <Link
          href="/"
          className="block w-full py-3 bg-primary text-white text-center rounded-[var(--radius)] font-bold text-sm hover:bg-primary-d transition-colors no-underline"
        >
          나에게 맞는 정책 찾기 →
        </Link>
      </div>

      {/* 면책 */}
      <div className="mt-4 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        본 가이드는 공식 공고를 바탕으로 작성한 참고 정보입니다. 정책의 세부 조건·금액·신청 기간은
        연도 및 지자체에 따라 달라질 수 있으므로, 최종 신청 전 반드시 공식 사이트에서 확인하세요.
        <br />
        출처:{' '}
        <a
          href="https://www.youthcenter.go.kr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary no-underline hover:underline"
        >
          한국고용정보원 온통청년
        </a>
        {' '}·{' '}
        <a
          href="https://housing.seoul.go.kr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary no-underline hover:underline"
        >
          서울주거포털
        </a>
        <br />
        최종 검토 2026년 12월 23일 · 서울주거포털·복지로·청년몽땅정보통 공고 기준
      </div>
    </>
  );
}
