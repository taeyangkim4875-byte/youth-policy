import type { Metadata } from 'next';
import Card from '@/components/Card';
import { ArticleJsonLd, FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '월세 20만 원, 10개월 받아본 후기 — 신청부터 통과까지',
  description:
    '학원 다니며 취준하던 때 관악구에서 월 20만 원씩 10개월, 200만 원 받았어요. 자격 요건부터 주민센터 신청 순서, 이사비 최대 40만 원까지 실제 경험대로 적었어요.',
  openGraph: {
    title: '월세 20만 원, 10개월 받아본 후기',
    description:
      '학원 다니며 취준하던 때 관악구에서 월 20만 원씩 10개월, 200만 원 받았어요. 자격 요건부터 주민센터 신청 순서, 이사비 최대 40만 원까지 실제 경험대로 적었어요.',
    url: 'https://youth.moduncalc.com/guide/housing',
  },
};

export default function HousingGuidePage() {
  return (
    <>
      <ArticleJsonLd
        title="청년 주거정책, 직접 받아본 후기와 신청 팁"
        description="학원 다니며 취준하던 때 관악구에서 월 20만 원씩 10개월, 200만 원 받았어요. 자격 요건부터 주민센터 신청 순서, 이사비 최대 40만 원까지 실제 경험대로 적었어요."
        url="https://youth.moduncalc.com/guide/housing"
        datePublished="2026-08-05"
        dateModified="2026-08-05"
      />
      <FaqJsonLd
        items={[
          {
            q: '서울시 청년 월세 지원은 얼마를 받나요?',
            a: '월 최대 20만 원을 최대 12개월간 받을 수 있습니다. 저는 관악구 거주 당시 20만 원씩 10개월, 총 200만 원을 수령했습니다.',
          },
          {
            q: '직장인이 아니어도 월세 지원을 받을 수 있나요?',
            a: '네, 가능합니다. 저는 학원에서 취업 준비를 하는 학생 신분이었는데 소득 기준만 충족하면 신청할 수 있었습니다.',
          },
          {
            q: '이사비 지원 금액은 얼마인가요?',
            a: '서울시 이사비 지원은 1회 최대 40만 원입니다. 저는 20만 원을 수령했으며 선착순이므로 신청 시기를 놓치지 않는 것이 중요합니다.',
          },
          {
            q: '청년도약계좌에서 청년미래적금으로 갈아타도 되나요?',
            a: '갈아탈 수 있습니다. 2026년 2차 모집에서도 허용돼 약 6만 1천 명이 옮겼습니다. 다만 지금은 모집 기간이 아니고(3차는 2027년 1분기 예정) 3차에서 갈아타기를 다시 허용할지는 공지되지 않았습니다. 도약계좌를 만기까지 유지하면 미래적금에는 가입할 수 없으니 미리 정해두는 게 좋습니다.',
          },
        ]}
      />

      <div className="mb-6">
        <Link href="/" className="text-sm text-primary no-underline hover:underline mb-3 inline-block">
          ← 정책 매칭으로 돌아가기
        </Link>
        <p className="text-xs text-primary font-semibold mb-1">주거 가이드</p>
        <h1 className="text-2xl font-extrabold leading-tight mb-2">
          청년 주거정책, 직접 받아본 후기와 신청 팁
        </h1>
        <p className="text-xs text-muted">
          작성: 김태양 · 2026.08.05 · 읽는 데 5분
        </p>
      </div>

      <Card>
        <h2 className="text-lg font-bold mb-3">들어가며</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          서울 관악구에 살면서 취업 준비하던 시기에 주거정책 덕을 많이 봤어요. 수입 없이 월세 내는 게 진짜 빠듯했는데, 정책 알고 나서 한결 나아졌거든요.
        </p>
        <p className="text-sm text-text leading-relaxed">
          근데 주변을 보면 &ldquo;이런 게 있는 줄 몰랐다&rdquo;는 사람이 너무 많아요. 자격 되는데 그냥 넘기는 분들이 많아서, 직접 받아본 정책이랑 신청 팁을 정리해봤어요.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">
          서울시 청년 월세 지원 — 총 200만 원 수령
        </h2>
        <div className="bg-primary-bg rounded-xl p-4 mb-4">
          <div className="text-xl font-extrabold text-primary-d">
            월 20만 원 × 10개월 = 200만 원
          </div>
          <div className="text-xs text-muted mt-1">관악구 서울대입구 거주 당시 수령</div>
        </div>

        <h3 className="text-sm font-bold mb-2">제가 신청했을 때 조건</h3>
        <ul className="text-sm text-text leading-relaxed space-y-1.5 list-disc pl-4 mb-4">
          <li>학생 신분으로 학원에서 취업 준비 중 (직장인 아님)</li>
          <li>서울시 관악구 거주</li>
          <li>무주택, 중위소득 기준 충족</li>
          <li>주민센터 방문 신청</li>
        </ul>

        <h3 className="text-sm font-bold mb-2">솔직한 후기</h3>
        <p className="text-sm text-text leading-relaxed mb-3">
          월 20만 원이 별거 아닌 것 같지만, 10개월이면 200만 원이에요. 수입 없이 월세 내던 시기라 이게 진짜 컸거든요. 심리적으로도 &ldquo;나라에서 이렇게라도 도와주는구나&rdquo; 싶어서 힘이 됐어요.
        </p>
        <p className="text-sm text-text leading-relaxed">
          경쟁이 생각보다 심하진 않았는데, 예산 소진되면 조기 마감되니까 신청 기간 열리면 바로 준비하는 게 좋아요.
        </p>
        <div className="mt-2 text-[11px] text-muted">
          최신 모집 공고:{' '}
          <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
            서울주거포털
          </a>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">서울시 이사비 지원 — 20만 원</h2>
        <div className="bg-[#FFF3E0] rounded-xl p-4 mb-4">
          <div className="text-xl font-extrabold text-[#E65100]">
            1회 20만 원 지급
          </div>
          <div className="text-xs text-muted mt-1">서울시 사업, 선착순</div>
        </div>

        <p className="text-sm text-text leading-relaxed mb-3">
          이사하면 이삿짐 비용, 중개수수료가 한꺼번에 나가는데, 20만 원이라도 받으면 좀 낫거든요. 핵심은 선착순이라 접수 시작일을 미리 체크해두는 거예요.
        </p>
        <p className="text-sm text-text leading-relaxed">
          직장인 아닌 상태에서도 받았어요. 소득 낮을수록 오히려 자격 되는 경우가 많으니까, &ldquo;나는 안 될 거야&rdquo; 하고 넘기지 마세요.
        </p>
        <div className="mt-2 text-[11px] text-muted">
          신청:{' '}
          <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
            서울주거포털
          </a>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">
          청년도약계좌 → 청년미래적금 갈아탄 경험
        </h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          주거정책은 아닌데, 목돈 마련이랑 직결되는 거라 같이 정리해요. 청년도약계좌에 월 70만 원씩 3년 넣었고, 정부 기여금은 소득 구간에 따라 월 2~3만 원 정도 받았어요.
        </p>
        <p className="text-sm text-text leading-relaxed mb-3">
          나중에 청년미래적금이 나왔을 때 만기 수령액과 남은 기간 기여금을 계산해보고 갈아탔어요. 미래적금은 3년 만기에 기여금이 납입액의 6~12%라, 같은 금액을 넣어도 도약계좌(소득구간별 3~6%)보다 기여금이 많이 쌓입니다. 대신 갈아타면 만기 3년이 새로 시작됩니다.
        </p>
        <div className="bg-amber-bg rounded-xl p-3 text-xs text-text">
          <strong>참고:</strong> 도약계좌 → 미래적금 갈아타기는 2026년 2차 모집(10월 신청, 11월 계좌개설)에서도 허용됐습니다. 갈아탈 때는 도약계좌 기여금과 비과세가 그대로 인정됩니다. 미래적금 월 납입 한도는 50만 원(도약계좌는 70만 원)입니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">2026년 기준 자격 요건과 필요 서류</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          제가 신청할 때와 지금은 금액과 기준이 조금 달라졌습니다. 아래 표는 2026년 공고를
          기준으로 정리한 것이고, 실제 심사에서는 신청일 기준 만 나이와 주민등록상 주소를
          봅니다.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-2 pr-2 text-muted font-bold">구분</th>
                <th className="text-left py-2 pl-2 font-bold text-text">내용</th>
              </tr>
            </thead>
            <tbody className="text-text">
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">나이</td>
                <td className="py-2 pl-2">만 19~34세 (서울시 사업은 만 39세까지인 경우가 있음)</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">주택</td>
                <td className="py-2 pl-2">본인과 세대원 모두 무주택</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">소득</td>
                <td className="py-2 pl-2">가구 기준 중위소득 150% 이하 (2026년 1인 가구 약 385만 원)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">거주</td>
                <td className="py-2 pl-2">신청일 기준 해당 지자체에 주민등록이 되어 있을 것</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm font-bold mb-2">준비 서류</p>
        <ul className="text-sm text-text leading-relaxed space-y-1.5 list-disc pl-4 mb-3">
          <li>주민등록등본 — 정부24에서 무료 발급, 신청일 기준 30일 이내 발급분</li>
          <li>건강보험료 납부확인서 또는 소득금액증명 — 가구 소득 확인용</li>
          <li>임대차계약서 사본과 확정일자 — 월세·이사비 지원 모두 필요</li>
          <li>월세 이체 내역(최근 3~6개월) — 실제 거주와 납부 확인</li>
          <li>본인 명의 통장 사본 — 지원금 입금 계좌</li>
        </ul>
        <div className="bg-amber-bg rounded-lg p-3 text-[12px] text-amber leading-relaxed">
          <strong>떨어지는 가장 흔한 이유:</strong> 전입신고 지연, 확정일자 미비, 가구원 소득
          누락입니다. 특히 부모님과 같은 등본에 있으면 부모님 소득까지 합산되므로,
          신청 전에 등본을 떼어 가구 구성을 먼저 확인하세요.
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">월세 지원과 전세임대, 어느 쪽이 유리할까요?</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          둘 다 주거비를 낮춰 주지만 방식이 다릅니다. 월세 지원은 매달 현금을 받아 임대료에
          쓰는 방식이고, 전세임대는 LH가 집주인과 계약한 뒤 보증금 일부를 지원하는 방식입니다.
          앞으로 얼마나 오래 살지에 따라 유리한 쪽이 갈립니다.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-2 pr-2 text-muted font-bold">구분</th>
                <th className="text-left py-2 px-1.5 font-bold text-text">월세 지원</th>
                <th className="text-left py-2 pl-1.5 font-bold text-text">전세임대·행복주택</th>
              </tr>
            </thead>
            <tbody className="text-text">
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">지원 방식</td>
                <td className="py-2 px-1.5">매월 현금 지급</td>
                <td className="py-2 pl-1.5">보증금 지원·임대료 인하</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">기간</td>
                <td className="py-2 px-1.5">최대 12개월</td>
                <td className="py-2 pl-1.5">2년 이상 거주 가능</td>
              </tr>
              <tr className="border-b border-line2">
                <td className="py-2 pr-2 text-muted">경쟁</td>
                <td className="py-2 px-1.5">선착순·예산 소진 시 마감</td>
                <td className="py-2 pl-1.5">공고별 경쟁·대기 발생</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-muted">잘 맞는 경우</td>
                <td className="py-2 px-1.5">이미 사는 집의 월세를 줄이고 싶을 때</td>
                <td className="py-2 pl-1.5">2년 이상 살 집을 새로 구할 때</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[12px] text-text leading-relaxed mb-2">
          전세임대와 행복주택은 LH 청약센터와 마이홈포털(myhome.go.kr)에서 공고를 확인하고
          신청합니다. 거주 지역과 소득 기준에 따라 신청 가능한 유형이 달라지고, 모집 공고가
          특정 기간에만 나오므로 알림을 받아 두시면 놓칠 위험이 줄어듭니다.
        </p>
        <div className="bg-primary-bg rounded-lg p-3 text-[11.5px] text-primary-d leading-relaxed">
          <strong>참고:</strong> 전세임대는 집주인이 임대차에 동의해야 진행되므로, 계약 전에
          미리 대상 주택인지 확인하셔야 합니다. 월세 지원과 전세임대를 같은 기간에 함께
          받는 것은 대부분 제한됩니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">
          제가 느낀 신청 팁 5가지
        </h2>
        <ol className="text-sm text-text leading-relaxed space-y-3 list-decimal pl-4">
          <li>
            <strong>&ldquo;나는 안 될 거야&rdquo; 하고 넘기지 마세요.</strong>{' '}
            직장인 아니라서 안 될 줄 알았는데, 소득 낮으면 오히려 더 많은 정책에 해당돼요.
          </li>
          <li>
            <strong>선착순은 시작일에 바로.</strong>{' '}
            이사비처럼 선착순 마감되는 정책은 공지 나오면 바로 서류 준비해두세요.
          </li>
          <li>
            <strong>주민등록등본은 미리.</strong>{' '}
            거의 모든 정책에서 요구해요.{' '}
            <a href="https://www.gov.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">정부24</a>에서 무료 발급 가능.
          </li>
          <li>
            <strong>소득 기준이 &lsquo;가구&rsquo;인 경우가 많아요.</strong>{' '}
            본인만 보는 게 아니라 세대원 전체 소득을 보는 정책도 있어요. 건강보험료 납부확인서 확인해보세요.
          </li>
          <li>
            <strong>여러 정책 동시에 받을 수 있어요.</strong>{' '}
            월세 지원이랑 이사비는 별개 사업이라 중복 수령 가능했어요. 하나만 된다고 오해하지 마세요.
          </li>
        </ol>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">
          주변에서 가장 많이 하는 착각
        </h2>
        <div className="space-y-3">
          <div className="p-3 bg-[#F7F8FA] rounded-xl">
            <p className="text-sm font-semibold text-text mb-1">
              &ldquo;직장인만 받을 수 있는 거 아니야?&rdquo;
            </p>
            <p className="text-xs text-muted">
              아닙니다. 미취업자, 학생, 구직자도 받을 수 있는 정책이
              오히려 더 많습니다. 저도 학생 신분으로 월세 지원을
              받았습니다.
            </p>
          </div>
          <div className="p-3 bg-[#F7F8FA] rounded-xl">
            <p className="text-sm font-semibold text-text mb-1">
              &ldquo;소득 기준을 내 월급만 보는 거 아니야?&rdquo;
            </p>
            <p className="text-xs text-muted">
              많은 정책이 &lsquo;가구 중위소득&rsquo; 기준입니다.
              1인 가구면 본인 소득만, 부모와 같은 세대면 가구 합산
              소득을 봅니다. 독립 세대 분리가 유리한 경우도 있습니다.
            </p>
          </div>
          <div className="p-3 bg-[#F7F8FA] rounded-xl">
            <p className="text-sm font-semibold text-text mb-1">
              &ldquo;한 가지만 받을 수 있는 거 아니야?&rdquo;
            </p>
            <p className="text-xs text-muted">
              중복 수령이 가능한 정책이 많습니다. 월세 지원 + 이사비
              지원 + 청년도약계좌를 동시에 이용할 수 있었습니다.
              다만 일부 정책은 중복 제한이 있으니 공지를 확인하세요.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">주거 관련 계산기</h2>
        <div className="space-y-2">
          <a
            href="https://moduncalc.com/realestate/acqtax"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-[#F7F8FA] rounded-xl text-sm text-primary font-medium no-underline hover:bg-primary-bg transition-colors"
          >
            🧮 부동산 취득세 계산기
          </a>
          <a
            href="https://moduncalc.com/realestate/jeonse-vs-wolse"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-[#F7F8FA] rounded-xl text-sm text-primary font-medium no-underline hover:bg-primary-bg transition-colors"
          >
            🧮 전세 vs 월세 비교 계산기
          </a>
          <a
            href="https://moduncalc.com/savings/doyak"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-[#F7F8FA] rounded-xl text-sm text-primary font-medium no-underline hover:bg-primary-bg transition-colors"
          >
            🧮 청년도약계좌 수익 계산기
          </a>
        </div>
      </Card>

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-xs text-muted leading-relaxed">
        정책 세부 조건은 연도·지자체마다 달라요. 여기 적힌 금액도 바뀔 수 있으니 신청 전에 공식 사이트에서 꼭 확인하세요.
        <div className="mt-2 space-y-0.5">
          <span className="font-semibold block">공식 출처</span>
          <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline block">서울주거포털</a>
          <a href="https://www.youthcenter.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline block">온통청년</a>
          <a href="https://www.myhome.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline block">LH 마이홈</a>
          <a href="https://www.gov.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline block">정부24 (서류 발급)</a>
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
