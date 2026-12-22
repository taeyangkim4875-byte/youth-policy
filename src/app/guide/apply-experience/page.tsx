import type { Metadata } from 'next';
import Card from '@/components/Card';
import { FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '청년 정책 5개 신청 실전 정리 — 월세·이사비·적금·교통비',
  description:
    '서울시 청년월세지원, 국토부 청년월세, 이사비·중개보수, 청년도약계좌·청년미래적금, K-패스를 공식 공고 기준으로 정리했습니다. 자격·서류·신청 창구·헷갈리는 순서를 한 번에 확인하세요.',
  alternates: { canonical: '/guide/apply-experience' },
  openGraph: {
    title: '청년 정책 5개 신청 실전 정리 — 월세·이사비·적금·교통비',
    description:
      '서울시 청년월세지원, 국토부 청년월세, 이사비·중개보수, 청년도약계좌·청년미래적금, K-패스를 공식 공고 기준으로 정리했습니다.',
    url: 'https://youth.moduncalc.com/guide/apply-experience',
  },
};

const faqs = [
  {
    q: '서울시 청년월세지원과 국토부 청년월세를 둘 다 받을 수 있나요?',
    a: '아니요. 두 사업은 같은 기간에 함께 받을 수 없습니다. 서울시 청년월세지원에 선정된 뒤 국토부 청년월세에 최종 선정되면 서울시 지원금이 환수될 수 있으니, 신청 전에 내 소득·가구 조건이 어느 쪽에 맞는지 먼저 확인하세요.',
  },
  {
    q: '청년도약계좌에서 청년미래적금으로 갈아탈 수 있나요?',
    a: '2026년 2차 모집(10월 신청, 11월 계좌 개설)에서도 갈아타기가 허용됐습니다. 갈아타면 만기 3년이 새로 시작되고, 도약계좌는 2025년 12월을 끝으로 신규 가입이 종료됐습니다. 3차 모집 일정과 갈아타기 허용 여부는 금융위원회·서민금융진흥원 공고를 확인하세요.',
  },
  {
    q: 'K-패스는 어떻게 신청하나요?',
    a: 'K-패스 제휴 카드(신용·체크)를 발급받은 뒤 K-패스 앱이나 홈페이지에서 회원가입하고 카드를 등록하면 됩니다. 월 15회 이상 대중교통을 이용하면 다음 달에 환급됩니다. 만 19~34세 청년은 이용 금액의 30%가 기본 환급률입니다.',
  },
  {
    q: '신청 순서를 바꾸면 불이익이 있나요?',
    a: '정책마다 다릅니다. 다만 청년도약계좌에서 청년미래적금으로 갈아타는 경우에는 미래적금 가입·심사·계좌 개설을 먼저 마친 뒤 기존 계좌를 특별중도해지해야 합니다. 월세 지원은 이사 후 전입신고와 임대차계약 변경 신고가 기준이므로, 이사를 먼저 끝내고 신청하는 편이 안전합니다.',
  },
];

const policies = [
  {
    no: '1',
    name: '서울시 청년월세지원',
    badge: '월 최대 20만 원 × 12개월',
    rows: [
      ['대상', '신청일 기준 서울 거주 19~39세(1986~2007년생, 제대군인 최대 42세) 무주택 청년. 1인 가구·한부모·신혼부부·전세사기피해자·청년안심주택 거주자 유형'],
      ['주택', '임차보증금 8천만 원 이하, 월세 60만 원 이하 (월세가 더 높으면 보증금 월세 환산액 4.5%를 합산해 90만 원 이하)'],
      ['소득', '가구 기준 중위소득 48% 초과 ~ 150% 이하 (2026년 1인 가구 123만 834원 초과 ~ 384만 6,357원 이하)'],
      ['지원', '월 최대 20만 원, 최대 12개월(총 240만 원), 생애 1회'],
      ['신청', '서울주거포털(housing.seoul.go.kr) 온라인만 접수. 2026년은 5월 6일~19일, 15,000명 전산 추첨'],
      ['서류', '확정일자 있는 임대차계약서, 최근 3개월 월세 이체확인증, 가족관계증명서(상세), 행정정보 공동이용 동의서'],
    ],
    tip: '2026년 공고 기준입니다. 매년 4~5월에 모집하고 선착순이 아니라 적격자 대상 추첨입니다.',
  },
  {
    no: '2',
    name: '국토교통부 청년월세 지원',
    badge: '월 최대 20만 원 × 24개월',
    rows: [
      ['대상', '만 19~34세(2026년 1991~2007년생)로 부모와 따로 거주하는 무주택 청년'],
      ['소득·재산', '청년가구 중위소득 60% 이하·재산 1억 2,200만 원 이하, 원가구 중위소득 100% 이하·재산 4억 7,000만 원 이하 (만 30세 이상 등은 원가구 미적용)'],
      ['지원', '실제 납부 월세 범위에서 월 최대 20만 원, 최대 24개월(총 480만 원), 생애 1회'],
      ['신청', '복지로 온라인 또는 주소지 행정복지센터 방문. 2026년은 3월 30일~5월 29일, 전국 6만 명'],
      ['서류', '월세지원 신청서, 소득·재산 신고서, 임대차계약서, 최근 3개월 월세 이체내역, 통장 사본, 가족관계증명서, 주민등록등본'],
    ],
    tip: '2026년부터 계속사업으로 전환됐습니다. 선정자는 9월에 발표되고 5월분부터 소급 지급됩니다.',
  },
  {
    no: '3',
    name: '서울시 청년 부동산 중개보수 및 이사비 지원',
    badge: '최대 40만 원 실비',
    rows: [
      ['대상', '2024년 1월 1일 이후 서울로 전입했거나 서울 안에서 이사한 뒤 전입신고를 마친 만 19~39세 무주택 청년가구'],
      ['주택·소득', '거래금액(보증금 + 월세 × 100) 2억 원 이하, 가구 중위소득 150% 이하'],
      ['지원', '실제 지출한 중개보수 또는 이사비를 합산해 최대 40만 원, 생애 1회 (중개보수·이사비 중 한 항목만 신청)'],
      ['신청', '청년몽땅정보통(youth.seoul.go.kr) 온라인. 2026년 상반기 4월 1~14일, 하반기 8월 18~31일'],
      ['서류', '임대차계약서, 지출 증빙(카드영수증·계좌이체내역 등), 본인 명의 통장 사본'],
    ],
    tip: '정액 40만 원이 아니라 실제 지출액만큼 지원합니다. 다른 기관에서 같은 항목 지원을 받았다면 중복 신청이 제한됩니다.',
  },
  {
    no: '4',
    name: '청년도약계좌 · 청년미래적금',
    badge: '기여금 6~12% + 비과세',
    rows: [
      ['청년도약계좌', '5년 만기, 월 최대 70만 원, 소득구간별 기여금 3~6%. 2025년 12월 신규 가입 종료(기존 가입자는 유지)'],
      ['청년미래적금', '3년 만기, 월 최소 1천 원~최대 50만 원. 만 19~34세(병역 최대 6년 차감), 총급여 7,500만 원 이하 + 가구 중위소득 200% 이하'],
      ['기여금', '일반형 납입액의 6%, 우대형(중소기업 재직·신규 취업자, 연매출 1억 원 이하 소상공인 등) 12%. 총급여 6,000만 원 초과~7,500만 원은 비과세만'],
      ['신청', '취급 은행 앱 비대면. 2026년 2차 모집은 10월 7~16일 신청, 11월 16~27일 계좌 개설'],
      ['갈아타기', '도약계좌 가입자는 미래적금 가입·계좌 개설 후 도약계좌를 특별중도해지. 기존 기여금·비과세 유지, 만기 3년 새로 시작'],
    ],
    tip: '월 50만 원을 3년 넣으면 기여금은 일반형 108만 원, 우대형 216만 원입니다. 가구 중위소득은 2026년 기준 1인 200% 512만 8,476원, 150% 384만 6,357원입니다.',
  },
  {
    no: '5',
    name: 'K-패스 (모두의 카드)',
    badge: '청년 30% 환급',
    rows: [
      ['대상', '참여 지자체에 주민등록이 있는 만 19세 이상 국민. 청년은 만 19~34세'],
      ['환급률', '기본형 정률제: 일반 20%, 청년 30%, 저소득 53%. 2026년부터 정액제인 ‘모두의 카드’(일반형·플러스형) 중 가장 유리한 방식 자동 적용'],
      ['조건', '월 1일~말일 대중교통 15회 이상 이용 (1일 최대 2회, 월 최대 60회)'],
      ['신청', 'K-패스 제휴 카드 발급 → K-패스 앱·홈페이지 회원가입 및 카드 등록. 별도 승인 없이 매월 자동 환급'],
      ['참고', '시외·고속버스, KTX·SRT는 제외. 시차출퇴근 시간대 이용 시 환급률이 올라가는 한시 확대(2026년 4~12월)가 운영 중입니다.'],
    ],
    tip: '카드를 재발급받으면 앱에 다시 등록해야 환급이 끊기지 않습니다.',
  },
];

export default function ApplyExperiencePage() {
  return (
    <>
      <FaqJsonLd items={faqs} />

      <div className="mb-4">
        <Link href="/" className="text-[12px] text-primary no-underline hover:underline">
          ← 홈으로
        </Link>
      </div>

      <section className="mb-5">
        <p className="text-[12px] text-primary font-semibold mb-1">신청 실전 가이드</p>
        <h1 className="text-[22px] font-extrabold text-text leading-tight mb-2">
          청년 정책 5개, 공식 공고 기준으로 신청 순서 정리
        </h1>
        <p className="text-[12.5px] text-muted leading-relaxed">
          2026년 공고를 기준으로 자주 신청하는 청년 정책 5개의 자격·지원 금액·신청 창구·서류를
          한곳에 모았습니다. 개인의 신청 후기가 아니라 각 기관이 공개한 공고 내용을 정리한
          것이므로, 최종 조건은 반드시 공식 공고문을 확인하세요.
        </p>
        <p className="text-[11.5px] text-muted mt-2">최종 검토 2026년 12월 23일 · 작성 모든 지원금 편집팀</p>
      </section>

      <section className="mb-6">
        <div className="bg-primary-bg border border-line rounded-[var(--radius)] p-4 grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-[11px] text-muted mb-1">정리한 정책</p>
            <p className="text-[18px] font-extrabold text-primary">5개</p>
          </div>
          <div>
            <p className="text-[11px] text-muted mb-1">주거 현금 지원 최대</p>
            <p className="text-[18px] font-extrabold text-primary">480만 원</p>
          </div>
          <div>
            <p className="text-[11px] text-muted mb-1">적금 기여금 최대</p>
            <p className="text-[18px] font-extrabold text-primary">216만 원</p>
          </div>
        </div>
        <p className="text-[11px] text-muted mt-2 leading-relaxed">
          * 주거 지원은 국토부 청년월세 24개월(월 20만 원) 기준 최대치이며, 서울시 월세·이사비 등과
          중복 가능 여부는 각 공고의 중복 수혜 제한을 확인해야 합니다. 적금 기여금은 청년미래적금
          우대형(12%)으로 월 50만 원을 36개월 납입한 경우입니다.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[15px] font-bold text-text mb-3">2026년 신청 일정 한눈에 보기</h2>
        <div className="overflow-x-auto bg-surface border border-line rounded-[var(--radius)] p-3">
          <table className="w-full border-collapse text-[12px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-3 font-semibold">정책</th>
                <th className="py-2 pr-3 font-semibold">2026년 모집</th>
                <th className="py-2 font-semibold">결과·지급</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2">
              <tr>
                <td className="py-2 pr-3 font-semibold">국토부 청년월세</td>
                <td className="py-2 pr-3">3.30~5.29</td>
                <td className="py-2">9월 선정, 5월분부터 소급 지급</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">서울시 청년월세</td>
                <td className="py-2 pr-3">5.6~5.19</td>
                <td className="py-2">적격자 추첨, 8월부터 격월 지급</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">서울시 이사비·중개보수</td>
                <td className="py-2 pr-3">상반기 4.1~4.14 · 하반기 8.18~8.31</td>
                <td className="py-2">심사 후 12월 지급</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">청년미래적금</td>
                <td className="py-2 pr-3">1차 6월 · 2차 10.7~10.16</td>
                <td className="py-2">2차는 11.16~11.27 계좌 개설</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">K-패스</td>
                <td className="py-2 pr-3">상시(카드 발급 후 등록)</td>
                <td className="py-2">이용 다음 달 환급</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-muted mt-2">
          모집 일정은 매년·회차마다 달라집니다. 2027년 일정은 각 기관 공고가 나오면 이 글도 갱신합니다.
        </p>
      </section>

      <section className="mb-6 space-y-4">
        <h2 className="text-[15px] font-bold text-text">정책별 자격·신청 방법</h2>
        {policies.map((item) => (
          <Card key={item.no}>
            <div className="flex items-start justify-between gap-2 mb-3">
              <h3 className="text-[14px] font-extrabold text-text">
                {item.no}. {item.name}
              </h3>
              <span className="shrink-0 text-[10.5px] bg-green-bg text-green px-2 py-0.5 rounded-full font-semibold">
                {item.badge}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[12px] text-text">
                <tbody className="divide-y divide-line2">
                  {item.rows.map(([k, v]) => (
                    <tr key={k}>
                      <td className="w-20 py-2 pr-2 align-top font-semibold text-muted">{k}</td>
                      <td className="py-2 leading-relaxed">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 bg-amber-bg rounded-lg p-3 text-[11.5px] text-text leading-relaxed">
              <span className="font-bold text-amber">확인하세요:</span> {item.tip}
            </div>
          </Card>
        ))}
      </section>

      <section className="mb-6">
        <Card>
          <h2 className="text-[15px] font-bold text-text mb-3">신청 전에 헷갈리는 4가지</h2>
          <ol className="text-[12.5px] text-text leading-relaxed space-y-3 list-decimal pl-4">
            <li>
              <strong>월세 지원은 두 곳에 동시에 신청할 수 없습니다.</strong> 국토부 청년월세와
              서울시 청년월세는 서로 중복 수혜가 제한됩니다. 소득 기준도 국토부는 청년가구 60%·
              원가구 100%, 서울시는 가구 48% 초과~150%로 다릅니다.
            </li>
            <li>
              <strong>이사비는 ‘이사 후’에 신청합니다.</strong> 2024년 1월 1일 이후 서울로 전입한
              사람이 대상이고, 전입신고와 지출 증빙이 필요합니다. 공고에 적힌 신청 기간을 넘기면
              다음 회차를 기다려야 합니다.
            </li>
            <li>
              <strong>도약계좌는 신규 가입이 끝났습니다.</strong> 2026년에 새로 시작한다면 청년미래적금
              모집 공고를 확인하세요. 기존 도약계좌 가입자는 갈아타기 전에 남은 기간 기여금과
              새로 시작되는 3년을 함께 계산해야 합니다.
            </li>
            <li>
              <strong>K-패스는 카드 등록이 신청입니다.</strong> 카드만 만들고 앱에 등록하지 않으면
              환급되지 않습니다. 월 15회 미만이면 그 달은 환급 대상이 아닙니다.
            </li>
          </ol>
        </Card>
      </section>

      <section className="mb-6">
        <h2 className="text-[15px] font-bold text-text mb-3">자주 묻는 질문</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <Card key={f.q}>
              <p className="text-[12.5px] font-bold text-text mb-1.5">Q. {f.q}</p>
              <p className="text-[12px] text-muted leading-relaxed">A. {f.a}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-[15px] font-bold text-text mb-3">관련 글</h2>
        <div className="space-y-2">
          <Link href="/guide/housing" className="block text-[12.5px] text-primary hover:underline">
            → 서울시 청년월세지원·이사비 신청 조건 정리
          </Link>
          <Link href="/guide/housing-compare-2026" className="block text-[12.5px] text-primary hover:underline">
            → 2026~2027 청년 주거지원 비교표 (월세·전세대출·공공임대)
          </Link>
          <Link href="/guide/finance" className="block text-[12.5px] text-primary hover:underline">
            → 청년도약계좌 vs 청년미래적금 비교
          </Link>
          <Link href="/guide/checklist" className="block text-[12.5px] text-primary hover:underline">
            → 신청 서류 준비 체크리스트
          </Link>
          <Link href="/" className="block text-[12.5px] text-primary hover:underline">
            → 내 조건에 맞는 정책 찾아보기
          </Link>
        </div>
      </section>

      <footer className="border-t border-line2 pt-4">
        <p className="text-[11px] text-muted leading-relaxed">
          이 글은 2026년 12월 23일 기준으로 공개된 공식 공고(서울주거포털, 복지로·국토교통부,
          청년몽땅정보통, 금융위원회·서민금융진흥원, 한국교통안전공단)를 정리한 것입니다. 정책
          내용과 일정은 변경될 수 있으므로 신청 전 반드시 공식 사이트에서 최신 공고를 확인하세요.
          이 글은 법적·재정적 조언이 아니며, 개인 상황에 따라 결과가 다를 수 있습니다.
        </p>
      </footer>
    </>
  );
}
