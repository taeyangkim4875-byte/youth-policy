import type { Metadata } from 'next';
import Card from '@/components/Card';
import { ArticleJsonLd, FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '서울시 청년월세지원·이사비 2026 신청 조건과 서류',
  description:
    '2026년 서울시 청년월세지원(월 최대 20만 원×12개월)과 국토부 청년월세·서울시 이사비·중개보수 지원의 자격, 소득 기준, 신청 기간, 준비 서류를 공식 공고 기준으로 정리했습니다.',
  alternates: { canonical: '/guide/housing' },
  openGraph: {
    title: '서울시 청년월세지원·이사비 2026 신청 조건과 서류 | 모든 지원금',
    description:
      '2026년 서울시 청년월세지원(월 최대 20만 원×12개월)과 국토부 청년월세·서울시 이사비·중개보수 지원의 자격, 소득 기준, 신청 기간, 준비 서류를 공식 공고 기준으로 정리했습니다.',
    url: 'https://youth.moduncalc.com/guide/housing',
  },
};

export default function HousingGuidePage() {
  return (
    <>
      <ArticleJsonLd
        title="서울시 청년월세지원·이사비 2026 신청 조건과 서류"
        description="2026년 서울시 청년월세지원과 국토부 청년월세, 서울시 이사비·중개보수 지원의 자격과 신청 방법을 공식 공고 기준으로 정리했습니다."
        url="https://youth.moduncalc.com/guide/housing"
        datePublished="2026-08-05"
        dateModified="2026-12-23"
      />
      <FaqJsonLd
        items={[
          {
            q: '서울시 청년월세지원은 얼마를 받나요?',
            a: '월 최대 20만 원을 최대 12개월간, 총 240만 원까지 받을 수 있습니다(생애 1회). 2026년 공고 기준 대상은 서울 거주 19~39세 무주택 청년으로, 임차보증금 8천만 원 이하·월세 60만 원 이하 주택에 거주해야 합니다.',
          },
          {
            q: '서울시 청년월세지원과 국토부 청년월세를 함께 받을 수 있나요?',
            a: '아니요. 같은 기간에 중복 수혜가 제한됩니다. 국토부 청년월세는 만 19~34세가 대상이고 청년가구 중위소득 60% 이하·원가구 100% 이하를 봅니다. 두 사업의 기준을 비교해 본인에게 맞는 쪽으로 신청하세요.',
          },
          {
            q: '서울시 이사비 지원은 얼마를 받나요?',
            a: '2026년 사업명은 ‘청년 부동산 중개보수 및 이사비 지원’입니다. 실제 지출한 중개보수 또는 이사비를 합산해 최대 40만 원까지 실비로 지원하며, 생애 1회입니다. 정액 지급이 아닙니다.',
          },
          {
            q: '청년도약계좌에서 청년미래적금으로 갈아타도 되나요?',
            a: '2026년 2차 모집(10월 신청, 11월 계좌 개설)에서도 갈아타기가 허용됐습니다. 도약계좌는 2025년 12월에 신규 가입이 종료됐고, 갈아타면 미래적금 만기 3년이 새로 시작됩니다. 3차 모집 여부는 금융위원회 공고를 확인하세요.',
          },
        ]}
      />

      <div className="mb-6">
        <Link href="/" className="text-sm text-primary no-underline hover:underline mb-3 inline-block">
          ← 정책 매칭으로 돌아가기
        </Link>
        <p className="text-xs text-primary font-semibold mb-1">주거 가이드</p>
        <h1 className="text-2xl font-extrabold leading-tight mb-2">
          서울시 청년월세지원·이사비, 2026년 기준으로 정리
        </h1>
        <p className="text-xs text-muted">
          최종 검토: 2026년 12월 23일 · 공식 공고 기준 · 읽는 데 6분
        </p>
      </div>

      <Card>
        <h2 className="text-lg font-bold mb-3">한눈에 보기</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold">사업</th>
                <th className="py-2 pr-2 font-semibold">지원</th>
                <th className="py-2 font-semibold">2026년 모집</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2">
              <tr>
                <td className="py-2 pr-2 font-semibold">서울시 청년월세지원</td>
                <td className="py-2 pr-2">월 최대 20만 원 × 12개월 (240만 원)</td>
                <td className="py-2">5.6~5.19 · 서울주거포털 · 15,000명 추첨</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-semibold">국토부 청년월세 지원</td>
                <td className="py-2 pr-2">월 최대 20만 원 × 24개월 (480만 원)</td>
                <td className="py-2">3.30~5.29 · 복지로·행정복지센터 · 전국 6만 명</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-semibold">서울시 중개보수·이사비</td>
                <td className="py-2 pr-2">실비 최대 40만 원 (생애 1회)</td>
                <td className="py-2">상반기 4.1~4.14 · 하반기 8.18~8.31 · 청년몽땅정보통</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-muted mt-3 leading-relaxed">
          세 사업은 모두 시점·조건에 따라 중복 수혜가 제한될 수 있습니다. 신청 전 각 공고문의
          ‘제외 대상·중복 수혜 제한’을 확인하세요. 일정은 회차마다 달라질 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">1. 서울시 청년월세지원</h2>
        <div className="bg-primary-bg rounded-xl p-4 mb-4">
          <div className="text-xl font-extrabold text-primary-d">월 최대 20만 원 × 12개월 = 240만 원</div>
          <div className="text-xs text-muted mt-1">생애 1회 · 2026년 15,000명 · 적격자 대상 전산 추첨</div>
        </div>

        <h3 className="text-sm font-bold mb-2">신청 자격 (2026년 공고)</h3>
        <ul className="text-sm text-text leading-relaxed space-y-1.5 list-disc pl-4 mb-4">
          <li>신청일 기준 서울시에 주민등록이 되어 있고 실제 거주하는 만 19~39세(1986.1.1.~2007.12.31.) 청년. 제대군인은 복무기간에 따라 최대 만 42세까지</li>
          <li>임대차계약서상 임차건물 소재지에 전입신고한 임차인 본인. 무주택자</li>
          <li>임차보증금 8천만 원 이하, 월세 60만 원 이하 (월세가 60만 원을 넘으면 보증금 월세 환산액(4.5%)과 합산해 90만 원 이하)</li>
          <li>가구 기준 중위소득 48% 초과 ~ 150% 이하 (2026년 1인 가구 123만 834원 초과 ~ 384만 6,357원 이하)</li>
        </ul>
        <div className="bg-amber-bg rounded-lg p-3 text-[12px] text-text leading-relaxed mb-3">
          <strong>제외 대상:</strong> 국토부 청년월세 수혜 중인 사람, 서울시 청년월세 기수혜자,
          자치구 청년월세 수혜자, 서울시 청년수당 수혜자, 주택 소유자, 일반재산 1억 3천만 원 초과,
          차량 2,500만 원 이상 소유, 공공임대주택 거주자 등.
        </div>

        <h3 className="text-sm font-bold mb-2">신청 방법과 서류</h3>
        <p className="text-sm text-text leading-relaxed mb-2">
          서울주거포털 ‘청년월세지원’에서 온라인으로만 신청합니다(방문·우편 불가). 필수
          서류는 ① 확정일자가 날인된 임대차계약서 전체 사본 ② 최근 3개월 월세 이체확인증
          ③ 가족관계증명서(상세) ④ 행정정보 공동이용 사전동의서입니다. 모든 서류는 주민등록번호
          뒷자리를 가린 PDF로 제출합니다.
        </p>
        <div className="mt-2 text-[11px] text-muted">
          최신 공고:{' '}
          <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
            서울주거포털
          </a>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">2. 국토교통부 청년월세 지원</h2>
        <div className="bg-[#FFF3E0] rounded-xl p-4 mb-4">
          <div className="text-xl font-extrabold text-[#E65100]">월 최대 20만 원 × 24개월 = 480만 원</div>
          <div className="text-xs text-muted mt-1">생애 1회 · 2026년 전국 60,000명 · 계속사업 전환</div>
        </div>
        <ul className="text-sm text-text leading-relaxed space-y-1.5 list-disc pl-4 mb-3">
          <li>만 19~34세(2026년 신청 가능 출생연도 1991~2007년)로 부모와 따로 거주하는 무주택 청년</li>
          <li>청년가구 기준 중위소득 60% 이하·총재산 1억 2,200만 원 이하, 원가구 중위소득 100% 이하·총재산 4억 7,000만 원 이하</li>
          <li>실제 납부하는 월세 범위에서 최대 20만 원 지원(임차보증금·관리비 제외)</li>
        </ul>
        <p className="text-sm text-text leading-relaxed mb-2">
          복지로 온라인 또는 주소지 행정복지센터에 청년 본인이 신청합니다. 2026년 선정자는
          9월에 발표되고 5월분부터 소급 지급되며, 2028년 12월까지 최대 24회 지원합니다.
          전입신고가 필수이고 최근 3개월 월세 이체내역이 필요합니다.
        </p>
        <div className="mt-2 text-[11px] text-muted">
          공식 안내:{' '}
          <a href="https://www.bokjiro.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
            복지로
          </a>
          {' · '}
          <a href="https://www.myhome.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
            마이홈포털
          </a>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">3. 서울시 청년 부동산 중개보수·이사비 지원</h2>
        <div className="bg-[#FFF3E0] rounded-xl p-4 mb-4">
          <div className="text-xl font-extrabold text-[#E65100]">실비 최대 40만 원 (생애 1회)</div>
          <div className="text-xs text-muted mt-1">정액이 아니라 실제 지출액만큼 · 중개보수 또는 이사비 중 한 항목</div>
        </div>
        <ul className="text-sm text-text leading-relaxed space-y-1.5 list-disc pl-4 mb-3">
          <li>2024년 1월 1일 이후 서울시로 전입했거나 서울시 안에서 이사한 뒤 전입신고를 마친 만 19~39세 청년가구</li>
          <li>신청자 본인 무주택, 거래금액(보증금 + 월세 × 100) 2억 원 이하, 가구 기준 중위소득 150% 이하</li>
          <li>임대차계약서, 지출 증빙(카드영수증·현금영수증·계좌이체내역 등), 본인 명의 통장 사본 제출</li>
          <li>2026년 하반기 모집은 8월 18일~31일, 4,000명 이상을 선정하고 12월에 지급 예정이었습니다</li>
        </ul>
        <div className="bg-amber-bg rounded-lg p-3 text-[12px] text-text leading-relaxed">
          <strong>주의:</strong> 다른 기관에서 같은 항목의 지원을 받았다면 참여가 제한됩니다. 택배비·
          청소비·대중교통비는 제외되며, 이사업체 계좌이체 시 사업자등록증 등 증빙을 함께 내야 합니다.
        </div>
        <div className="mt-2 text-[11px] text-muted">
          신청:{' '}
          <a href="https://youth.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
            청년몽땅정보통
          </a>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">월세 지원과 전세임대, 어느 쪽이 맞을까요?</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full border-collapse text-[12px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold">구분</th>
                <th className="py-2 pr-2 font-semibold">월세 지원</th>
                <th className="py-2 font-semibold">전세임대·행복주택</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2">
              <tr>
                <td className="py-2 pr-2 text-muted">지원 방식</td>
                <td className="py-2 pr-2">매월 현금 지급</td>
                <td className="py-2">보증금 지원·임대료 인하</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">기간</td>
                <td className="py-2 pr-2">최대 12개월(서울시) 또는 24개월(국토부)</td>
                <td className="py-2">2년 단위 거주, 최장 수년</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">신청 시점</td>
                <td className="py-2 pr-2">이미 거주 중인 집으로 신청</td>
                <td className="py-2">입주할 집을 새로 계약</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">잘 맞는 경우</td>
                <td className="py-2 pr-2">지금 사는 집의 월세 부담을 줄이고 싶을 때</td>
                <td className="py-2">2년 이상 살 집을 새로 구할 때</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[12px] text-text leading-relaxed mb-2">
          전세임대와 행복주택은 LH 청약센터와 마이홈포털(myhome.go.kr)에서 공고를 확인하고
          신청합니다. 월세 지원과 전세임대를 같은 기간에 함께 받는 것은 대부분 제한됩니다.
        </p>
        <div className="bg-primary-bg rounded-lg p-3 text-[11.5px] text-primary-d leading-relaxed">
          <strong>참고:</strong> 전세임대는 집주인이 임대차에 동의해야 진행되므로 계약 전에
          대상 주택인지 확인해야 합니다. 전세대출 조건은{' '}
          <Link href="/guide/housing-compare-2026" className="text-primary no-underline hover:underline">
            청년 주거지원 비교 가이드
          </Link>
          에서 정리했습니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">신청 전 체크할 것 5가지</h2>
        <ol className="text-sm text-text leading-relaxed space-y-3 list-decimal pl-4">
          <li>
            <strong>전입신고를 먼저 확인하세요.</strong> 월세 지원은 임대차계약서상 주소에
            주민등록이 있어야 합니다. 이사 후 14일 이내 전입신고가 원칙입니다.
          </li>
          <li>
            <strong>소득 기준은 ‘세전’이고 가구 기준입니다.</strong> 서울시 월세는 건강보험상
            신청인이 속한 가구의 최근 소득금액증명원상 월평균 소득으로 봅니다. 피부양자라면
            부양자 소득 기준으로 확인합니다.
          </li>
          <li>
            <strong>확정일자 있는 계약서와 3개월 이체내역.</strong> 서울시 월세는 최근 3개월 월세
            이체증, 이사비는 지출 증빙이 필수입니다. 현금 납부는 ‘월차임 납부확인서’로 보완합니다.
          </li>
          <li>
            <strong>모집 기간을 넘기면 다음 해입니다.</strong> 2026년 서울시 월세는 5월 6~19일
            단일 기간이었고, 국토부 월세는 3월 30일~5월 29일이었습니다. 선착순 마감되는 사업도
            있으니 모집 시작일을 확인하세요.
          </li>
          <li>
            <strong>중복 수혜 제한을 먼저 보세요.</strong> 두 월세 사업, 청년수당, 자치구 월세
            지원은 서로 중복이 제한되는 경우가 많습니다. 신청 전에 공고문의 ‘제외 대상’을
            확인하세요.
          </li>
        </ol>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">주거 관련 계산기</h2>
        <div className="space-y-2">
          <a
            href="https://moduncalc.com/realestate/jeonse-vs-wolse"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-[#F7F8FA] rounded-xl text-sm text-primary font-medium no-underline hover:bg-primary-bg transition-colors"
          >
            🧮 전세 vs 월세 비교 계산기
          </a>
          <Link
            href="/guide/housing-compare-2026"
            className="block p-3 bg-[#F7F8FA] rounded-xl text-sm text-primary font-medium no-underline hover:bg-primary-bg transition-colors"
          >
            📋 2026~2027 청년 주거지원 비교표 보기
          </Link>
          <Link
            href="/guide/apply-experience"
            className="block p-3 bg-[#F7F8FA] rounded-xl text-sm text-primary font-medium no-underline hover:bg-primary-bg transition-colors"
          >
            📝 청년 정책 5개 신청 순서 정리
          </Link>
        </div>
      </Card>

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-xs text-muted leading-relaxed">
        이 글은 2026년 12월 23일 기준 공식 공고를 정리한 것입니다. 금액과 기준은 회차마다
        바뀔 수 있으니 신청 전에 공식 사이트에서 확인하세요.
        <div className="mt-2 space-y-0.5">
          <span className="font-semibold block">공식 출처</span>
          <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline block">서울주거포털</a>
          <a href="https://www.bokjiro.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline block">복지로 (국토부 청년월세)</a>
          <a href="https://www.myhome.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline block">마이홈포털</a>
          <a href="https://www.youthcenter.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline block">온통청년</a>
        </div>
      </div>

      <div className="mt-4">
        <Link
          href="/"
          className="block w-full py-3 bg-primary text-white text-center rounded-[var(--radius)] font-bold text-sm hover:bg-primary-d transition-colors no-underline"
        >
          나에게 맞는 정책 찾기 →
        </Link>
      </div>
    </>
  );
}
