import type { Metadata } from 'next';
import Card from '@/components/Card';
import { ArticleJsonLd, FaqJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '지원금 받은 뒤 해야 할 일 — 변경 신고·중지·환수 예방 체크리스트',
  description:
    '청년월세 지원을 받다가 이사하거나 전출·군입대·취업하면 무엇을 신고해야 할까요. 월세 지원·국민취업지원제도·청년미래적금·K-패스의 유지 조건과 변경 신고, 환수 예방 방법을 정리했습니다.',
  alternates: { canonical: '/guide/after-receipt' },
  openGraph: {
    title: '지원금 받은 뒤 해야 할 일 — 변경 신고·환수 예방 | 모든 지원금',
    description:
      '월세 지원·국민취업지원제도·청년미래적금·K-패스의 수령 중 신고 의무와 유지 조건을 체크리스트로 정리했습니다.',
    url: 'https://youth.moduncalc.com/guide/after-receipt',
  },
};

export default function AfterReceiptPage() {
  return (
    <>
      <ArticleJsonLd
        title="지원금 받은 뒤 해야 할 일 — 변경 신고·중지·환수 예방 체크리스트"
        description="청년월세 지원, 국민취업지원제도, 청년미래적금, K-패스의 수령 중 신고 의무와 유지 조건을 정리했습니다."
        url="https://youth.moduncalc.com/guide/after-receipt"
        datePublished="2026-12-23"
        dateModified="2026-12-23"
      />
      <FaqJsonLd
        items={[
          {
            q: '월세 지원을 받다가 이사하면 어떻게 해야 하나요?',
            a: '새 주소지의 관할 행정복지센터(또는 지자체 담당 부서)에 변경신청서와 새 임대차계약서, 주민등록초본 등을 제출해야 합니다. 같은 주소에서 계약 내용(기간·월세 등)만 바뀐 경우에도 변경 신청이 필요합니다. 신고하지 않으면 지원이 중지되거나 환수될 수 있습니다.',
          },
          {
            q: '월세 지원을 받는 중에 취업하거나 소득이 늘면 중지되나요?',
            a: '사업마다 다릅니다. 서울시 청년월세지원은 선정 이후 소득이 증가하거나 취업해도 지급이 중지되지 않는다고 안내합니다(연령·소득 기준 초과 시에도 계속 지원). 반면 국토부 청년월세는 지급기간 중 주소지·계약 변경, 주택 소유, 군복무 등의 중지 사유가 생기면 신고해야 하고, 소득·재산은 재심사·사후관리 대상이 될 수 있습니다. 각 공고문의 변동 신고 항목을 확인하세요.',
          },
          {
            q: '국민취업지원제도 구직촉진수당을 받다가 아르바이트를 시작하면?',
            a: '취업(고용형태·근로조건 불문)이나 창업(사업자등록)을 한 경우 반드시 고용센터에 신고해야 합니다. 구직촉진수당 지급주기 중 발생한 근로소득·사업소득 등도 신고 대상입니다. 신고하지 않으면 부정수급으로 환수·추가징수될 수 있습니다.',
          },
          {
            q: '지원금을 잘못 받으면 어떻게 되나요?',
            a: '거짓이나 부정한 방법으로 받은 지원금은 「보조금 관리에 관한 법률」 등에 따라 전부 또는 일부를 환수하고, 관계 법령에 따라 징역·벌금 등 처벌을 받을 수 있습니다. 스스로 중지·변경 신고를 하면 불이익을 줄일 수 있으니, 변동이 생기면 즉시 담당 기관에 알리세요.',
          },
        ]}
      />

      <div className="mb-4">
        <Link href="/" className="text-[12px] text-primary no-underline hover:underline">
          ← 홈으로
        </Link>
      </div>

      <p className="text-[12px] text-primary font-semibold mb-1">신청 후 관리 가이드</p>
      <h1 className="text-[22px] font-extrabold leading-tight mb-2">
        지원금 받은 뒤, 신고하지 않으면 환수될 수 있습니다
      </h1>
      <p className="text-[12px] text-muted mb-4">
        최종 검토 2026년 12월 23일 · 서울주거포털·복지로·고용24·금융위원회 공고 기준 · 읽는 데 6분
      </p>

      <Card>
        <div className="bg-amber-bg rounded-lg p-3 text-[12px] text-text leading-relaxed">
          <strong className="text-amber">핵심:</strong> 지원금은 선정될 때 조건을 확인하는 것으로
          끝나지 않습니다. 수령 중 주소·계약·취업·소득·군복무 같은 변동이 생기면 <strong>기관에
          신고</strong>해야 하며, 신고하지 않거나 사실과 다르게 신고하면 지원이 중지되거나 환수될 수
          있습니다. 반대로 모든 변동이 중지 사유가 되는 것은 아니므로, 사업별 기준을 구분해서 보는
          것이 중요합니다.
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">사업별 ‘변동 생기면 할 일’</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11.5px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-2 font-semibold">사업</th>
                <th className="py-2 pr-2 font-semibold">신고·변경 대상</th>
                <th className="py-2 font-semibold">어디에</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2 align-top">
              <tr>
                <td className="py-2.5 pr-2 font-bold">서울시 청년월세지원</td>
                <td className="py-2.5 pr-2">
                  서울 밖 전출, 군 입대, 월세 없는 전세로 이사, 청년수당·기초생활수급 수령 등 중지 사유 →
                  중지 신청. 이사·계약 변경 → 변경 신청. <strong>취업·소득 증가는 중지 사유가 아님</strong>
                </td>
                <td className="py-2.5">서울주거포털 / 자치구 담당 부서</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 font-bold">국토부 청년월세</td>
                <td className="py-2.5 pr-2">
                  주소지 변경, 같은 주소지라도 계약 내용 변경, 부모와 합가, 주택 소유, 군복무, 해외
                  장기체류 등 → 사유 발생일부터 15일 이내 신고. 미신고 시 지원 중지·환수 가능
                </td>
                <td className="py-2.5">주소지 관할 행정복지센터 / 지자체</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 font-bold">서울시 중개보수·이사비</td>
                <td className="py-2.5 pr-2">
                  다른 기관의 같은 항목 지원 사실이 확인되면 지원 취소·환수. 서류심사 결과는 통보일부터
                  10일 이내 이의신청·소명
                </td>
                <td className="py-2.5">청년몽땅정보통 마이페이지</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 font-bold">국민취업지원제도</td>
                <td className="py-2.5 pr-2">
                  취업(고용형태 무관)·창업(사업자등록) 시 즉시 신고, 지급주기 중 소득 발생 신고.
                  취업활동계획 이행 보고 제출
                </td>
                <td className="py-2.5">고용24 / 관할 고용센터</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 font-bold">청년미래적금</td>
                <td className="py-2.5 pr-2">
                  가입 후 소득·매출 유지 심사 없음. 단 우대형(중소기업 재직)은 만기 한 달 전까지
                  29개월 이상 재직해야 우대 인정(이직 최대 2회)
                </td>
                <td className="py-2.5">취급 은행 / 서민금융진흥원</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 font-bold">K-패스</td>
                <td className="py-2.5 pr-2">카드 재발급·분실 시 앱에 재등록. 월 15회 미만이면 그달 환급 없음</td>
                <td className="py-2.5">K-패스 앱 / 카드사</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-muted mt-2 leading-relaxed">
          * 2026년 공고·기관 안내 기준입니다. 사업 연도·지자체에 따라 신고 기한과 중지 사유가 다를 수
          있으므로 수령 중인 사업의 공고문과 담당 기관 안내를 우선 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">상황별 체크리스트</h2>
        <div className="space-y-3">
          {[
            {
              t: '이사했을 때',
              d: '전입신고(14일 이내) → 임대차계약 변경·확정일자 → 지원금 변경 신청. 월세 지원은 새 주소지 기준으로 다시 심사·계속 지급 여부가 결정됩니다. 서울 밖으로 나가면 서울시 사업은 중지 대상입니다.',
            },
            {
              t: '취업·아르바이트를 시작했을 때',
              d: '국민취업지원제도 참여 중이라면 즉시 신고하고 수당 지급이 조정됩니다. 서울시 청년월세는 취업해도 계속 지원되지만, 서울시 청년수당은 취업 시 잔여 수당의 일부를 취업성공금으로 지급하는 방식이므로 참여 기관에 문의하세요.',
            },
            {
              t: '소득이 늘었을 때',
              d: '월세 지원은 선정 후 소득이 늘어도 유지되는 경우가 많지만, 사후관리·재심사에서 소득 기준 초과가 확인되면 중지·환수될 수 있습니다. 공고문의 ‘선정 후 소득 변동’ 조항을 확인하세요.',
            },
            {
              t: '군에 입대했을 때',
              d: '월세 지원은 중지 신청 대상입니다. 중지 사유가 발생한 달까지 지급하고 이후 중지되며, 잔여 기간은 복귀 후 재신청·재심사를 거칠 수 있습니다.',
            },
            {
              t: '다른 지원금을 받게 됐을 때',
              d: '같은 기간 중복이 제한되는 사업이 있으면 한쪽을 중지·반납해야 합니다. 국토부·서울시·자치구 월세 지원끼리, 국민취업지원제도와 서울시 청년수당끼리 중복이 제한됩니다.',
            },
          ].map((item) => (
            <div key={item.t} className="rounded-lg bg-[#F7F8FA] p-3">
              <p className="text-[12.5px] font-bold text-text mb-1">{item.t}</p>
              <p className="text-[12px] text-muted leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-extrabold mb-3 text-text">신고 전후로 해두면 좋은 것</h2>
        <ol className="text-[12.5px] text-text leading-relaxed space-y-2 list-decimal pl-4 mb-3">
          <li>선정 통지서·공고문을 PDF로 저장해 두고, 신고 기한과 담당 부서 연락처를 메모합니다.</li>
          <li>변동이 생기면 전화로 담당 부서에 먼저 확인하고, 요구 서류(변경신청서·계약서·주민등록초본 등)를 준비합니다.</li>
          <li>신고한 날짜와 담당자 이름을 기록해 둡니다.</li>
          <li>신고가 누락된 게 보이면 스스로 정정 신고해 환수 범위를 줄입니다.</li>
        </ol>
        <div className="bg-primary-bg rounded-lg p-3 text-[12px] text-text leading-relaxed">
          <strong className="text-primary">부정수급 기준:</strong> 거짓·부정한 방법으로 받거나, 지급
          목적과 다른 용도로 쓰거나, 변동사항을 숨긴 경우 「보조금 관리에 관한 법률」 등에 따라 환수와
          징역·벌금 등 처벌을 받을 수 있습니다.
        </div>
      </Card>

      <div className="mt-3 space-y-2">
        <Link href="/guide/housing-compare-2026" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">2026~2027 청년 주거지원 비교표</span>
        </Link>
        <Link href="/guide/checklist" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">정책 신청 서류 준비 가이드</span>
        </Link>
        <Link href="/" className="block bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 no-underline">
          <span className="text-[13px] font-bold text-text">내 조건에 맞는 정책 확인하기</span>
        </Link>
      </div>

      <div className="mt-4 p-3 bg-green-bg rounded-xl text-[11px] text-muted leading-relaxed">
        출처:{' '}
        <a href="https://housing.seoul.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">서울주거포털 FAQ</a>
        {' · '}
        <a href="https://www.bokjiro.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">복지로(2026 청년월세 지원)</a>
        {' · '}
        <a href="https://www.work24.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">고용24 국민취업지원제도</a>
        {' · '}
        <a href="https://www.fsc.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">금융위원회 청년미래적금 안내</a>
        <br />
        이 글은 공개된 공고문·기관 안내를 요약한 참고 정보입니다. 개별 지원금의 신고 의무와 환수 여부는
        담당 기관의 판단을 따릅니다.
      </div>
    </>
  );
}
