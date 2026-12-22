import type { Metadata } from 'next';
import Card from '@/components/Card';

export const metadata: Metadata = {
  title: '면책조항',
  description:
    '정책 정보는 공고를 옮겨 적은 것이라 바뀔 수 있어요. 어디까지 책임지고 어디부터 원문을 봐야 하는지 밝혀 둡니다.',
  alternates: { canonical: '/disclaimer' },
  openGraph: {
    title: '면책 안내',
    description:
      '정책 정보는 공고를 옮겨 적은 것이라 바뀔 수 있어요. 어디까지 책임지고 어디부터 원문을 봐야 하는지 밝혀 둡니다.',
    url: 'https://youth.moduncalc.com/disclaimer',
  },
};

export default function DisclaimerPage() {
  return (
    <>
      <h1 className="text-2xl font-extrabold mb-1">면책조항</h1>
      <p className="text-sm text-muted mb-5">Disclaimer · 최종 검토: 2026년 12월 23일</p>

      <Card>
        <h2 className="text-lg font-bold mb-3">정보의 정확성</h2>
        <p className="text-sm text-text leading-relaxed">
          본 서비스(모든 지원금)에서 제공하는 청년 정책 매칭 결과 및 정책 상세 정보는{' '}
          <strong>참고 목적</strong>으로만 제공됩니다. 정책 데이터는
          한국고용정보원 온통청년 Open API를 기반으로 수집·가공되며, 수집
          시점과 실제 정책 사이에 차이가 있을 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">비공식 서비스</h2>
        <p className="text-sm text-text leading-relaxed">
          본 서비스는 대한민국 정부, 지방자치단체, 한국고용정보원 등
          어떠한 공공기관과도 제휴·위탁 관계에 있지 않은{' '}
          <strong>비공식 민간 서비스</strong>입니다. 정부 서비스로
          오인하지 않도록 주의해주세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">최종 확인 의무</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          매칭 결과에 표시된 정책이라도, 실제 신청 자격·서류·기간 등은
          반드시 해당 정책의 <strong>공식 사이트 또는 주관 기관</strong>에서
          최종 확인하신 후 신청하시기 바랍니다.
        </p>
        <p className="text-sm text-text leading-relaxed">
          매칭 결과를 신뢰하여 발생하는 불이익(신청 자격 미달, 마감 경과,
          서류 미비 등)에 대해 운영자는 책임을 지지 않습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">AI 가공 안내</h2>
        <p className="text-sm text-text leading-relaxed">
          정책의 자격요건은 자연어 형태로 제공되어, AI(대규모 언어 모델)를
          활용하여 구조화된 매칭 조건으로 변환합니다. 이 과정에서 해석
          오류가 발생할 수 있으며, 변환 결과가 불확실한 항목에는 별도
          표시를 합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">데이터 갱신과 오류</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          정책 목록은 한국고용정보원 온통청년 Open API를 매일 새벽에 수집해
          반영합니다. 기관이 공고를 수정하거나 조기 마감한 경우, 이 사이트의
          데이터가 실제와 다를 수 있습니다. 금액·자격·기간은 반드시 신청 기관의
          공식 공고문을 기준으로 확인해 주세요.
        </p>
        <p className="text-sm text-text leading-relaxed">
          오류를 발견하셨다면 정책명과 확인하신 공식 자료를{' '}
          <a href="/contact" className="text-primary no-underline hover:underline">문의 페이지</a>로
          알려주세요. 원문 대조 후 수정하고, 글의 검토일을 갱신합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">지원금 신청·수령 관련 안내</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          본 사이트는 지원금 신청을 대행하거나 자격을 확정하지 않습니다. 신청·선정·
          지급 여부는 각 기관의 심사로 정해지며, 운영자는 그 결과에 관여하지
          않습니다.
        </p>
        <p className="text-sm text-text leading-relaxed">
          같은 기간에 유사한 지원금을 중복 신청하거나 소득·거주 변동을 신고하지 않아
          지원이 중지·환수될 수 있습니다. 신청 전 공고문의 중복 수혜 제한과 변동
          신고 의무를 확인해 주세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">외부 링크</h2>
        <p className="text-sm text-text leading-relaxed">
          각 정책의 공식 신청 사이트로 연결되는 링크는 참고용입니다. 외부 사이트의
          내용·이용 조건·개인정보 처리에는 운영자가 책임을 지지 않습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">출처 표기</h2>
        <p className="text-sm text-text leading-relaxed">
          정책 데이터 출처:{' '}
          <a
            href="https://www.youthcenter.go.kr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary no-underline hover:underline"
          >
            한국고용정보원 온통청년(youthcenter.go.kr)
          </a>
        </p>
      </Card>
    </>
  );
}
