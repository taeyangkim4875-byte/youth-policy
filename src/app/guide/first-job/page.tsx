import type { Metadata } from 'next';
import Card from '@/components/Card';
import { FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '첫 직장에서 바로 챙길 것 5가지 — 소득세 감면·청년미래적금·주거',
  description:
    '중소기업 취업청년 소득세 90% 감면(2026년 말까지 취업), 청년미래적금 기여금 6~12%, 청년전용 버팀목 전세대출과 월세 지원, K-패스까지. 첫 월급 전후에 확인할 제도를 2026년 기준으로 정리했습니다.',
  alternates: { canonical: '/guide/first-job' },
  openGraph: {
    title: '첫 직장에서 바로 챙길 것 5가지 | 모든 지원금',
    description:
      '중소기업 취업청년 소득세 90% 감면, 청년미래적금, 청년 주거 지원, K-패스까지 2026년 기준으로 정리했습니다.',
    url: 'https://youth.moduncalc.com/guide/first-job',
  },
};

export default function FirstJobGuidePage() {
  return (
    <>
      <FaqJsonLd
        items={[
          {
            q: '첫 취업 후 가장 먼저 신청해야 할 청년 정책은 뭔가요?',
            a: '중소기업에 취업했다면 ‘중소기업 취업자 소득세 감면’을 먼저 확인하세요. 만 15~34세(병역 최대 6년 차감)가 2026년 12월 31일까지 취업하면 5년간 소득세 90%(과세기간별 200만 원 한도)를 감면받습니다. 회사에 감면신청서를 제출해야 적용됩니다. 청년미래적금은 다음 모집 기간에 가입할 수 있고, 월세·전세대출 등 주거 지원도 함께 확인하세요.',
          },
          {
            q: '청년내일채움공제는 아직 신청할 수 있나요?',
            a: '아니요. 청년내일채움공제는 2024년부터 신규 지원이 중단됐습니다. 2023년까지 가입한 청년만 만기금을 받을 수 있습니다. 2026년에 새로 취업한 청년은 가입할 수 없으니, 대신 소득세 감면·청년미래적금·전세대출 우대 등을 확인하세요.',
          },
          {
            q: '수습 기간에도 신청할 수 있나요?',
            a: '소득세 감면은 근로계약 체결일 기준으로 판단하므로 수습 기간이 포함됩니다. 신청서는 취업일이 속하는 달의 다음 달 말일까지 제출하는 것이 원칙이지만, 기한이 지나도 감면 적용은 가능합니다(국세청 안내). 청년미래적금은 직전 연도 소득으로 심사하므로 첫 취업 첫해에는 전년도 소득이 없다면 가입이 어려울 수 있습니다.',
          },
          {
            q: '월세 세액공제는 첫해부터 받을 수 있나요?',
            a: '2026년 귀속 기준, 총급여 8,000만 원(종합소득금액 7,000만 원) 이하 무주택 세대주가 국민주택규모 또는 기준시가 4억 원 이하 주택에 살면 월세액의 15%(총급여 5,500만 원 이하 17%)를 세액공제받습니다. 연 1,000만 원 한도이고, 임대차계약서 주소와 주민등록 주소가 같아야 합니다.',
          },
        ]}
      />

      <div className="mb-4">
        <Link href="/" className="text-sm text-primary no-underline hover:underline inline-block">
          ← 홈으로
        </Link>
      </div>

      <p className="text-xs text-primary font-semibold mb-1">사회초년생 가이드</p>
      <h1 className="text-[22px] font-extrabold leading-tight mb-2">
        첫 직장에서 바로 챙길 것 5가지
      </h1>
      <p className="text-[13px] text-muted mb-5">
        최종 검토: 2026년 12월 23일 · 국세청·금융위원회·국토교통부 자료 기준 · 읽는 데 7분
      </p>

      <Card>
        <h2 className="text-[14px] font-extrabold mb-3 text-text">한눈에 보는 체크리스트</h2>
        <div className="space-y-2">
          {[
            { label: '중소기업 취업자 소득세 감면', tag: '5년간 90% · 연 200만 원 한도', color: 'text-green' },
            { label: '청년미래적금 가입', tag: '월 최대 50만 원 · 기여금 6~12%', color: 'text-primary' },
            { label: '청년전용 버팀목 전세대출·월세 지원', tag: '전세대출 2.2~3.3% · 월세 최대 20만 원', color: 'text-primary' },
            { label: 'K-패스 교통카드', tag: '청년 30% 환급 · 월 15회 이상', color: 'text-primary' },
            { label: '연말정산 공제 서류', tag: '월세 세액공제·소득세 감면', color: 'text-green' },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-2 rounded-lg bg-[#F7F8FA] px-3 py-2.5">
              <span className="text-[12.5px] font-semibold text-text">{item.label}</span>
              <span className={`shrink-0 text-[11px] font-bold ${item.color}`}>{item.tag}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 bg-amber-bg rounded-lg p-3 text-[11.5px] text-text leading-relaxed">
          <strong className="text-amber">알아두세요:</strong> 청년내일채움공제(2년 1,200만 원)는 2024년부터 신규
          가입이 중단됐습니다. 청년도약계좌도 2025년 12월에 신규 가입이 종료됐습니다. 2026년에 새로
          취업했다면 이 두 제도는 신청할 수 없습니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-[14px] font-extrabold mb-1 text-text flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold">1</span>
          중소기업 취업자 소득세 감면
        </h2>
        <p className="text-[11px] text-muted mb-3">신청 시기: 취업일이 속한 달의 다음 달 말일까지 회사에 제출 (기한 후에도 적용 가능)</p>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-primary-bg rounded-lg p-2 text-center">
            <p className="text-[10px] text-muted mb-0.5">감면율</p>
            <p className="text-[14px] font-extrabold text-primary">90%</p>
          </div>
          <div className="bg-primary-bg rounded-lg p-2 text-center">
            <p className="text-[10px] text-muted mb-0.5">기간</p>
            <p className="text-[14px] font-extrabold text-primary">5년</p>
          </div>
          <div className="bg-primary-bg rounded-lg p-2 text-center">
            <p className="text-[10px] text-muted mb-0.5">한도</p>
            <p className="text-[14px] font-extrabold text-primary">연 200만 원</p>
          </div>
        </div>
        <div className="text-[12px] text-text leading-relaxed space-y-2">
          <p>
            근로계약 체결일 현재 만 15~34세(병역을 이행한 경우 최대 6년 차감) 청년이 중소기업에
            <strong> 2026년 12월 31일까지</strong> 취업하면, 그 취업일부터 5년간 근로소득세의 90%를
            과세기간별 200만 원 한도로 감면받습니다. 제도는 일몰 대상이어서 2027년 이후 취업분은
            연장 여부를 확인해야 합니다.
          </p>
          <p>
            회사(원천징수의무자)에 ‘중소기업 취업자 소득세 감면 신청서’를 제출하면 회사가 요건을
            판단해 관할 세무서에 감면명세서를 제출합니다. 전문서비스업·보건업·금융보험업 등
            감면 제외 업종에 해당하면 적용되지 않으니 입사 전에 업종을 확인하세요.
          </p>
        </div>
        <div className="mt-3 bg-green-bg rounded-lg p-3 text-[11.5px] text-green leading-relaxed">
          <strong>팁:</strong> 신청서를 일찍 낼수록 그달 원천징수부터 감면이 반영됩니다. 연말정산 때
          한꺼번에 돌려받는 것보다 매달 현금 흐름이 나아집니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-[14px] font-extrabold mb-1 text-text flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold">2</span>
          청년미래적금
        </h2>
        <p className="text-[11px] text-muted mb-3">신청 시기: 모집 회차(2026년은 6월·10월 2차) · 2026년 2차는 10월 7~16일 신청</p>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-primary-bg rounded-lg p-2 text-center">
            <p className="text-[10px] text-muted mb-0.5">월 납입 한도</p>
            <p className="text-[14px] font-extrabold text-primary">50만 원</p>
          </div>
          <div className="bg-primary-bg rounded-lg p-2 text-center">
            <p className="text-[10px] text-muted mb-0.5">정부 기여금</p>
            <p className="text-[14px] font-extrabold text-primary">6~12%</p>
          </div>
          <div className="bg-primary-bg rounded-lg p-2 text-center">
            <p className="text-[10px] text-muted mb-0.5">3년 기여금</p>
            <p className="text-[14px] font-extrabold text-primary">108~216만</p>
          </div>
        </div>
        <div className="text-[12px] text-text leading-relaxed space-y-2">
          <p>
            만 19~34세(병역 최대 6년 차감)가 가입할 수 있고, 3년 만기·월 최대 50만 원 자유적립식입니다.
            총급여 7,500만 원(종합소득 6,300만 원) 이하이면서 가구 중위소득 200% 이하가 가입
            조건입니다. 기여금은 일반형 6%, 중소기업 재직·신규 취업자 등 우대형 12%이고 이자소득은
            비과세입니다.
          </p>
          <p>
            소득 심사는 직전 연도 확정 소득으로 하므로, 첫 취업 첫해에는 전년도 소득이 없어 가입이
            어려울 수 있습니다. 다음 해 모집 회차를 확인하세요. 취급 은행 앱에서 비대면으로
            신청합니다.
          </p>
        </div>
        <div className="mt-3 bg-green-bg rounded-lg p-3 text-[11.5px] text-green leading-relaxed">
          <strong>확인:</strong> 청년도약계좌(5년·월 70만 원)는 2025년 12월 신규 가입이 종료됐습니다.
          기존 가입자는 유지하거나 미래적금으로 갈아탈 수 있습니다(2026년 2차 모집에서 허용).
        </div>
      </Card>

      <Card>
        <h2 className="text-[14px] font-extrabold mb-1 text-text flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold">3</span>
          주거 — 전세대출과 월세 지원
        </h2>
        <div className="space-y-2 mt-2">
          <div className="bg-surface border border-line2 rounded-lg p-3">
            <p className="text-[12px] font-bold text-text mb-1">청년전용 버팀목전세자금대출</p>
            <p className="text-[12px] text-muted leading-relaxed">
              만 19~34세 무주택 세대주, 부부합산 연소득 5,000만 원 이하(신혼 7,500만 원),
              보증금 3억 원 이하·전용 85㎡ 이하 주택에 최대 1억 5,000만 원, 기본금리 연 2.2~3.3%.
              중소기업 재직자는 우대 0.3%p. 중소기업취업청년 전세대출(중기청)은 2024년 12월
              신규 접수가 종료돼 기존 차주만 유지할 수 있습니다.
            </p>
          </div>
          <div className="bg-surface border border-line2 rounded-lg p-3">
            <p className="text-[12px] font-bold text-text mb-1">청년 월세 지원</p>
            <p className="text-[12px] text-muted leading-relaxed">
              서울시 청년월세지원은 월 최대 20만 원×12개월(가구 중위 48% 초과~150% 이하),
              국토부 청년월세는 월 최대 20만 원×24개월(청년가구 60%·원가구 100% 이하)입니다.
              두 사업은 같은 기간에 함께 받을 수 없습니다.
            </p>
          </div>
        </div>
        <div className="mt-3 text-[12px] text-text leading-relaxed">
          입사 후 소득이 생기면 전세대출 자격이 넓어집니다. 계약 전에 수탁은행에서 예상 한도를 먼저
          확인하세요. 자세한 조건은{' '}
          <Link href="/guide/housing-loan" className="text-primary no-underline hover:underline">
            청년 전세대출 가이드
          </Link>
          와{' '}
          <Link href="/guide/housing-compare-2026" className="text-primary no-underline hover:underline">
            주거지원 비교표
          </Link>
          에서 정리했습니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-[14px] font-extrabold mb-1 text-text flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold">4</span>
          K-패스 교통카드
        </h2>
        <p className="text-[12px] text-text leading-relaxed mt-2 mb-2">
          만 19~34세 청년은 대중교통 이용 금액의 30%를 환급받습니다(일반 20%, 저소득 53%). 월 15회
          이상 이용해야 하고, 2026년부터는 정액제 ‘모두의 카드’(일반형·플러스형)와 정률제 중 가장
          유리한 방식이 자동 적용됩니다.
        </p>
        <div className="bg-[#F7F8FA] rounded-lg p-2.5 text-[12px] text-muted">
          <strong>신청:</strong> 제휴 카드 발급 → K-패스 앱·홈페이지 회원가입 및 카드 등록. 카드를
          재발급받으면 다시 등록해야 합니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-[14px] font-extrabold mb-3 text-text">연말정산 때 챙길 서류</h2>
        <div className="space-y-2">
          {[
            { title: '중소기업 취업자 소득세 감면 신청서', desc: '회사에 제출하면 원천징수 단계에서 감면됩니다. 취업일이 속한 달의 다음 달 말일까지.' },
            { title: '월세 세액공제 서류', desc: '주민등록등본, 임대차계약서 사본, 월세 지급 증빙(계좌이체 내역). 총급여 8,000만 원 이하 무주택 세대주, 월세액 15%(5,500만 원 이하 17%), 연 1,000만 원 한도.' },
            { title: '청년미래적금 이자소득 비과세', desc: '만기까지 받는 이자에 세금이 붙지 않습니다. 가입 상품이 비과세 요건을 충족하는지 확인하세요.' },
          ].map((item) => (
            <div key={item.title} className="rounded-lg bg-[#F7F8FA] p-3">
              <p className="text-[12px] font-bold text-text mb-0.5">{item.title}</p>
              <p className="text-[11.5px] text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-muted mt-2 leading-relaxed">
          * 2026년 세제개편안에서 2027년부터 청년 월세 세액공제율을 17%로 올리고 공제 한도를 연
          1,200만 원으로 늘리는 방안이 발표됐습니다. 실제 적용은 개정 법률을 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-[14px] font-extrabold mb-3 text-text">신청 순서 요약</h2>
        <ol className="text-[12.5px] text-text leading-relaxed space-y-2 list-decimal pl-4 mb-3">
          <li>입사 즉시: 중소기업 소득세 감면 신청서를 회사에 제출</li>
          <li>첫 월급 전후: 전입신고·확정일자 확인, 월세 지원·K-패스 카드 등록</li>
          <li>첫해 6월/12월 또는 다음 해: 청년미래적금 모집 일정 확인</li>
          <li>전세 계약 전: 청년전용 버팀목 자격·한도 확인</li>
          <li>연말정산: 월세 세액공제 서류 제출</li>
        </ol>
        <div className="text-[11px] text-muted">
          출처:{' '}
          <a href="https://www.nts.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">국세청</a>
          {' · '}
          <a href="https://www.fsc.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">금융위원회</a>
          {' · '}
          <a href="https://nhuf.molit.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">주택도시기금</a>
          {' · '}
          <a href="https://www.gov.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">정부24</a>
        </div>
      </Card>

      <div className="mt-3 space-y-2">
        <Link href="/guide/finance" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline">
          <span className="text-[13px] font-bold text-text">청년도약계좌 vs 청년미래적금, 뭐가 더 유리할까?</span>
        </Link>
        <Link href="/guide/housing" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline">
          <span className="text-[13px] font-bold text-text">서울시 청년월세지원·이사비 2026 신청 조건과 서류</span>
        </Link>
        <Link href="/" className="block w-full py-3 bg-primary text-white text-center rounded-[var(--radius)] font-bold text-sm hover:bg-primary-d transition-colors no-underline mt-4">
          나에게 맞는 정책 찾기 →
        </Link>
      </div>
    </>
  );
}
