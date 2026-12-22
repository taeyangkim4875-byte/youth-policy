import type { Metadata } from 'next';
import Card from '@/components/Card';
import { FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '2026 청년 적금 — 어떤 순서로 들어야 손해 안 볼까',
  description:
    '청년미래적금은 모집 기간이 있어서 순서를 놓치면 1년을 기다려야 해요. 월 50만 원을 미래적금·도약계좌·주택드림 청약통장에 어떻게 나눌지 소득별로 계산해봤어요.',
  alternates: { canonical: '/guide/savings-compare' },
  openGraph: {
    title: '2026 청년 적금 — 어떤 순서로 들어야 손해 안 볼까',
    description:
      '청년미래적금은 모집 기간이 있어서 순서를 놓치면 1년을 기다려야 해요. 월 50만 원을 미래적금·도약계좌·주택드림 청약통장에 어떻게 나눌지 소득별로 계산해봤어요.',
    url: 'https://youth.moduncalc.com/guide/savings-compare',
  },
};

const faqItems = [
  {
    q: '청년 적금 중에 제일 먼저 가입해야 하는 게 뭔가요?',
    a: '2026년에 새로 시작한다면 청년미래적금이 가장 유리합니다. 만기 3년에 정부기여금이 납입액의 6%(일반형) 또는 12%(우대형)로, 월 50만 원을 채우면 월 3만~6만 원이 쌓입니다. 다만 2026년 12월 4일 기준 가입신청 기간이 아니고, 3차 모집 일정은 아직 공고되지 않아 있습니다. 그 전까지는 청년 주택드림 청약통장처럼 지금 가입할 수 있는 상품부터 챙기세요.',
  },
  {
    q: '청년미래적금과 청년도약계좌를 동시에 가입할 수 있나요?',
    a: '할 수 없습니다. 두 상품은 중복 가입이 안 되고, 청년도약계좌를 만기까지 유지한 뒤에도 청년미래적금에 가입할 수 없습니다. 청년도약계좌는 2025년 12월 31일로 신규 가입이 끝났으므로, 지금 도약계좌를 갖고 있다면 갈아탈지 유지할지만 고를 수 있습니다. 청약통장은 별도 상품이라 어느 쪽과도 함께 유지할 수 있습니다.',
  },
  {
    q: '월 소득이 200만 원이면 적금을 얼마씩 넣는 게 좋을까요?',
    a: '청년미래적금에 월 40만 원, 청년 주택드림 청약통장에 월 10만 원을 넣는 걸 추천합니다. 생활비와 비상금을 확보한 후 남는 돈은 CMA나 파킹통장에 두세요.',
  },
];

export default function SavingsComparePage() {
  return (
    <>
      <FaqJsonLd items={faqItems} />

      <nav aria-label="위치" className="mb-3 text-[11.5px] text-muted">
        <Link href="/" className="text-muted no-underline hover:text-primary">
          홈
        </Link>
        <span className="mx-1">/</span>
        <Link href="/guide" className="text-muted no-underline hover:text-primary">
          가이드
        </Link>
        <span className="mx-1">/</span>
        <span className="text-text">청년 적금 총정리</span>
      </nav>

      <h1 className="text-[22px] font-extrabold leading-tight mb-1">
        2026 청년 적금 총정리
      </h1>
      <p className="text-[13px] text-muted mb-5">
        어떤 순서로 가입해야 할까 · 최종 검토 2026년 12월 23일 · 김태양
      </p>

      {/* 핵심 한 줄 요약 */}
      <div className="bg-primary text-white rounded-[var(--radius)] p-4 mb-3">
        <p className="text-[13px] font-bold mb-1">적금 뭐부터 들어야 해? 순서가 중요합니다</p>
        <p className="text-[15px] font-extrabold leading-snug">
          청년미래적금(모집 기간) → 청약통장 → 특판 적금
        </p>
        <p className="text-[12px] opacity-80 mt-1">
          기여금 + 금리 + 만기를 함께 따져야 손해 없이 굴릴 수 있어요.
        </p>
      </div>

      {/* 상품 총정리 */}
      <Card>
        <h2 className="text-[13px] font-extrabold mb-1 text-text">
          2026년 청년 적금 상품 한눈에 보기
        </h2>
        <p className="text-[11px] text-muted mb-3">금융위원회 2026년 보도자료 기준</p>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-2 pr-2 text-muted font-bold">상품명</th>
                <th className="text-left py-2 px-2 font-bold text-text">금리</th>
                <th className="text-left py-2 px-2 font-bold text-text">기여금</th>
                <th className="text-left py-2 pl-2 font-bold text-text">만기</th>
              </tr>
            </thead>
            <tbody className="text-text">
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 font-semibold text-primary">청년미래적금</td>
                <td className="py-2.5 px-2 font-semibold text-primary">
                  3년 고정
                  <br />
                  <span className="text-[11px] font-normal text-muted">기본 5% + 우대 2~3%</span>
                </td>
                <td className="py-2.5 px-2 font-semibold text-primary">
                  납입액의 6%·12%
                  <br />
                  <span className="text-[11px] font-normal text-muted">월 최대 3만·6만 원</span>
                </td>
                <td className="py-2.5 pl-2 font-semibold">3년</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">청년도약계좌 *</td>
                <td className="py-2.5 px-2">
                  3년 고정 후 2년 변동
                  <br />
                  <span className="text-[11px] text-muted">기본 4.5% + 우대</span>
                </td>
                <td className="py-2.5 px-2">
                  소득구간별 3~6%
                  <br />
                  <span className="text-[11px] text-muted">월 최대 3.3만 원</span>
                </td>
                <td className="py-2.5 pl-2">5년</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2">청년 주택드림 청약통장</td>
                <td className="py-2.5 px-2">2.8~4.5%</td>
                <td className="py-2.5 px-2">기여금 없음</td>
                <td className="py-2.5 pl-2">무기한</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 text-muted">시중은행 특판 적금</td>
                <td className="py-2.5 px-2 text-muted">3~4%</td>
                <td className="py-2.5 px-2 text-muted">없음</td>
                <td className="py-2.5 pl-2 text-muted">1~3년</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-muted mt-2 leading-relaxed">
          * 청년도약계좌는 2025년 12월 31일로 신규 가입이 끝났습니다. 기존 가입자만 만기(5년)까지
          기존 조건으로 유지할 수 있습니다. 청년미래적금도 상시 가입이 아니라 모집 기간에만
          신청할 수 있습니다.
        </p>
      </Card>

      {/* 상품별 상세 설명 */}
      <Card>
        <h2 className="text-[13px] font-extrabold mb-3 text-text">상품별 특징 정리</h2>
        <div className="space-y-4">
          <div className="border-l-2 border-primary pl-3">
            <p className="text-[12px] font-bold text-primary mb-1">
              청년미래적금 — 새로 시작한다면 이걸로
            </p>
            <p className="text-[12px] text-text leading-relaxed">
              3년 만기 자유적립식으로, 월 1천 원부터 50만 원까지 넣을 수 있습니다. 납입액의 6%
              (일반형) 또는 12%(우대형)가 정부기여금으로 붙어 3년 동안 최대 108만 원·216만 원이
              됩니다. 금리는 가입 시점에 3년 고정되고 기본 5%에 은행별 우대 2~3%가 더해집니다.
              이자소득은 비과세입니다. 만 19~34세이면서 총급여 7,500만 원 이하, 가구 중위 200%
              이하가 기본 요건입니다.
            </p>
          </div>

          <div className="border-l-2 border-line pl-3">
            <p className="text-[12px] font-bold text-muted mb-1">
              청년도약계좌 — 기존 가입자만 유지, 신규 가입 불가
            </p>
            <p className="text-[12px] text-text leading-relaxed">
              조세특례 일몰로 2025년 12월 31일 신규 가입이 끝났습니다. 이미 가입한 계좌는 만기
              5년까지 월 70만 원 한도로 납입하면서 소득구간별 기여금(월 최대 3.3만 원)과 비과세를
              그대로 받습니다. 3년을 채운 뒤 해지하면 비과세와 기여금 60%가 인정됩니다. 유지할지
              갈아탈지 계산법은{' '}
              <Link href="/guide/finance" className="text-primary no-underline hover:underline">
                여기서 확인
              </Link>
              할 수 있어요.
            </p>
          </div>

          <div className="border-l-2 border-amber pl-3">
            <p className="text-[12px] font-bold text-amber mb-1">
              청년 주택드림 청약통장 — 집 살 계획 있다면 반드시
            </p>
            <p className="text-[12px] text-text leading-relaxed">
              금리도 나쁘지 않지만 진짜 가치는 <strong>청약가점 + 대출 연계</strong>에 있습니다.
              청년 주택드림 대출과 연계하면 저금리로 내 집 마련이 가능해요. 월 2만 원만 넣어도
              청약 가입 기간이 쌓이니, 집 살 생각이 1%라도 있으면 지금 바로 만들어두는 게
              맞습니다. 적금과 병행 가능합니다.
            </p>
          </div>

          <div className="border-l-2 border-line pl-3">
            <p className="text-[12px] font-bold text-muted mb-1">일반 특판 적금 — 여유자금 굴릴 때만</p>
            <p className="text-[12px] text-text leading-relaxed">
              금리 3~4%, 기여금 없음. 정부 지원 상품을 모두 활용하고 남은 돈이 있을 때만
              고려하세요. 단기(6개월~1년) 특판을 노리는 게 요령입니다. 주거래 은행 우대 혜택이나
              첫 거래 이벤트를 챙기면 4% 후반도 나옵니다.
            </p>
          </div>
        </div>
      </Card>

      {/* 가입 우선순위 */}
      <Card>
        <h2 className="text-[13px] font-extrabold mb-3 text-text">가입 우선순위 추천</h2>
        <div className="space-y-2">
          <div className="flex gap-3 items-start bg-primary-bg rounded-lg p-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary text-white text-[12px] font-bold shrink-0">
              1
            </span>
            <div>
              <p className="text-[12px] font-bold text-primary">청년미래적금 (모집 기간에)</p>
              <p className="text-[12px] text-text mt-0.5">
                기여금 6~12% + 3년 고정 5%대 금리. 월 최대 50만 원까지. 3차 모집은 일정 미정
                예정이므로 공고가 나오면 바로 신청하세요.
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start bg-amber-bg rounded-lg p-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-md bg-amber text-white text-[12px] font-bold shrink-0">
              2
            </span>
            <div>
              <p className="text-[12px] font-bold text-amber">청년 주택드림 청약통장</p>
              <p className="text-[12px] text-text mt-0.5">
                내 집 마련 계획이 있다면 반드시. 월 10만 원 이상 넣으면 청약가점 + 대출 연계
                가능.
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start bg-surface border border-line rounded-lg p-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-md bg-line text-muted text-[12px] font-bold shrink-0">
              3
            </span>
            <div>
              <p className="text-[12px] font-bold text-text">시중은행 특판 적금</p>
              <p className="text-[12px] text-text mt-0.5">
                위 두 가지 다 챙긴 뒤 남는 여유자금만. 단기 특판으로 회전율 높이는 전략.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* 월 소득별 배분 전략 */}
      <Card>
        <h2 className="text-[13px] font-extrabold mb-1 text-text">월 소득별 적금 배분 전략</h2>
        <p className="text-[12px] text-muted mb-3">생활비 50%, 저축 30~40% 기준 추정</p>
        <div className="space-y-3">
          <div className="rounded-lg border border-line2 overflow-hidden">
            <div className="bg-surface px-3 py-2 border-b border-line2">
              <p className="text-[12px] font-bold text-text">월 소득 200만 원</p>
            </div>
            <div className="px-3 py-2.5 space-y-1.5 text-[12px] text-text">
              <div className="flex justify-between">
                <span className="text-muted">청년미래적금</span>
                <span className="font-semibold text-primary">40만 원</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">청약통장</span>
                <span className="font-semibold text-amber">10만 원</span>
              </div>
              <div className="flex justify-between border-t border-line2 pt-1.5 mt-1">
                <span className="text-muted">월 저축 합계</span>
                <span className="font-extrabold">50만 원</span>
              </div>
              <p className="text-[11px] text-muted">특판 적금은 비상금 3개월치 확보 후 여유 있을 때.</p>
            </div>
          </div>

          <div className="rounded-lg border border-line2 overflow-hidden">
            <div className="bg-surface px-3 py-2 border-b border-line2">
              <p className="text-[12px] font-bold text-text">월 소득 250만 원</p>
            </div>
            <div className="px-3 py-2.5 space-y-1.5 text-[12px] text-text">
              <div className="flex justify-between">
                <span className="text-muted">청년미래적금</span>
                <span className="font-semibold text-primary">50만 원</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">청약통장</span>
                <span className="font-semibold text-amber">10만 원</span>
              </div>
              <div className="flex justify-between border-t border-line2 pt-1.5 mt-1">
                <span className="text-muted">월 저축 합계</span>
                <span className="font-extrabold">60만 원</span>
              </div>
              <p className="text-[11px] text-muted">남는 금액은 CMA 파킹통장으로 유동성 확보.</p>
            </div>
          </div>

          <div className="rounded-lg border border-primary/30 overflow-hidden">
            <div className="bg-primary-bg px-3 py-2 border-b border-primary/20">
              <p className="text-[12px] font-bold text-primary">월 소득 300만 원+</p>
            </div>
            <div className="px-3 py-2.5 space-y-1.5 text-[12px] text-text">
              <div className="flex justify-between">
                <span className="text-muted">청년미래적금</span>
                <span className="font-semibold text-primary">50만 원 (한도 최대)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">청약통장</span>
                <span className="font-semibold text-amber">10만 원</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">특판 적금</span>
                <span className="font-semibold">20만 원+</span>
              </div>
              <div className="flex justify-between border-t border-line2 pt-1.5 mt-1">
                <span className="text-muted">월 저축 합계</span>
                <span className="font-extrabold">80만 원+</span>
              </div>
              <p className="text-[11px] text-muted">
                미래적금을 한도(50만 원) 꽉 채우는 게 기여금 극대화 전략. 여유분은 단기 특판으로.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* 3년 만기 시뮬레이션 */}
      <Card>
        <h2 className="text-[13px] font-extrabold mb-1 text-text">3년 만기 예상 수령액</h2>
        <p className="text-[12px] text-muted mb-3">
          청년미래적금 월 50만 원, 금리 7% 가정 (금융위원회 안내 기준)
        </p>
        <div className="grid grid-cols-3 gap-2 mb-2">
          <div className="bg-surface border border-line rounded-lg p-2.5 text-center">
            <p className="text-[11px] text-muted mb-1">원금</p>
            <p className="text-[16px] font-extrabold text-text">1,800만</p>
            <p className="text-[10px] text-muted mt-0.5">50만 × 36개월</p>
          </div>
          <div className="bg-surface border border-line rounded-lg p-2.5 text-center">
            <p className="text-[11px] text-muted mb-1">정부기여금</p>
            <p className="text-[16px] font-extrabold text-amber">108만 / 216만</p>
            <p className="text-[10px] text-muted mt-0.5">일반형 6% / 우대형 12%</p>
          </div>
          <div className="bg-primary-bg border border-primary/20 rounded-lg p-2.5 text-center">
            <p className="text-[11px] text-primary mb-1">이자 (비과세)</p>
            <p className="text-[16px] font-extrabold text-primary">202만 / 211만</p>
            <p className="text-[10px] text-muted mt-0.5">3년 단리, 기여금 이자 포함</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <div className="bg-primary-bg rounded-lg p-3 text-center">
            <p className="text-[11px] text-primary mb-0.5">일반형 합계</p>
            <p className="text-[20px] font-extrabold text-primary">약 2,110만 원</p>
          </div>
          <div className="bg-primary-bg rounded-lg p-3 text-center">
            <p className="text-[11px] text-primary mb-0.5">우대형 합계</p>
            <p className="text-[20px] font-extrabold text-primary">약 2,227만 원</p>
          </div>
        </div>
        <p className="text-[11px] text-muted leading-relaxed">
          금리를 8%로 가정하면 일반형 2,138만 원, 우대형 2,255만 원입니다. 실제 수령액은 가입
          은행의 우대금리와 납입 이력에 따라 달라집니다. 더 정확한 계산은{' '}
          <a
            href="https://moduncalc.com/savings"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary no-underline hover:underline"
          >
            적금 이자 계산기
          </a>
          에서 직접 해보세요.
        </p>
      </Card>

      {/* 갈아탈지 판단 기준 */}
      <Card>
        <h2 className="text-[13px] font-extrabold mb-3 text-text">
          도약계좌에서 미래적금으로 갈아탈지 판단 기준
        </h2>
        <div className="bg-amber-bg border border-amber/30 rounded-lg p-3 mb-3 text-[12px] text-text leading-relaxed">
          <strong className="text-amber">안내:</strong> 청년도약계좌에서 청년미래적금으로의
          갈아타기는 2026년 2차 모집(10월 신청, 11월 계좌개설)에서도 허용됐습니다. 다만 3차
          모집(추후 공고 예정)에서 다시 허용할지는 아직 공지되지 않았습니다.
        </div>
        <div className="bg-green-bg rounded-lg p-3 text-[12px] text-text leading-relaxed space-y-2">
          <p>
            청년도약계좌(5년·월 70만 원·기여금 3~6%)는 2025년 12월 신규 가입이 종료됐고, 2026년
            2차 모집에서 기존 가입자의 청년미래적금 갈아타기가 허용됐습니다. 갈아탈 때 도약계좌의
            기여금과 비과세 혜택은 특별중도해지 방식으로 유지됩니다.
          </p>
          <p>
            갈아탈 때 따져 본 것은 세 가지였습니다. 첫째, 남은 기간 기여금. 도약계좌를 유지하면
            월 3.3만 원씩 2년에 약 79만 원인데, 미래적금 12%면 같은 2년에 144만 원, 6%면 72만
            원입니다. 둘째, 금리. 도약계좌 기본 4.5%보다 미래적금 기본 5%에 우대가 붙어
            유리했습니다. 셋째, 기간. 갈아타면 3년이 새로 시작되어 만기가 1년 늦어집니다.
          </p>
          <p>
            기여금 비율이 높은 쪽에 해당하면 차이가 크고, 일반형이라면 남은 기간만 볼 때 이득이
            거의 없습니다. 유지할지 고민된다면 같은 방식으로 세 숫자를 놓고 계산해 보세요.
          </p>
          <p className="text-[11px] text-muted">
            갈아타기 절차와 손익 계산은{' '}
            <Link href="/guide/finance" className="text-primary no-underline hover:underline">
              청년도약계좌 vs 청년미래적금 상세 비교
            </Link>
            에서 확인하세요.
          </p>
        </div>
      </Card>

      {/* 주의사항 */}
      <Card>
        <h2 className="text-[13px] font-extrabold mb-3 text-text">가입 전 꼭 알아야 할 주의사항</h2>
        <div className="space-y-2">
          <div className="flex gap-2.5 items-start">
            <span className="text-amber text-[14px] mt-0.5 shrink-0">!</span>
            <div>
              <p className="text-[12px] font-bold text-text mb-0.5">
                중도해지하면 기여금을 받지 못합니다
              </p>
              <p className="text-[12px] text-muted leading-relaxed">
                만기를 채우지 않고 해지하면 그동안 쌓인 정부기여금과 비과세 혜택이 사라집니다.
                3년을 넣을 수 있는 금액으로 시작하는 게 안전합니다. 육아휴직 급여나 군 장병
                급여만 있는 경우에도 가입할 수 있으니, 소득이 끊길 것 같으면 미리 은행에
                문의하세요.
              </p>
            </div>
          </div>
          <div className="flex gap-2.5 items-start">
            <span className="text-amber text-[14px] mt-0.5 shrink-0">!</span>
            <div>
              <p className="text-[12px] font-bold text-text mb-0.5">우대형은 재직 요건을 지켜야 합니다</p>
              <p className="text-[12px] text-text leading-relaxed">
                중소기업 재직자로 우대형(12%)에 가입하면 가입 시점부터 만기 한 달 전까지 29개월
                이상 재직해야 합니다. 이직은 두 번까지 인정되고, 채우지 못하면 만기 때 일반형(6%)
                으로 바뀝니다.
              </p>
            </div>
          </div>
          <div className="flex gap-2.5 items-start">
            <span className="text-amber text-[14px] mt-0.5 shrink-0">!</span>
            <div>
              <p className="text-[12px] font-bold text-text mb-0.5">
                청년도약계좌는 신규 가입이 끝났습니다
              </p>
              <p className="text-[12px] text-text leading-relaxed">
                2025년 12월 31일로 신규 가입이 종료됐습니다. 2026년에는 은행 앱에서 새 계좌를
                만들 수 없고, 기존 가입자만 만기까지 유지할 수 있습니다. 도약계좌를 만기까지
                유지하면 청년미래적금에는 가입할 수 없다는 점도 함께 확인하세요.
              </p>
            </div>
          </div>
          <div className="flex gap-2.5 items-start">
            <span className="text-amber text-[14px] mt-0.5 shrink-0">!</span>
            <div>
              <p className="text-[12px] font-bold text-text mb-0.5">청약통장 납입 금액 전략적으로</p>
              <p className="text-[12px] text-text leading-relaxed">
                청년 주택드림 청약통장은 월 최대 100만 원까지 납입 가능하지만, 청약가점에는 납입
                횟수가 더 중요합니다. 적은 금액이라도 꾸준히 납입하는 게 가점에는 유리합니다.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* 관련 링크 */}
      <div className="mt-3 space-y-2">
        <Link
          href="/guide/finance"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            청년도약계좌 vs 청년미래적금 — 갈아탈지 판단하는 계산
          </span>
          <p className="text-[12px] text-muted mt-0.5">
            갈아타기 절차·조건과 만기 수령액 비교 (2026년 12월 기준)
          </p>
        </Link>
        <Link
          href="/guide/housing"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">청년 주거정책 가이드 — 청약부터 월세지원까지</span>
          <p className="text-[12px] text-muted mt-0.5">청년 주택드림 청약통장 연계 대출 정보 포함</p>
        </Link>
        <a
          href="https://moduncalc.com/savings"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">적금 이자 계산기로 직접 비교해보기</span>
          <p className="text-[12px] text-muted mt-0.5">moduncalc.com — 금리와 납입금액 바꿔가며 시뮬레이션</p>
        </a>
      </div>

      {/* 면책 고지 */}
      <div className="mt-4 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        본 내용은 2026년 12월 23일 기준 금융위원회 보도자료와 서민금융진흥원 안내를 바탕으로
        작성한 참고용 자료입니다. 정확한 상품 조건(금리, 기여금, 가입 자격)은 각 은행 및
        서민금융진흥원 공식 채널에서 확인하세요. 본 글은 금융상품 추천이나 투자 권유가
        아닙니다.
        <br />최종 검토 2026년 12월 23일 · 김태양
      </div>
    </>
  );
}
