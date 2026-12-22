import type { Metadata } from 'next';
import Card from '@/components/Card';
import { ArticleJsonLd, FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '2026~2027 청년 주거지원 비교 — 월세·전세대출·공공임대 한눈에',
  description:
    '국토부·서울시 청년월세, 서울시 중개보수·이사비, 청년전용 버팀목 전세대출, LH 청년 전세임대, 행복주택 청년을 지원 내용·소득 기준·신청 창구 기준으로 비교했습니다.',
  alternates: { canonical: '/guide/housing-compare-2026' },
  openGraph: {
    title: '2026~2027 청년 주거지원 비교표 | 모든 지원금',
    description:
      '월세·전세자금·공공임대까지 청년 주거지원 6가지를 지원 내용, 소득·자산 기준, 신청 시기·창구로 비교했습니다.',
    url: 'https://youth.moduncalc.com/guide/housing-compare-2026',
  },
};

const ROWS: [string, string, string, string][] = [
  [
    '국토부 청년월세 지원',
    '월 최대 20만 원 × 24개월 (최대 480만 원)',
    '만 19~34세, 부모와 별도 거주 무주택. 청년가구 중위 60%·원가구 100% 이하, 재산 1억 2,200만/4억 7,000만 원 이하',
    '복지로·행정복지센터. 2026년 3.30~5.29, 전국 6만 명',
  ],
  [
    '서울시 청년월세지원',
    '월 최대 20만 원 × 12개월 (최대 240만 원)',
    '서울 거주 만 19~39세 무주택. 보증금 8천만·월세 60만 원 이하, 가구 중위 48% 초과~150% 이하',
    '서울주거포털. 2026년 5.6~5.19, 15,000명 전산 추첨',
  ],
  [
    '서울시 중개보수·이사비 지원',
    '실비 최대 40만 원 (생애 1회)',
    '2024.1.1 이후 서울 전입·이사한 만 19~39세 무주택 청년가구. 가구 중위 150% 이하, 거래금액 2억 원 이하',
    '청년몽땅정보통. 2026년 상반기 4월·하반기 8월 모집',
  ],
  [
    '청년전용 버팀목 전세대출',
    '보증금의 80% 이내 최대 1억 5,000만 원, 연 2.2~3.3%',
    '만 19~34세 무주택 세대주(중소기업 재직 등 최대 39세). 부부합산 연소득 5,000만 원 이하(신혼 7,500만 원), 보증금 3억 원·85㎡ 이하',
    '주택도시기금 수탁은행. 잔금일·전입일 중 빠른 날부터 3개월 이내',
  ],
  [
    'LH 청년 전세임대',
    'LH가 집주인과 전세계약 후 재임대. 1인 수도권 지원 한도 1억 2,000만 원(2026.2 기준)',
    '만 19~39세 무주택(대학생·취업준비생 포함). 1순위 수급·차상위·한부모, 2·3순위 소득·자산 기준 충족',
    'LH청약플러스. 2026년 1순위 수시모집 2.24~12.31, 7,000호',
  ],
  [
    '행복주택 (청년)',
    '시세보다 낮은 임대료, 최장 10년(2년 단위 재계약)',
    '만 19~39세 미혼 무주택(일한 기간 5년 이내 사회초년생 포함). 도시근로자 월평균소득 100% 이하(1인 120%), 총자산 2억 5,100만 원 이하',
    'LH·SH·GH 입주자모집공고. 지자체·단지별 수시 모집',
  ],
];

export default function HousingCompare2026Page() {
  return (
    <>
      <ArticleJsonLd
        title="2026~2027 청년 주거지원 비교 — 월세·전세대출·공공임대 한눈에"
        description="국토부·서울시 청년월세, 중개보수·이사비, 청년전용 버팀목 전세대출, LH 청년 전세임대, 행복주택을 비교했습니다."
        url="https://youth.moduncalc.com/guide/housing-compare-2026"
        datePublished="2026-12-23"
        dateModified="2026-12-23"
      />
      <FaqJsonLd
        items={[
          {
            q: '월세 지원과 전세대출을 함께 받을 수 있나요?',
            a: '전세대출은 전세 계약에, 월세 지원은 월세 계약에 쓰는 제도입니다. 같은 집에서 전세대출을 받으면서 월세 지원을 받는 것은 일반적으로 어렵습니다. 월세 지원은 국토부·서울시·자치구 사업끼리 중복이 제한되는 경우가 많으니 공고문의 제외 대상을 확인하세요.',
          },
          {
            q: '소득이 중위소득 100% 정도면 어떤 주거지원을 노려볼 수 있나요?',
            a: '서울시 청년월세(가구 48% 초과~150% 이하), 서울시 중개보수·이사비(150% 이하), 청년전용 버팀목 전세대출(부부합산 연 5,000만 원 이하), 행복주택(도시근로자 월평균 100% 이하)을 확인해 볼 수 있습니다. 국토부 청년월세는 청년가구 60%·원가구 100% 이하라 기준이 더 낮습니다.',
          },
          {
            q: '2027년에는 기준이 바뀌나요?',
            a: '2026년 12월 22일 정부가 청년 버팀목 전세대출의 연령 상한을 만 39세로, 대상 주택 보증금을 4억 원으로 넓히고 청년 전세임대 지원 한도를 1,000만 원 올리는 방안을 발표했습니다. 시행 시점과 세부 조건은 후속 고시·공고를 확인해야 합니다. 기준 중위소득은 2027년 1인 가구 월 2,736,042원으로 고시됐습니다.',
          },
        ]}
      />

      <div className="mb-4">
        <Link href="/" className="text-[12px] text-primary no-underline hover:underline">
          ← 홈으로
        </Link>
      </div>

      <p className="text-[12px] text-primary font-semibold mb-1">주거 가이드</p>
      <h1 className="text-[22px] font-extrabold leading-tight mb-2">
        2026~2027 청년 주거지원, 한 표로 비교하기
      </h1>
      <p className="text-[12px] text-muted mb-4">
        최종 검토 2026년 12월 23일 · 서울주거포털·복지로·LH청약플러스·주택도시기금 기준 · 읽는 데 7분
      </p>

      <Card>
        <p className="text-[12.5px] text-text leading-relaxed mb-3">
          청년 주거지원은 &ldquo;지금 사는 집의 월세 부담을 줄이는 지원&rdquo;(월세·이사비)과
          &ldquo;새 집을 계약할 때 목돈을 빌리거나 공공임대로 들어가는 지원&rdquo;(전세대출·전세임대·행복주택)으로
          나뉩니다. 먼저 지금 거주 형태에 맞는 칸을 보고, 다음으로 소득 기준을 확인하세요.
        </p>
        <div className="bg-primary-bg rounded-lg p-3 text-[12px] text-text leading-relaxed">
          <strong className="text-primary">한 줄 정리:</strong> 월세 거주·소득 60~150% →
          국토부·서울시 청년월세 / 전세 계약 예정·소득 5,000만 원 이하 → 청년전용 버팀목 /
          전세금이 커서 대출이 어렵거나 장기 거주 → LH 청년 전세임대·행복주택
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">6가지 주거지원 비교표</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11.5px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold w-[18%]">지원</th>
                <th className="py-2 pr-2 font-semibold w-[22%]">지원 내용</th>
                <th className="py-2 pr-2 font-semibold w-[34%]">대상·소득 기준</th>
                <th className="py-2 font-semibold">신청</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2 align-top">
              {ROWS.map(([name, support, target, apply]) => (
                <tr key={name}>
                  <td className="py-2.5 pr-2 font-bold">{name}</td>
                  <td className="py-2.5 pr-2">{support}</td>
                  <td className="py-2.5 pr-2">{target}</td>
                  <td className="py-2.5">{apply}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-muted mt-2 leading-relaxed">
          * 2026년 공고 기준입니다. 사업 일정·금액·소득 기준은 회차마다 달라지므로 신청 전 각
          공고문을 확인하세요. 2026년 12월 22일 정부 발표(청년 버팀목 39세·보증금 4억 원 완화, 청년
          전세임대 한도 상향)는 시행 고시 후 반영됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">1. 월세 지원 — 국토부 vs 서울시</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full border-collapse text-[12px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold">구분</th>
                <th className="py-2 pr-2 font-semibold">국토부 청년월세</th>
                <th className="py-2 font-semibold">서울시 청년월세지원</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2 align-top">
              <tr>
                <td className="py-2 pr-2 text-muted">나이</td>
                <td className="py-2 pr-2">만 19~34세</td>
                <td className="py-2">만 19~39세(제대군인 최대 42세)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">거주</td>
                <td className="py-2 pr-2">부모와 별도 거주(전국)</td>
                <td className="py-2">서울 주민등록·실제 거주</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">소득</td>
                <td className="py-2 pr-2">청년가구 중위 60% 이하 + 원가구 100% 이하</td>
                <td className="py-2">가구 중위 48% 초과~150% 이하</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">재산</td>
                <td className="py-2 pr-2">청년가구 1억 2,200만·원가구 4억 7,000만 원 이하</td>
                <td className="py-2">일반재산 1억 3,000만 원 초과 시 제외</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">지원</td>
                <td className="py-2 pr-2">월 20만 원 × 최대 24개월(생애 1회)</td>
                <td className="py-2">월 20만 원 × 12개월(생애 1회)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">선정</td>
                <td className="py-2 pr-2">소득·재산 점수 순, 9월 일괄 발표</td>
                <td className="py-2">적격자 대상 구간별 전산 추첨</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[12px] text-text leading-relaxed mb-2">
          두 사업은 같은 기간에 함께 받을 수 없습니다. 소득이 낮은 편이라면 국토부(청년가구 60%)가,
          중위소득 60~150% 구간이면 서울시 사업이 현실적입니다. 서울시 월세는 보증금 8천만 원·월세
          60만 원 이하 주택이 대상이고, 월세가 더 높으면 보증금 환산액(4.5%)과 합산해 90만 원 이하까지
          인정됩니다.
        </p>
        <div className="bg-amber-bg rounded-lg p-3 text-[11.5px] text-text leading-relaxed">
          <strong>중요:</strong> 서울시 청년월세에 선정된 뒤 국토부 청년월세에 최종 선정되면 지급받은
          서울시 지원금이 전액 환수될 수 있습니다(2026년 서울시 공고). 하나만 신청하세요.
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">2. 전세대출 — 청년전용 버팀목</h2>
        <ul className="text-[12.5px] text-text leading-relaxed space-y-1.5 list-disc pl-4 mb-3">
          <li>만 19~34세 무주택 세대주(예정자). 중소·중견기업 재직·창업 지원 청년은 병역기간을 더해 최대 만 39세</li>
          <li>부부합산 연소득 5,000만 원 이하(신혼가구 7,500만 원), 순자산 기준 이하</li>
          <li>임차보증금 3억 원 이하·전용 85㎡ 이하(만 25세 미만 단독세대주 60㎡ 이하)</li>
          <li>보증금의 80% 이내 최대 1억 5,000만 원, 기본금리 연 2.2~3.3%(2026.10.19 고시)</li>
        </ul>
        <p className="text-[12px] text-text leading-relaxed">
          중소기업에 다닌다면 우대금리 0.3%p를 확인하세요. 중소기업취업청년 전세대출(중기청)은 2024년
          12월에 신규 접수가 종료됐습니다. 자세한 조건은{' '}
          <Link href="/guide/housing-loan" className="text-primary no-underline hover:underline">
            청년 전세대출 가이드
          </Link>
          에서 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">3. 공공임대 — LH 청년 전세임대·행복주택</h2>
        <div className="space-y-3 text-[12.5px] text-text leading-relaxed">
          <div className="rounded-lg bg-[#F7F8FA] p-3">
            <p className="font-bold mb-1">LH 청년 전세임대</p>
            <p className="text-muted">
              청년이 살 집을 직접 구하면 LH가 집주인과 전세계약을 체결하고 청년에게 다시 임대합니다.
              만 19~39세 무주택 청년(대학생·취업준비생 포함)이 대상이고, 1순위는 수급자·차상위·보호대상
              한부모가족, 2순위는 본인과 부모 소득이 도시근로자 월평균 100% 이하, 3순위는 본인 소득
              100% 이하입니다. 2026년 2월 기준 1인 지원 한도는 수도권 1억 2,000만 원, 임대보증금
              100~200만 원, 월 임대료는 지원보증금의 연 1.2~2.2% 수준입니다. 최초 2년, 재계약으로
              최장 10년 거주합니다.
            </p>
          </div>
          <div className="rounded-lg bg-[#F7F8FA] p-3">
            <p className="font-bold mb-1">행복주택 (청년 계층)</p>
            <p className="text-muted">
              만 19~39세 미혼 무주택 청년(소득 있는 업무에 종사한 기간이 5년 이내인 사회초년생 포함)이
              대상입니다. 세대 소득이 전년도 도시근로자 가구원수별 월평균소득의 100% 이하(1인 가구
              120%, 2인 110% 기준 적용 — 1인 월 457만 6,036원), 총자산 2억 5,100만 원·자동차 4,542만 원
              이하, 청약통장 가입이 필요합니다. 단지·지자체별 모집 공고가 수시로 나오므로 LH청약플러스와
              지자체 공고를 확인하세요.
            </p>
          </div>
        </div>
        <p className="text-[11px] text-muted mt-2">
          * 2026년 12월 22일 정부 발표로 청년 전세임대 지원 한도를 1,000만 원 올리는 방안이
          예고됐습니다. 실제 한도는 2027년 공고에서 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">어디서부터 준비할까 — 3단계</h2>
        <ol className="text-[12.5px] text-text leading-relaxed space-y-2 list-decimal pl-4">
          <li>
            <strong>지금 거주 중인 집</strong> — 전입신고·확정일자를 확인하고, 월세 지원 모집 기간과
            이사비 지원 자격을 봅니다. 이사한 지 얼마 안 됐다면 중개보수·이사비 지원을 먼저 확인하세요.
          </li>
          <li>
            <strong>전세 계약 예정</strong> — 계약 전에 수탁은행에서 청년전용 버팀목 예상 한도를
            조회합니다. 보증금이 3억 원을 넘거나 대출이 부족하면 LH 청년 전세임대·행복주택을 함께 봅니다.
          </li>
          <li>
            <strong>장기 거주(2년 이상)</strong> — 월세 지원은 최대 1~2년이므로, 2년 이상 살 집이라면
            전세대출·전세임대·행복주택이 유리할 수 있습니다.
          </li>
        </ol>
      </Card>

      <div className="mt-3 space-y-2">
        <Link href="/guide/housing" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">서울시 청년월세지원·이사비 2026 신청 조건과 서류</span>
        </Link>
        <Link href="/guide/housing-loan" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">2026 청년 전세대출 — 청년전용 버팀목 조건·금리·한도</span>
        </Link>
        <Link href="/guide/median-income-2026" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">2026·2027 중위소득 기준표와 소득 기준 읽는 법</span>
        </Link>
      </div>

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        이 글은 2026년 12월 23일 기준 공식 자료를 정리한 것입니다. 자격·금액·일정은 회차마다 바뀌므로
        신청 전 반드시 공고문을 확인하세요.
        <br />
        출처:{' '}
        <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">서울주거포털</a>
        {' · '}
        <a href="https://www.bokjiro.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">복지로</a>
        {' · '}
        <a href="https://www.myhome.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">마이홈포털</a>
        {' · '}
        <a href="https://apply.lh.or.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">LH청약플러스</a>
        {' · '}
        <a href="https://nhuf.molit.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">주택도시기금</a>
      </div>
    </>
  );
}
