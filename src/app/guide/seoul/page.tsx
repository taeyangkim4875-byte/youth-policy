import type { Metadata } from 'next';
import Card from '@/components/Card';
import { FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  alternates: { canonical: '/guide/seoul' },
  title: '서울 청년이면 연 300~400만 원대 — 겹쳐 받는 조합',
  description:
    '월세 최대 240만 원에 이사비, 교통비, 적금 기여금까지. 서울에 무주택으로 살면 겹쳐 받을 수 있는 조합과 신청 순서를 실제 수령 경험으로 풀었어요.',
  openGraph: {
    title: '서울 청년이면 연 300~400만 원대 — 겹쳐 받는 조합',
    description:
      '월세 최대 240만 원에 이사비, 교통비, 적금 기여금까지. 서울에 무주택으로 살면 겹쳐 받을 수 있는 조합과 신청 순서를 실제 수령 경험으로 풀었어요.',
    url: 'https://youth.moduncalc.com/guide/seoul',
  },
};

export default function SeoulGuidePage() {
  return (
    <>
      <FaqJsonLd
        items={[
          {
            q: '서울 청년이 동시에 받을 수 있는 정책이 있나요?',
            a: '네. 월세 지원, 이사비, 교통비, 청년미래적금 등은 중복 수혜가 가능합니다. 개인 조건에 따라 연 약 300~400만 원대 혜택을 받을 수 있습니다.',
          },
          {
            q: '서울 월세 지원 경쟁률이 높나요?',
            a: '2026년 서울시 청년월세지원은 적격자를 대상으로 지원 구간별 전산 추첨으로 15,000명을 선정했습니다. 자격 요건만 맞는다고 확정되는 것은 아니므로, 모집 기간과 추첨 구간을 확인하고 국토부 청년월세 등 다른 사업과도 비교하세요.',
          },
        ]}
      />

      <Link href="/" className="text-sm text-primary no-underline hover:underline mb-4 inline-block">
        ← 홈으로
      </Link>

      <h1 className="text-[22px] font-extrabold leading-tight mb-1">
        서울 청년이면 이것까지 받을 수 있습니다
      </h1>
      <p className="text-[13px] text-muted mb-5">
        동시에 받을 수 있는 정책 조합 · 최종 검토 2026년 12월 23일 · 2026년 공고 기준
      </p>

      {/* 총액 요약 */}
      <div className="bg-primary text-white rounded-[var(--radius)] p-4 mb-3">
        <p className="text-[12px] font-semibold opacity-80 mb-1">서울 거주 무주택 청년 기준</p>
        <p className="text-[28px] font-extrabold leading-tight">연 약 300~400만 원대</p>
        <p className="text-[12px] opacity-80 mt-1">월세 + 이사비 + 적금 기여금 + 교통비 합산 (중복 수혜 가능)</p>
        <p className="text-[10px] opacity-60 mt-2">
          * 개인 조건에 따라 다름 — 아래 시뮬레이션은 최대치 기준입니다.
        </p>
      </div>

      {/* 조합 목록 */}
      <Card>
        <h2 className="text-base font-bold mb-3">동시에 받을 수 있는 정책 조합</h2>
        <div className="space-y-3">
          {/* 정책 1 */}
          <div className="border border-line rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-primary-bg text-primary">주거</span>
              <span className="text-[12px] font-extrabold text-green">월 20만 원</span>
            </div>
            <h3 className="text-[14px] font-extrabold text-text">서울시 청년월세 특별지원</h3>
            <p className="text-[12px] text-muted mt-1">
              최대 12개월, 총 240만 원 · 무주택 · 중위소득 150% 이하
            </p>
            <div className="bg-green-bg rounded-lg p-2 mt-2 text-[11px] text-green">
              <strong>2026년 기준:</strong> 서울 거주 19~39세 무주택, 보증금 8천만 원·월세
              60만 원 이하, 가구 중위소득 48% 초과~150% 이하. 서울주거포털 온라인 신청.
            </div>
            <p className="text-[11px] text-muted mt-1.5">
              <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">서울주거포털</a>에서 모집 일정 확인
            </p>
          </div>

          {/* 정책 2 */}
          <div className="border border-line rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-primary-bg text-primary">주거</span>
              <span className="text-[12px] font-extrabold text-green">1회 20~40만 원</span>
            </div>
            <h3 className="text-[14px] font-extrabold text-text">서울시 이사비 지원</h3>
            <p className="text-[12px] text-muted mt-1">
              1회 지원 · 무주택 · 중위소득 150% 이하
            </p>
            <div className="bg-green-bg rounded-lg p-2 mt-2 text-[11px] text-green">
              <strong>2026년 기준:</strong> 2024년 1월 이후 서울로 이사한 19~39세 무주택
              청년가구, 실비 최대 40만 원. 청년몽땅정보통에서 신청.
            </div>
            <p className="text-[11px] text-muted mt-1.5">
              <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">서울주거포털</a>에서 모집 일정 확인
            </p>
          </div>

          {/* 정책 3 */}
          <div className="border border-line rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-green-bg text-green">금융</span>
              <span className="text-[12px] font-extrabold text-green">정부기여금 지급</span>
            </div>
            <h3 className="text-[14px] font-extrabold text-text">청년미래적금 (정부기여금)</h3>
            <p className="text-[12px] text-muted mt-1">
              3년 만기 · 기여금 6~12% (월 최대 3만~6만 원) · 전국
            </p>
            <div className="bg-green-bg rounded-lg p-2 mt-2 text-[11px] text-green">
              <strong>2026년 기준:</strong> 3년 만기, 기여금 6%(일반형)·12%(우대형), 월 최대 50만 원.
              도약계좌에서 갈아타면 3년이 새로 시작되니 남은 기간 기여금을 계산해 보세요.{' '}
              <Link href="/guide/finance" className="text-primary no-underline hover:underline">
                자세한 비교 →
              </Link>
            </div>
            <p className="text-[11px] text-muted mt-1.5">
              <a href="https://www.kinfa.or.kr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">서민금융진흥원</a>에서 기여금 상세 확인
            </p>
          </div>

          {/* 정책 4 */}
          <div className="border border-line rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#e0f2fe] text-[#0369a1]">교통</span>
              <span className="text-[12px] font-extrabold text-green">대중교통비 환급</span>
            </div>
            <h3 className="text-[14px] font-extrabold text-text">서울시 청년 교통비 지원 (K-패스)</h3>
            <p className="text-[12px] text-muted mt-1">
              대중교통비 환급 (이용 금액에 따라 다름)
            </p>
            <p className="text-[11px] text-muted mt-1.5">
              <a href="https://www.k-pass.kr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">K-패스 공식 사이트</a>에서 환급률 확인
            </p>
          </div>
        </div>
      </Card>

      {/* 자격 요건 표 */}
      <Card>
        <h2 className="text-base font-bold mb-3">2026년 기준 자격 요건 한눈에 보기</h2>
        <p className="text-[12px] text-muted leading-relaxed mb-3">
          아래 조건은 2026년 공고 기준의 대표적인 예시입니다. 같은 사업이라도 회차마다
          소득 기준과 모집 인원이 조정될 수 있으므로, 신청 전에 서울주거포털 공고문의
          &ldquo;신청 자격&rdquo; 항목을 다시 확인하시길 권합니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-[11.5px]">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-2 pr-2 text-muted font-bold">사업</th>
                <th className="text-left py-2 px-1.5 font-bold text-text">나이</th>
                <th className="text-left py-2 px-1.5 font-bold text-text">소득·주택</th>
                <th className="text-left py-2 pl-1.5 font-bold text-text">지원 내용</th>
              </tr>
            </thead>
            <tbody className="text-text">
              <tr className="border-b border-line2">
                <td className="py-2 pr-2">청년월세 특별지원</td>
                <td className="py-2 px-1.5">만 19~39세</td>
                <td className="py-2 px-1.5">중위 150% 이하<br />무주택</td>
                <td className="py-2 pl-1.5 font-semibold">월 20만 원<br />최대 12개월</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2">이사비 지원</td>
                <td className="py-2 px-1.5">만 19~39세</td>
                <td className="py-2 px-1.5">중위 150% 이하<br />무주택</td>
                <td className="py-2 pl-1.5 font-semibold">1회 20~40만 원</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2">청년미래적금</td>
                <td className="py-2 px-1.5">만 19~34세</td>
                <td className="py-2 px-1.5">개인소득 7,500만 원 이하<br />가구 중위 200% 이하</td>
                <td className="py-2 pl-1.5 font-semibold">기여금 6~12%<br />이자 비과세</td>
              </tr>
              <tr>
                <td className="py-2 pr-2">K-패스</td>
                <td className="py-2 px-1.5">만 19세 이상</td>
                <td className="py-2 px-1.5">월 이용 실적 기준<br />(청년 구간 별도)</td>
                <td className="py-2 pl-1.5 font-semibold">대중교통비<br />일부 환급</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[10.5px] text-muted mt-2 leading-relaxed">
          * K-패스 환급률은 이용 횟수와 연령 구간에 따라 달라집니다. 정확한 비율은
          K-패스 공식 사이트에서 확인하세요.
        </p>
      </Card>

      {/* 필요 서류 */}
      <Card>
        <h2 className="text-base font-bold mb-3">신청할 때 준비할 서류</h2>
        <p className="text-[12px] text-muted leading-relaxed mb-3">
          주거 관련 사업은 서류가 많아 보이지만, 실제로는 아래 다섯 가지로 대부분
          해결됩니다. 정부24와 서울주거포털에서 온라인으로 발급받을 수 있고,
          등본과 소득 서류는 유효기간이 있으므로 접수일 기준 30일 이내 발급본을
          준비하시는 편이 안전합니다.
        </p>
        <ul className="text-[12px] text-text leading-relaxed space-y-1.5 list-disc pl-4">
          <li>
            <strong>주민등록등본</strong> — 거주지와 세대 구성 확인(정부24 무료 발급)
          </li>
          <li>
            <strong>건강보험료 납부확인서 또는 소득금액증명</strong> — 가구 소득 확인
          </li>
          <li>
            <strong>임대차계약서 사본</strong> — 월세·이사비 지원 시 필수
          </li>
          <li>
            <strong>월세 이체 내역</strong> — 최근 3~6개월분, 실제 거주·납부 확인용
          </li>
          <li>
            <strong>본인 명의 통장 사본</strong> — 지원금 입금 계좌
          </li>
        </ul>
        <div className="mt-3 bg-amber-bg rounded-lg p-3 text-[11px] text-amber leading-relaxed">
          <strong>자주 걸리는 부분:</strong> 이사비 지원은 이사 후 전입신고가 완료된 등본을
          요구하는 경우가 많습니다. 이사한 날로부터 14일 안에 전입신고를 마치지 않으면
          신청 자체가 어려워지니, 이사 일정과 신청 기간을 함께 달력에 표시해 두세요.
        </div>
      </Card>

      {/* 신청 절차 */}
      <Card>
        <h2 className="text-base font-bold mb-3">신청 절차와 탈락했을 때 대처</h2>
        <p className="text-[12px] text-muted leading-relaxed mb-3">
          서울시 주거 사업은 대부분 서울주거포털에서 온라인으로 접수하고, 주민센터 방문도
          가능합니다. 접수 순서와 무관하게 심사하는 사업도 있지만, 이사비처럼 선착순으로
          마감되는 사업은 접수 시작 시각에 맞춰 대기하셔야 합니다.
        </p>
        <ol className="space-y-2 text-[12px] text-text leading-relaxed list-decimal pl-4 mb-3">
          <li>서울주거포털 공고문에서 모집 기간·인원·자격 요건을 확인합니다.</li>
          <li>온라인 신청서를 작성하고 준비한 서류를 첨부합니다.</li>
          <li>소득·재산·주택 소유 여부를 심사합니다(보통 2~4주).</li>
          <li>선정 결과를 문자로 안내받고, 지급 계좌를 등록합니다.</li>
          <li>월세 지원은 매월, 이사비는 일시금으로 입금됩니다.</li>
        </ol>
        <div className="space-y-2">
          <div className="bg-[#f7f8fa] rounded-lg p-3">
            <p className="text-[12px] font-bold text-text mb-1">탈락 통보를 받았다면</p>
            <p className="text-[11.5px] text-muted leading-relaxed">
              먼저 탈락 사유를 확인하세요. 소득 초과인지, 서류 미비인지, 다른 주거 지원과
              중복인지에 따라 대응이 달라집니다. 서류 미비나 단순 착오라면 공고문에 적힌
              이의신청 기간 안에 소명하면 됩니다. 소득 초과로 탈락했다면 다음 회차나
              기준이 더 넓은 다른 사업을 함께 살펴보세요.
            </p>
          </div>
          <div className="bg-amber-bg rounded-lg p-3">
            <p className="text-[12px] font-bold text-amber mb-1">중복 수혜는 공고문에서 확인</p>
            <p className="text-[11.5px] text-amber leading-relaxed">
              월세 지원과 이사비 지원처럼 사업이 다르면 함께 받을 수 있지만, 같은 사업에서
              이미 지원받은 기간은 제외되거나, 다른 주거비 지원과 중복되면 감액되는 경우가
              있습니다. 신청 전에 공고문의 &ldquo;중복 수혜 제한&rdquo; 항목을 읽어보세요.
            </p>
          </div>
        </div>
      </Card>

      {/* 합산 시뮬레이션 */}
      <Card>
        <h2 className="text-base font-bold mb-3">연간 합산 시뮬레이션</h2>
        <p className="text-[11px] text-muted mb-3 leading-relaxed">
          아래 금액은 최대치 기준이며, 실제 수령액은 개인 자격·소득에 따라 크게 다릅니다. 정확한 금액은 각 정책의 공식 사이트에서 확인하세요.
        </p>
        <div className="space-y-2 text-[13px]">
          <div className="flex justify-between items-center py-2 border-b border-line2">
            <span className="text-text">월세 지원 (12개월)</span>
            <span className="font-extrabold text-text">240만 원</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-line2">
            <span className="text-text">이사비 지원 (1회)</span>
            <span className="font-extrabold text-text">20~40만 원</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-line2">
            <span className="text-text">미래적금 기여금 (12개월)</span>
            <span className="font-extrabold text-text">최대 72만 원</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-line2">
            <span className="text-text">교통비 환급 (12개월)</span>
            <span className="font-extrabold text-text">최대 78만 원</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="font-extrabold text-primary">합계</span>
            <span className="text-[16px] font-extrabold text-primary">약 410~430만 원</span>
          </div>
        </div>
        <p className="text-[10px] text-muted mt-2">
          * 최대 금액 기준이며, 소득·자격 조건에 따라 달라집니다. 중복 수혜 가능 여부는 각 정책의 공식 안내를 확인하세요.
        </p>
      </Card>

      {/* 신청 순서 추천 */}
      <Card>
        <h2 className="text-base font-bold mb-3">추천 신청 순서</h2>
        <div className="space-y-2 text-[13px] text-text">
          <div className="flex gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0">1</span>
            <div>
              <strong>청년미래적금</strong> — 모집 기간에 은행 앱에서 가입 (3차 일정은 금융위원회 공고 확인)
            </div>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0">2</span>
            <div>
              <strong>월세 지원</strong> — 모집 기간 확인 후 주민센터 or 온라인 신청
            </div>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0">3</span>
            <div>
              <strong>이사비</strong> — 이사 후 선착순 신청 (빨리!)
            </div>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0">4</span>
            <div>
              <strong>K-패스</strong> — 카드 발급 후 자동 적용
            </div>
          </div>
        </div>
      </Card>

      {/* 흔한 실수 */}
      <Card>
        <h2 className="text-base font-bold mb-3">흔한 실수 & 놓치는 포인트</h2>
        <div className="space-y-2 text-[12px] text-text">
          <div className="bg-amber-bg rounded-lg p-2.5">
            <strong className="text-amber">&ldquo;직장인은 안 되는 줄 알았어요&rdquo;</strong>
            <p className="text-muted mt-0.5">
              월세 지원은 재직자도 소득 기준만 맞으면 돼요. 저도 직장인은 안 되는 줄 알고 놓칠 뻔했거든요.
            </p>
          </div>
          <div className="bg-amber-bg rounded-lg p-2.5">
            <strong className="text-amber">&ldquo;선착순이라 못 받을 줄 알았어요&rdquo;</strong>
            <p className="text-muted mt-0.5">
              이사비는 선착순인데, 모집 첫날 신청하면 거의 돼요. 알림 설정 해두는 게 좋아요.
            </p>
          </div>
          <div className="bg-amber-bg rounded-lg p-2.5">
            <strong className="text-amber">&ldquo;서류가 복잡할 줄 알았어요&rdquo;</strong>
            <p className="text-muted mt-0.5">
              주민등록등본, 소득증빙만 있으면 대부분 신청 가능해요.
              정부24에서 온라인 발급하면 10분이면 끝나거든요.
            </p>
          </div>
        </div>
      </Card>

      <div className="mt-3 space-y-2">
        <Link
          href="/guide/finance"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            💰 청년도약계좌 vs 청년미래적금 비교
          </span>
        </Link>
        <Link
          href="/guide/housing"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            🏠 청년 주거정책 상세 가이드
          </span>
        </Link>
        <Link
          href="/guide/terms"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            📖 중위소득? 무주택? 정책 용어 쉽게 풀기
          </span>
        </Link>
      </div>

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        본 정보는 참고용이며, 최종 자격·신청은 공식 사이트에서 확인하세요.
        <br />최종 검토 2026년 12월 23일 · 서울주거포털·청년몽땅정보통·금융위원회 공고 기준 · 김태양
      </div>

      {/* 출처 */}
      <div className="mt-3 p-3 bg-surface border border-line rounded-[var(--radius)] text-[11px] text-muted leading-relaxed">
        <p className="font-bold mb-1.5">출처 및 참고 사이트</p>
        <ul className="space-y-1 list-disc list-inside">
          <li>
            서울주거포털:{' '}
            <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://housing.seoul.go.kr</a>
          </li>
          <li>
            온통청년:{' '}
            <a href="https://www.youthcenter.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://www.youthcenter.go.kr</a>
          </li>
          <li>
            서민금융진흥원:{' '}
            <a href="https://www.kinfa.or.kr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://www.kinfa.or.kr</a>
          </li>
        </ul>
      </div>
    </>
  );
}
