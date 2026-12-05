import type { Metadata } from 'next';
import Card from '@/components/Card';
import { FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '청년도약계좌 vs 청년미래적금 — 3년이면 얼마 모일까',
  description:
    '월 50만 원씩 3년 부으면 정부기여금 216만 원에 비과세까지. 청년미래적금(3년·6~12%)과 청년도약계좌(5년·3~6%) 중 뭐가 유리한지, 갈아탈 조건까지 계산해봤어요.',
  alternates: { canonical: '/guide/finance' },
  openGraph: {
    title: '청년도약계좌 vs 청년미래적금 — 3년이면 얼마 모일까',
    description:
      '월 50만 원씩 3년 부으면 정부기여금 216만 원에 비과세까지. 청년미래적금(3년·6~12%)과 청년도약계좌(5년·3~6%) 중 뭐가 유리한지, 갈아탈 조건까지 계산해봤어요.',
    url: 'https://youth.moduncalc.com/guide/finance',
  },
};

export default function FinanceGuidePage() {
  return (
    <>
      <FaqJsonLd
        items={[
          {
            q: '청년미래적금은 만기가 몇 년인가요?',
            a: '3년 만기 자유적립식입니다. 매월 1천 원부터 최대 50만 원까지 자유롭게 납입할 수 있고, 금리는 가입 시점에 3년 고정됩니다. 기본 5%에 은행별 우대금리 최대 2~3%가 붙습니다.',
          },
          {
            q: '정부기여금은 얼마인가요?',
            a: '납입액의 6%(일반형) 또는 12%(우대형)입니다. 월 50만 원을 꽉 채우면 기여금이 월 3만 원 또는 6만 원씩 쌓여 3년 동안 108만 원 또는 216만 원이 됩니다. 총급여 6,000만 원을 넘으면 기여금 없이 이자소득 비과세만 받습니다.',
          },
          {
            q: '청년도약계좌에서 청년미래적금으로 갈아탈 수 있나요?',
            a: '2026년에도 갈아타기가 허용되었습니다. 2차 모집(10월 7~16일 신청, 11월 16~27일 계좌개설)에서 청년도약계좌 가입자 약 6만 1천 명이 청년미래적금으로 갈아탔습니다. 3차 모집(2027년 1분기 예정)에서도 갈아타기를 허용할지는 아직 공지되지 않았습니다.',
          },
          {
            q: '지금 청년미래적금에 새로 가입할 수 있나요?',
            a: '2026년 12월 4일 기준으로는 가입신청 기간이 아닙니다. 1차(6월 22일~7월 3일)와 2차(10월 7~16일) 모집이 끝났고, 3차 모집은 2027년 1분기 중으로 예고되어 있을 뿐 날짜는 나오지 않았습니다.',
          },
          {
            q: '갈아타면 손해인가요?',
            a: '금융위원회는 갈아타기가 누구에게나 유리하다고 안내하지 않습니다. 갈아타면 만기 3년이 새로 시작되고, 도약계좌의 우대금리 조건도 다시 채워야 할 수 있습니다. 반대로 도약계좌를 만기까지 유지하면 청년미래적금에는 가입할 수 없습니다. 남은 기간의 기여금 차이와 금리, 앞으로 3년을 묶어 둘 수 있는지를 함께 따져야 합니다.',
          },
        ]}
      />

      <nav aria-label="위치" className="mb-3 text-[11.5px] text-muted">
        <Link href="/" className="text-muted no-underline hover:text-primary">
          홈
        </Link>
        <span className="mx-1">/</span>
        <Link href="/guide" className="text-muted no-underline hover:text-primary">
          가이드
        </Link>
        <span className="mx-1">/</span>
        <span className="text-text">청년도약계좌 vs 청년미래적금</span>
      </nav>

      <h1 className="text-[22px] font-extrabold leading-tight mb-1">
        청년도약계좌 vs 청년미래적금
      </h1>
      <p className="text-[13px] text-muted mb-5">
        3년 만기·기여금 6~12%로 달라진 기준 · 작성: 김태양 · 2026년 12월 4일 기준
      </p>

      {/* 핵심 요약 */}
      <div className="bg-primary text-white rounded-[var(--radius)] p-4 mb-3">
        <p className="text-[13px] font-bold mb-2">결론부터 말하면</p>
        <p className="text-[15px] font-extrabold leading-snug">
          새로 시작하는 사람은 청년미래적금입니다.
        </p>
        <p className="text-[12px] opacity-80 mt-1">
          다만 2026년 12월 4일 기준 가입신청 기간은 끝났고, 3차 모집이 2027년 1분기로 예고되어
          있습니다. 도약계좌를 갖고 있다면 갈아탈지, 만기까지 유지할지를 따로 계산해야 합니다.
        </p>
      </div>

      {/* 비교표 */}
      <Card>
        <h2 className="text-base font-bold mb-1">한눈에 비교</h2>
        <p className="text-[11px] text-muted mb-3">
          금융위원회 2026년 4월 23일·9월 30일 보도자료 기준입니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-2 pr-2 text-muted font-bold">항목</th>
                <th className="text-left py-2 px-2 font-bold text-text">청년도약계좌</th>
                <th className="text-left py-2 pl-2 font-bold text-primary">청년미래적금</th>
              </tr>
            </thead>
            <tbody className="text-text">
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">만기</td>
                <td className="py-2.5 px-2">5년 (60개월)</td>
                <td className="py-2.5 pl-2 font-semibold text-primary">3년 (36개월)</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">월 납입 한도</td>
                <td className="py-2.5 px-2">최대 70만 원 (연 840만 원)</td>
                <td className="py-2.5 pl-2 font-semibold">최대 50만 원</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">정부기여금</td>
                <td className="py-2.5 px-2">
                  소득구간별 3~6%
                  <br />
                  <span className="text-muted">월 최대 3.3만 원</span>
                </td>
                <td className="py-2.5 pl-2 font-semibold text-primary">
                  납입액의 6% / 12%
                  <br />
                  <span className="text-muted">월 최대 3만 / 6만 원</span>
                </td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">기여금 상한</td>
                <td className="py-2.5 px-2">5년 최대 198만 원</td>
                <td className="py-2.5 pl-2 font-semibold">3년 최대 108만 / 216만 원</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">금리</td>
                <td className="py-2.5 px-2">
                  3년 고정 후 2년 변동
                  <br />
                  <span className="text-muted">기본 4.5% + 우대</span>
                </td>
                <td className="py-2.5 pl-2 font-semibold">
                  3년 고정
                  <br />
                  <span className="text-muted">기본 5% + 우대 2~3%</span>
                </td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">비과세</td>
                <td className="py-2.5 px-2">이자소득 비과세</td>
                <td className="py-2.5 pl-2 font-semibold">이자소득 비과세</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">연령</td>
                <td className="py-2.5 px-2">만 19~34세 (병역 최대 6년 차감)</td>
                <td className="py-2.5 pl-2">만 19~34세 (병역 최대 6년 차감)</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2.5 pr-2 text-muted">소득 요건</td>
                <td className="py-2.5 px-2">
                  총급여 7,500만 원(종합소득 6,300만 원) 이하
                  <br />
                  <span className="text-muted">가구 중위 250% 이하</span>
                </td>
                <td className="py-2.5 pl-2">
                  총급여 7,500만 원(종합소득 6,300만 원) 이하
                  <br />
                  <span className="text-muted">가구 중위 200% 이하</span>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 text-muted">신규 가입</td>
                <td className="py-2.5 px-2 text-muted">
                  2025년 12월 31일 종료
                  <br />
                  <span className="text-[11px]">기존 계좌만 만기까지 유지</span>
                </td>
                <td className="py-2.5 pl-2 font-semibold">
                  모집 기간에만 신청
                  <br />
                  <span className="text-[11px] font-normal text-muted">
                    1·2차 종료, 3차 2027년 1분기 예정
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[10px] text-muted mt-2 leading-relaxed">
          * 청년미래적금의 우대금리는 2~3% 범위에서 은행이 정하며, 기관별 최고금리는 연 7~8%
          수준입니다. 청년도약계좌의 가구소득 기준은 2024년 3월 12일부터 중위 250% 이하로
          완화됐습니다.
        </p>
      </Card>

      {/* 만기 수령액 */}
      <Card>
        <h2 className="text-base font-bold mb-1">만기 예상 수령액</h2>
        <p className="text-[12px] text-muted mb-3">
          청년미래적금은 금융위원회가 안내한 가정(금리 7%, 매월 50만 원, 3년)입니다.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-primary-bg rounded-xl p-3 text-center">
            <p className="text-[11px] text-primary font-semibold mb-1">일반형 (기여금 6%)</p>
            <p className="text-[20px] font-extrabold text-primary">약 2,110만 원</p>
            <p className="text-[11px] text-muted mt-1">
              원금 1,800만 + 기여금 108만 + 이자 202만
            </p>
          </div>
          <div className="bg-primary-bg rounded-xl p-3 text-center">
            <p className="text-[11px] text-primary font-semibold mb-1">우대형 (기여금 12%)</p>
            <p className="text-[20px] font-extrabold text-primary">약 2,227만 원</p>
            <p className="text-[11px] text-muted mt-1">
              원금 1,800만 + 기여금 216만 + 이자 211만
            </p>
          </div>
        </div>
        <div className="mt-2 rounded-xl bg-[#F7F8FA] p-3">
          <p className="text-[11.5px] text-text leading-relaxed">
            금리를 8%로 가정하면 일반형 2,138만 원, 우대형 2,255만 원입니다. 이자소득 비과세까지
            감안한 실질 효과는 단리 적금으로 일반형 13.2~14.4%, 우대형 18.2~19.4% 수준입니다.
          </p>
        </div>
        <div className="mt-2 rounded-xl bg-[#F7F8FA] p-3">
          <p className="text-[11.5px] text-text leading-relaxed">
            참고로 청년도약계좌를 월 70만 원씩 5년 채우면 금융위원회 안내 기준으로 약 5,000만
            원(총급여 2,400만 원 이하·기본금리 4.5% 가정, 실효 연 9.54%)입니다. 기간과 월 납입액이
            달라 두 숫자를 그대로 비교하면 안 됩니다.
          </p>
        </div>
        <p className="text-[11px] text-muted mt-2">
          내 납입액으로 직접 계산하려면{' '}
          <a
            href="https://moduncalc.com/savings"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary no-underline hover:underline"
          >
            적금 이자 계산기
          </a>
          를 이용하세요.
        </p>
      </Card>

      {/* 가입 자격 */}
      <Card>
        <h2 className="text-base font-bold mb-1">가입 자격과 기여금 구간 (2026년 기준)</h2>
        <p className="text-[12px] text-muted leading-relaxed mb-3">
          만 19~34세이면서 총급여 7,500만 원(종합소득 6,300만 원) 이하 또는 연매출 3억 원 이하
          소상공인이고, 가구 중위소득 200% 이하여야 합니다. 여기에 해당해야 기여금이 나옵니다.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-[11.5px]">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-2 pr-2 text-muted font-bold">구분</th>
                <th className="text-left py-2 pl-2 font-bold text-text">소득·가구 기준</th>
                <th className="text-left py-2 pl-2 font-bold text-text whitespace-nowrap">기여금</th>
              </tr>
            </thead>
            <tbody className="text-text">
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">일반형</td>
                <td className="py-2 pl-2">
                  총급여 6,000만 원(종합소득 4,800만 원) 이하 또는 연매출 3억 원 이하, 가구 중위
                  200% 이하
                </td>
                <td className="py-2 pl-2 font-bold">6%</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">우대형</td>
                <td className="py-2 pl-2">
                  총급여 3,600만 원(종합소득 2,600만 원) 이하 중소기업 재직자, 연매출 1억 원 이하
                  소상공인(가구 중위 150% 이하) 또는 일반형 소득기준을 충족하는 중소기업 신규 취업자
                </td>
                <td className="py-2 pl-2 font-bold">12%</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">기여금 없음</td>
                <td className="py-2 pl-2">
                  총급여 6,000만 원 초과 ~ 7,500만 원 이하: 이자소득 비과세만 적용
                </td>
                <td className="py-2 pl-2 font-bold text-muted">-</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11.5px] text-text leading-relaxed mb-2">
          <strong>우대형은 유지 조건이 있습니다.</strong> 중소기업 재직자로 우대형에 가입하면
          가입 시점부터 만기 한 달 전까지 29개월 이상 재직해야 하고, 이 기간에 이직은 두 번까지
          인정됩니다. 채우지 못하면 만기 때 일반형(6%)으로 바뀌어 12%로 쌓인 기여금 중 6%를 넘는
          부분은 지급되지 않습니다. 소상공인 우대형은 가입 후 폐업하거나 직장인이 되어도 우대형이
          유지됩니다.
        </p>
        <p className="text-[11.5px] text-muted leading-relaxed">
          직전 3개년도 중 한 번이라도 금융소득 종합과세 대상자였다면 가입할 수 없습니다. 육아휴직
          급여나 군 장병 급여만 있는 경우는 가입할 수 있습니다. 소득 심사는 가입할 때 직전 연도
          확정소득으로 한 번만 하고, 청년도약계좌처럼 매년 유지심사를 하지는 않습니다(우대형 재직
          요건은 별도 확인).
        </p>
      </Card>

      {/* 갈아타기 */}
      <Card>
        <h2 className="text-base font-bold mb-1">청년도약계좌에서 갈아타기 — 2026년에도 됐습니다</h2>
        <p className="text-[12px] text-text leading-relaxed mb-2">
          두 상품은 한 사람이 함께 가질 수 없습니다. 그래서 기존 청년도약계좌 가입자가 손실 없이
          옮길 수 있도록 &lsquo;청년미래적금 가입 목적의 특별중도해지&rsquo; 제도가 운영됩니다.
          2026년 1차 모집에 이어 2차 모집에서도 갈아타기가 허용됐고, 금융위원회가 2026년 12월
          3일 발표한 2차 결과에 따르면 약 6만 1천 명이 이 기간에 갈아탔습니다.
        </p>
        <div className="rounded-xl bg-[#F7F8FA] p-3 mb-2">
          <p className="text-[11.5px] font-bold text-text mb-1">순서를 지켜야 합니다</p>
          <ol className="text-[11.5px] text-muted leading-relaxed space-y-1 list-decimal pl-4">
            <li>청년미래적금 가입신청 → 심사 통과 안내 받기</li>
            <li>청년미래적금 계좌 개설 (이 단계에서는 납입이 막혀 있습니다)</li>
            <li>청년도약계좌 취급은행 앱에서 &lsquo;청년미래적금 가입 목적&rsquo; 특별중도해지 신청</li>
            <li>해지가 끝난 다음 영업일 오전 9시부터 청년미래적금 납입 가능</li>
          </ol>
        </div>
        <p className="text-[11.5px] text-text leading-relaxed mb-2">
          계좌개설 기간 안에 특별중도해지를 마치지 못하면 청년미래적금에 납입할 수 없고, 열어 둔
          계좌는 해지해야 합니다. 도약계좌를 먼저 해지하면 연계 가입이 되지 않으므로 순서를
          바꾸면 안 됩니다. 특별중도해지로 옮기면 도약계좌에 넣은 돈의 정부기여금과 이자소득
          비과세는 그대로 유지됩니다.
        </p>
        <div className="rounded-xl bg-amber-bg p-3">
          <p className="text-[11.5px] text-amber leading-relaxed">
            <strong>3차 모집(2027년 1분기 예정)에서도 갈아타기를 허용할지는 아직 공지되지
            않았습니다.</strong> 지금까지 금융위원회가 공지한 갈아타기 허용은 2026년 1·2차
            모집입니다. 3차 공고가 나오면 이 페이지를 다시 확인하세요.
          </p>
        </div>
      </Card>

      {/* 손익 계산 */}
      <Card>
        <h2 className="text-base font-bold mb-1">갈아탈지 판단하는 계산</h2>
        <p className="text-[12px] text-muted mb-3">
          도약계좌를 3년 유지하고 월 70만 원을 넣어 온 경우를 가정했습니다(기여금은 총급여
          2,400만 원 이하 기준 월 3.3만 원).
        </p>
        <div className="space-y-2">
          <div className="bg-[#F7F8FA] rounded-lg p-3">
            <p className="text-[12px] font-bold text-text mb-1">① 도약계좌를 유지하면</p>
            <p className="text-[11.5px] text-muted leading-relaxed">
              남은 2년 기여금은 월 3.3만 원 기준 약 79만 원입니다. 만기까지 5년을 채우면
              청년미래적금에는 가입할 수 없습니다(도약계좌 만기 후에도 가입 불가).
            </p>
          </div>
          <div className="bg-primary-bg rounded-lg p-3">
            <p className="text-[12px] font-bold text-primary mb-1">② 갈아타면</p>
            <p className="text-[11.5px] text-text leading-relaxed">
              미래적금은 3년이 새로 시작됩니다. 같은 2년을 비교하면 기여금은 일반형 72만 원(6%),
              우대형 144만 원(12%)입니다. 일반형이면 남은 기간 기여금만 볼 때 오히려 적고, 우대형
              이어야 차이가 납니다. 대신 금리는 기본 5%에 우대가 붙어 도약계좌(기본 4.5%)보다
              높고, 갈아탈 때는 도약계좌 기여금을 100% 인정받습니다(일반 중도해지는 3년을
              채워도 60%만 지급).
            </p>
          </div>
          <div className="bg-[#F7F8FA] rounded-lg p-3">
            <p className="text-[12px] font-bold text-text mb-1">③ 그래서 함께 봐야 할 것</p>
            <p className="text-[11.5px] text-muted leading-relaxed">
              갈아타면 만기가 1년 더 늘어나고, 도약계좌에서 채워 둔 우대금리 조건을 다시 채워야
              할 수 있습니다. 반대로 유지하면 3년짜리 상품에 새로 들어갈 기회를 포기하는 셈입니다.
              금융위원회도 갈아타기가 무조건 유리하다고 안내하지 않으므로, 내 잔액과 남은 기간,
              앞으로 3년을 묶어 둘 수 있는지를 숫자로 놓고 비교하시길 권합니다.
            </p>
          </div>
        </div>
      </Card>

      {/* 일정 */}
      <Card>
        <h2 className="text-base font-bold mb-1">2026년 일정과 지금 할 수 있는 일</h2>
        <div className="overflow-x-auto mb-2">
          <table className="w-full text-[11.5px]">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-2 pr-2 text-muted font-bold whitespace-nowrap">회차</th>
                <th className="text-left py-2 pl-2 font-bold text-text">일정</th>
                <th className="text-left py-2 pl-2 font-bold text-text">결과</th>
              </tr>
            </thead>
            <tbody className="text-text">
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">1차</td>
                <td className="py-2 pl-2">6월 22일 ~ 7월 3일 신청</td>
                <td className="py-2 pl-2">종료</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">2차</td>
                <td className="py-2 pl-2">
                  10월 7~16일 신청, 11월 16~27일 계좌개설
                </td>
                <td className="py-2 pl-2">
                  신청 68.8만 명, 계좌개설 41.4만 명 (2026. 12. 3. 발표)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">3차</td>
                <td className="py-2 pl-2">2027년 1분기 중 (날짜 미정)</td>
                <td className="py-2 pl-2 text-muted">예정</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11.5px] text-text leading-relaxed mb-2">
          2027년 예산안이 국회를 통과하면서 3차 모집부터 제도가 바뀝니다. 일반형의 개인·가구
          소득 요건이 없어져 만 19~34세 청년이면 가입할 수 있고(직전 3개년도 중 금융소득
          종합과세 대상자는 제외), 우대형 기여금은 12%에서 15%로, 지방 중소기업 재직자는 25%로
          올라갑니다. 이미 가입한 사람에게도 상향분을 2027년 1분기 중 소급 지급할 예정입니다.
        </p>
        <p className="text-[11.5px] text-muted leading-relaxed">
          2026년 12월 4일 현재는 신규 신청도, 갈아타기 신청도 받지 않습니다. 지금 할 수 있는
          일은 3차 공고를 확인하는 것과, 그때까지 도약계좌를 유지할지 정해 두는 것입니다.
        </p>
      </Card>

      {/* 신청 방법 */}
      <Card>
        <h2 className="text-base font-bold mb-1">3차 모집이 열리면 이렇게 신청합니다</h2>
        <div className="space-y-2 text-[12.5px] text-text mt-2">
          <div className="flex gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0">
              1
            </span>
            <span>취급기관 앱에서 &ldquo;청년미래적금&rdquo; 검색 (농협·신한·우리·하나·기업·국민 등 14곳)</span>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0">
              2
            </span>
            <span>가입 유형 선택 (일반소득자·중소기업 재직자·소상공인)</span>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0">
              3
            </span>
            <span>소득·가구 요건 심사 (서류 제출 없이 전산 연계, 필요 시 추가 서류)</span>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0">
              4
            </span>
            <span>가입 가능 안내를 받은 뒤 정해진 기간에 계좌 개설 → 자동이체 설정</span>
          </div>
        </div>
        <p className="text-[11.5px] text-muted mt-3 leading-relaxed">
          청년미래적금은 선착순이 아닙니다. 신청 기간 안에만 넣으면 순서와 관계없이 심사를
          받습니다. 소상공인으로 신청하려면 신청 전에 소상공인확인서를 발급받아야 하고, 발급에
          약 일주일이 걸립니다.
        </p>
      </Card>

      {/* 주의사항 */}
      <Card>
        <h2 className="text-base font-bold mb-1">중도해지와 자주 하는 오해</h2>
        <div className="space-y-2.5 mt-2">
          <div>
            <p className="text-[12.5px] font-bold text-text">중도해지하면 기여금을 토해내는 게 아니라 못 받습니다</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-0.5">
              만기를 채우지 않고 일반 해지하면 그때까지 쌓인 정부기여금과 비과세 혜택이 사라지고,
              중도해지 금리가 적용됩니다. 다만 가입 후 3년을 채우고 해지하면 비과세가 유지되고
              기여금의 60%를 받습니다. 특별중도해지 사유(사망·해외이주, 퇴직·폐업·천재지변,
              3개월 이상 입원이 필요한 상해·질병 등)에 해당하면 혜택을 유지한 채 해지할 수
              있습니다.
            </p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-text">갈아타기는 &lsquo;기여금 환수&rsquo;가 아닙니다</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-0.5">
              청년미래적금 가입을 목적으로 한 특별중도해지는 도약계좌의 기여금과 비과세를 그대로
              인정합니다. 기존 기여금을 반납한다는 안내는 잘못된 정보입니다.
            </p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-text">도약계좌 가입 기간은 미래적금에 이어지지 않습니다</p>
            <p className="text-[11.5px] text-muted leading-relaxed mt-0.5">
              갈아타면 만기 3년이 새로 시작됩니다. 신용점수 가점을 따질 때 도약계좌 가입기간과
              납입액을 합산해 주는 것과는 별개입니다.
            </p>
          </div>
        </div>
      </Card>

      <div className="mt-3 space-y-2">
        <Link
          href="/guide/overlap"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            🔀 청년 지원금 중복 수혜 기준표
          </span>
          <p className="text-[12px] text-muted mt-0.5">
            도약계좌·미래적금과 월세 지원, 구직수당을 같이 받아도 되는지 정리
          </p>
        </Link>
        <a
          href="https://moduncalc.com/savings"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 transition-colors no-underline"
        >
          <span className="text-[13px] font-bold text-text">
            🧮 적금 이자 계산기로 직접 비교해보기
          </span>
        </a>
      </div>

      <div className="mt-4 p-3 bg-surface border border-line rounded-[var(--radius)] text-[11px] text-muted leading-relaxed">
        <p className="font-bold mb-1">출처</p>
        <ul className="space-y-1 list-disc pl-4">
          <li>
            금융위원회 보도자료 「청년미래적금 출시 준비 점검회의 개최」(2026. 4. 23.) —{' '}
            <a
              href="https://www.fsc.go.kr/no010101/86767"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              fsc.go.kr/no010101/86767
            </a>
          </li>
          <li>
            금융위원회 보도자료 「10월 7일부터 2차 가입신청 시작」(2026. 9. 30.) —{' '}
            <a
              href="https://www.fsc.go.kr/no010101/87820"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              fsc.go.kr/no010101/87820
            </a>
          </li>
          <li>
            금융위원회 보도참고 「청년미래적금 2차 가입기간 운영 결과」(2026. 12. 3.) —{' '}
            <a
              href="https://www.fsc.go.kr/no010101/88309"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              fsc.go.kr/no010101/88309
            </a>
          </li>
          <li>
            서민금융진흥원 청년미래적금 안내:{' '}
            <a
              href="https://fill4young.kinfa.or.kr/yfs/main"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              fill4young.kinfa.or.kr
            </a>
          </li>
        </ul>
      </div>

      <div className="mt-3 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        본 정보는 참고용이며, 정확한 상품 조건은 각 은행 및 공식 사이트에서 확인하세요. 본 글은
        금융상품 추천이나 투자 권유가 아닙니다.
        <br />작성자: 김태양 · 2026년 12월 4일 기준
      </div>
    </>
  );
}
