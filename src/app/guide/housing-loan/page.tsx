import type { Metadata } from 'next';
import Card from '@/components/Card';
import { FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '2026 청년 전세대출 — 청년전용 버팀목 조건·금리·한도',
  description:
    '2026년 10월 고시 기준 청년전용 버팀목전세자금대출은 연 2.2~3.3%, 최대 1억 5,000만 원입니다. 중소기업취업청년 전세대출 신규 접수 종료와 중소기업 재직 우대금리까지 정리했습니다.',
  alternates: { canonical: '/guide/housing-loan' },
  openGraph: {
    title: '2026 청년 전세대출 — 청년전용 버팀목 조건·금리·한도 | 모든 지원금',
    description:
      '2026년 10월 고시 기준 청년전용 버팀목전세자금대출 조건과 금리, 중소기업 취업청년 대출의 현재 상태, 시중은행 전세대출과의 차이를 비교했습니다.',
    url: 'https://youth.moduncalc.com/guide/housing-loan',
  },
};

export default function HousingLoanGuidePage() {
  return (
    <>
      <FaqJsonLd
        items={[
          {
            q: '2026년에 청년이 받을 수 있는 전세대출 중 가장 금리가 낮은 건?',
            a: '신규 신청 기준으로는 주택도시기금의 청년전용 버팀목전세자금대출이 기본금리 연 2.2~3.3%로 가장 낮은 축입니다. 중소·중견기업에 재직하거나 창업 지원을 받는 청년은 우대금리 연 0.3%p를 받을 수 있습니다.',
          },
          {
            q: '중소기업취업청년 전세대출(중기청)은 아직 신청할 수 있나요?',
            a: '아니요. 중소기업취업청년 전월세보증금대출의 신규 접수는 2024년 12월 31일자로 종료됐습니다. 이미 이용 중인 차주는 기존 상품으로 기한 연장이 가능하며, 1회 연장까지 연 1.5%를 유지할 수 있습니다. 2026년 신규 신청자는 청년전용 버팀목을 이용하고 중소기업 재직 우대를 챙기는 구조입니다.',
          },
          {
            q: '청년전용 버팀목 전세대출의 한도와 자격은?',
            a: '만 19~34세 무주택 세대주(세대주 예정자 포함)로, 세대원 전원 무주택이어야 합니다. 부부합산 연소득 5,000만 원 이하(신혼가구 7,500만 원), 순자산 기준 이하, 임차보증금 3억 원 이하·전용면적 85㎡ 이하 주택이 대상입니다. 한도는 보증금의 80% 이내에서 최대 1억 5,000만 원(만 25세 미만 단독세대주 1억 2,000만 원)입니다.',
          },
          {
            q: '전세 계약을 먼저 하고 대출을 알아봐도 되나요?',
            a: '계약 전에 대출 가능 여부를 먼저 확인하세요. 신규 계약은 잔금지급일과 전입일 중 빠른 날부터 3개월 이내에 신청해야 하고, 보증 심사에 2~3주가 걸릴 수 있습니다. 입사 1년 미만이면 한도가 2,000만 원 이하로 제한될 수 있어 계약 전에 수탁은행에서 예상 한도를 확인하는 것이 안전합니다.',
          },
        ]}
      />

      <div className="mb-4">
        <Link href="/" className="text-sm text-primary no-underline hover:underline inline-block">
          ← 홈으로
        </Link>
      </div>

      <p className="text-xs text-primary font-semibold mb-1">주거 가이드</p>
      <h1 className="text-[22px] font-extrabold leading-tight mb-2">
        청년 전세대출, 2026년에는 무엇을 봐야 할까
      </h1>
      <p className="text-[13px] text-muted mb-5">
        최종 검토: 2026년 12월 23일 · 주택도시기금 고시(2026.10.19 기준) · 읽는 데 6분
      </p>

      <Card>
        <p className="text-[12.5px] text-text leading-relaxed mb-3">
          전세대출은 취업 상태와 소득, 보증금에 따라 유리한 상품이 달라집니다. 가장 먼저
          확인할 것은 <strong>2024년 12월 31일을 끝으로 중소기업취업청년 전월세보증금대출
          (이른바 ‘중기청 전세대출’)의 신규 접수가 종료됐다</strong>는 점입니다. 지금 새로
          계약한다면 주택도시기금의 <strong>청년전용 버팀목전세자금대출</strong>을 기준으로
          보고, 중소기업에 다닌다면 우대금리를 챙기는 순서가 됩니다.
        </p>
        <p className="text-[12.5px] text-text leading-relaxed">
          금리와 한도는 국토교통부 고시와 수탁은행 심사에 따라 달라집니다. 신청 전에 기금e든든과
          수탁은행에서 본인 조건의 예상 한도·금리를 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">청년 전세대출 비교 (2026년)</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold">구분</th>
                <th className="py-2 pr-2 font-semibold">청년전용 버팀목</th>
                <th className="py-2 pr-2 font-semibold">중소기업취업청년 (중기청)</th>
                <th className="py-2 font-semibold">시중은행 전세대출</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2 align-top">
              <tr>
                <td className="py-2 pr-2 text-muted">신규 신청</td>
                <td className="py-2 pr-2 font-semibold">가능</td>
                <td className="py-2 pr-2">불가 (2024.12.31 신규 종료)</td>
                <td className="py-2">가능</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">금리</td>
                <td className="py-2 pr-2 font-semibold">연 2.2~3.3%</td>
                <td className="py-2 pr-2">연 1.5% 고정 (기존 차주·1회 연장까지)</td>
                <td className="py-2">시중 금리 (은행·신용별 상이)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">나이</td>
                <td className="py-2 pr-2">만 19~34세 세대주(예정자)</td>
                <td className="py-2 pr-2">만 19~34세, 중소·중견기업 재직</td>
                <td className="py-2">제한 적음</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">소득</td>
                <td className="py-2 pr-2">부부합산 5,000만 원 이하 (신혼 7,500만 원)</td>
                <td className="py-2 pr-2">단독 3,500만 원·부부합산 5,000만 원 이하</td>
                <td className="py-2">은행 심사</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">보증금</td>
                <td className="py-2 pr-2">3억 원 이하 (지역 구분 없음)</td>
                <td className="py-2 pr-2">2억 원 이하</td>
                <td className="py-2">은행·보증기관 기준</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">한도</td>
                <td className="py-2 pr-2">보증금의 80% 이내, 최대 1억 5,000만 원</td>
                <td className="py-2 pr-2">최대 1억 원</td>
                <td className="py-2">은행·보증기관 기준</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">기간</td>
                <td className="py-2 pr-2">2년, 4회 연장 최장 10년</td>
                <td className="py-2 pr-2">2년, 4회 연장 최장 10년</td>
                <td className="py-2">은행 기준</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-muted mt-2 leading-relaxed">
          * 청년전용 버팀목 기본금리는 2026.10.19 기준 국토교통부 고시 변동금리입니다. 지방 소재
          주택은 0.2%p 인하됩니다. 시중은행 금리는 심사 시점마다 달라지므로 별도 확인이 필요합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">1. 청년전용 버팀목전세자금대출</h2>
        <div className="bg-primary-bg rounded-xl p-4 mb-3">
          <div className="text-[20px] font-extrabold text-primary-d">연 2.2% ~ 3.3% · 최대 1억 5,000만 원</div>
          <div className="text-[11px] text-muted mt-1">보증금의 80% 이내 · 2년 단위, 최장 10년 · 2026.10.19 고시 기준</div>
        </div>
        <div className="overflow-x-auto mb-3">
          <table className="w-full border-collapse text-[12px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold">부부합산 연소득</th>
                <th className="py-2 font-semibold">기본금리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2">
              <tr><td className="py-2 pr-2">2,000만 원 이하</td><td className="py-2 font-semibold">연 2.2%</td></tr>
              <tr><td className="py-2 pr-2">2,000만 원 초과 ~ 4,000만 원 이하</td><td className="py-2 font-semibold">연 2.5%</td></tr>
              <tr><td className="py-2 pr-2">4,000만 원 초과 ~ 6,000만 원 이하</td><td className="py-2 font-semibold">연 2.9%</td></tr>
              <tr><td className="py-2 pr-2">6,000만 원 초과 ~ 7,500만 원 이하 (신혼가구)</td><td className="py-2 font-semibold">연 3.3%</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="text-sm font-bold mb-2">신청 자격</h3>
        <ul className="text-[12.5px] text-text leading-relaxed space-y-1.5 list-disc pl-4 mb-3">
          <li>만 19~34세 무주택 세대주(세대주 예정자 포함). 중소·중견기업 재직·창업 지원 청년은 병역기간을 더해 최대 만 39세까지</li>
          <li>세대원 전원 무주택, 부부합산 연소득 5,000만 원 이하(신혼가구 7,500만 원, 2자녀 이상 6,000만 원)</li>
          <li>순자산가액이 매년 국토교통부가 고시하는 기준 이하 (2026년 3억 4,500만 원 수준 — 신청 시점 확인)</li>
          <li>임차보증금 3억 원 이하, 전용면적 85㎡ 이하 주택(만 25세 미만 단독세대주는 60㎡ 이하)</li>
          <li>임대차계약을 체결하고 보증금의 5% 이상을 지급한 상태</li>
        </ul>
        <h3 className="text-sm font-bold mb-2">받을 수 있는 우대금리</h3>
        <ul className="text-[12.5px] text-text leading-relaxed space-y-1.5 list-disc pl-4 mb-3">
          <li>중소·중견기업 재직 또는 창업 지원 청년: 연 0.3%p</li>
          <li>만 25세 미만 단독세대주(전용 60㎡ 이하·보증금 3억 원 이하): 연 0.3%p</li>
          <li>부동산 전자계약: 연 0.1%p · 대출한도 30% 이하 신청: 연 0.2%p 등</li>
        </ul>
        <div className="bg-amber-bg rounded-lg p-3 text-[12px] text-text leading-relaxed">
          <strong>놓치기 쉬운 조건:</strong> 신규 계약은 잔금지급일과 전입일 중 빠른 날부터 3개월
          이내에 신청해야 합니다. 재직 1년 미만이면 한도가 2,000만 원 이하로 제한될 수 있습니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">2. 중소기업취업청년 전월세보증금대출 — 기존 차주만</h2>
        <div className="bg-[#f3f5f9] rounded-xl p-4 mb-3">
          <div className="text-[20px] font-extrabold text-text">연 1.5% 고정 (기존 차주)</div>
          <div className="text-[11px] text-muted mt-1">2024년 12월 31일 신규 접수 종료 · 기한 연장은 계속 가능</div>
        </div>
        <p className="text-[12.5px] text-text leading-relaxed mb-3">
          이미 이 상품을 이용 중이라면 즉시 상환할 필요는 없습니다. 최초 2년과 1회 연장까지
          요건을 충족하면 연 1.5%가 유지되고, 2회 연장부터는 일반 버팀목 변동금리가 적용됩니다.
          최장 10년까지 이용할 수 있습니다.
        </p>
        <p className="text-[12.5px] text-text leading-relaxed">
          2026년에 새로 전세대출을 받는다면 이 상품은 신청할 수 없습니다. 청년전용 버팀목에
          중소기업 재직 우대(0.3%p)를 적용받는 쪽이 현실적인 대안입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">3. 시중은행 전세대출은 언제 볼까</h2>
        <ul className="text-[12.5px] text-text leading-relaxed space-y-2 list-disc pl-4 mb-3">
          <li>보증금이 3억 원을 넘거나 소득이 기준을 넘어 정책대출 자격이 안 될 때</li>
          <li>정책대출 한도(1억 5,000만 원)보다 더 많은 금액이 필요할 때</li>
          <li>심사 속도가 급할 때 (단, 금리는 정책대출보다 높음)</li>
        </ul>
        <p className="text-[12.5px] text-text leading-relaxed">
          시중은행 상품은 은행·신용도·보증기관(HUG·HF)에 따라 금리와 한도가 크게 달라집니다.
          여러 은행의 금리를 비교하고, 보증료까지 합친 총비용으로 판단하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">신청 절차와 전세사기 예방 체크</h2>
        <ol className="text-[12.5px] text-text leading-relaxed space-y-2 list-decimal pl-4 mb-4">
          <li>계약 전 수탁은행·기금e든든에서 예상 한도와 자격 확인</li>
          <li>전세 계약서 작성 및 보증금의 5% 이상 지급, 확정일자 확보</li>
          <li>잔금일·전입일 중 빠른 날부터 3개월 이내 대출 신청</li>
          <li>보증 심사 후 대출 실행, 잔금일 당일 전입신고와 확정일자 재확인</li>
        </ol>
        <div className="space-y-2">
          {[
            ['등기부등본 확인', '계약 전과 잔금 당일에 두 번 확인합니다. 근저당·가압류·전세권 설정 여부를 봅니다. 대법원 인터넷등기소에서 발급받을 수 있습니다.'],
            ['전입신고 + 확정일자', '잔금일 당일 처리하는 것이 원칙입니다. 늦어질수록 대항력·우선변제권 확보가 불리해집니다.'],
            ['보증보험 가입 검토', 'HUG·SGI 전세보증금 반환보증은 임대인이 보증금을 돌려주지 않을 때 보증기관이 대신 지급하는 상품입니다. 가입 조건(보증금·주택가격 기준)을 확인하세요.'],
            ['권리관계·시세 확인', '전세가가 주택 시세에 비해 지나치게 높으면 위험합니다. 보증기관의 전세가율 기준을 확인하세요.'],
          ].map(([label, desc]) => (
            <div key={label} className="rounded-lg p-3 bg-[#f3f5f9]">
              <p className="text-[12px] font-bold mb-1 text-text">{label}</p>
              <p className="text-[11px] text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">전세 vs 월세, 계산해 보기</h2>
        <p className="text-[12.5px] text-text leading-relaxed mb-3">
          예를 들어 전세 1억 원을 연 4% 시중은행 대출로 전액 빌리면 연 이자는 400만 원, 월 약
          33만 원입니다. 같은 집의 월세가 50만 원이라면 전세가 나을 수 있지만, 보증보험료·이사비·
          기회비용을 더하면 차이가 줄어듭니다. 전세대출이자와 월세 지원 가능성까지 함께 넣어
          계산해 보세요.
        </p>
        <a
          href="https://moduncalc.com/realestate/jeonse-vs-wolse"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3 text-[12px] text-primary font-semibold no-underline hover:bg-primary-bg transition-colors"
        >
          전세 vs 월세 비교 계산기로 직접 계산하기 →
        </a>
      </Card>

      <div className="mt-3 space-y-2">
        <Link
          href="/guide/housing-compare-2026"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">2026~2027 청년 주거지원 비교표 — 월세·전세대출·공공임대</span>
        </Link>
        <Link
          href="/guide/housing"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">서울시 청년월세지원·이사비 2026 신청 조건과 서류</span>
        </Link>
        <a
          href="https://nhuf.molit.go.kr"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">주택도시기금 공식 홈페이지 — 최신 금리·자격 확인</span>
        </a>
      </div>

      <div className="mt-4 p-3 bg-green-bg rounded-[var(--radius)] text-[11px] text-muted leading-relaxed">
        이 글은 공개된 주택도시기금·수탁은행 상품 안내(2026년 10월 19일 고시 기준)를 비교 정리한
        것입니다. 특정 상품의 가입이나 대출을 권유하지 않으며, 실제 조건·금리·한도는 신청 시점의
        고시와 은행 심사로 정해집니다. 신청 전 주택도시기금(기금e든든)과 수탁은행에서 최신 조건을
        확인하세요.
        <br />
        출처:{' '}
        <a href="https://nhuf.molit.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
          주택도시기금
        </a>
        {' · '}
        <a href="https://obank.kbstar.com/quics?page=C109362" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
          KB국민은행 버팀목전세자금대출 상품안내
        </a>
      </div>

      <div className="mt-4">
        <Link
          href="/"
          className="block w-full py-3 bg-primary text-white text-center rounded-[var(--radius)] font-bold text-[13px] hover:opacity-90 transition-opacity no-underline"
        >
          나에게 맞는 청년 정책 찾기 →
        </Link>
      </div>
    </>
  );
}
