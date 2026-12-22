import type { Metadata } from 'next';
import Card from '@/components/Card';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '문의',
  description:
    '정책 정보가 틀렸다거나, 이 기능이 있으면 좋겠다 싶으시면 메일 주세요. 운영자 김태양이 직접 읽고 2~3일 안에 답장드려요.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: '문의 — 모든 지원금',
    description:
      '정책 정보가 틀렸다거나, 이 기능이 있으면 좋겠다 싶으시면 메일 주세요. 운영자 김태양이 직접 읽고 2~3일 안에 답장드려요.',
    url: 'https://youth.moduncalc.com/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <h1 className="text-2xl font-extrabold mb-1">문의</h1>
      <p className="text-sm text-muted mb-5">Contact</p>

      <Card>
        <h2 className="text-lg font-bold mb-3">연락처</h2>
        <p className="text-sm text-text leading-relaxed mb-4">
          서비스 이용 중 궁금한 점, 정책 정보 오류 제보, 기능 제안 등은 아래
          이메일로 보내주세요. 운영자가 직접 확인하고 답변드립니다.
        </p>
        <div className="bg-primary-bg rounded-xl p-4 text-center">
          <a
            href="mailto:zxcv0888@naver.com"
            className="text-lg font-bold text-primary-d no-underline hover:underline"
          >
            zxcv0888@naver.com
          </a>
        </div>
        <p className="text-[12px] text-muted leading-relaxed mt-3">
          영업일 기준 보통 2~3일 안에 답변드립니다. 정책 정보 오류 제보는
          온통청년 원문과 해당 기관 공고문을 대조해 확인한 뒤 반영하며, 수정한
          내용은 해당 정책·가이드 페이지에 바로 반영하고 검토일을 갱신합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">이런 내용을 보내주시면 됩니다</h2>
        <ul className="text-sm text-text leading-relaxed space-y-2 list-disc pl-4">
          <li>
            <strong>정책 정보 오류 제보</strong> — 정책명, 잘못된 부분(금액·자격
            요건·신청 기간 등), 확인하신 공식 공고 링크를 함께 보내주시면 대조 후
            수정하겠습니다. 공고 원문이 맞으면 그 근거를 함께 답신드립니다.
          </li>
          <li>
            <strong>다루었으면 하는 정책 제안</strong> — 거주 지역과 상황(취준생,
            사회초년생, 신혼부부 등)을 함께 적어주시면 우선순위를 정하는 데
            도움이 됩니다.
          </li>
          <li>
            <strong>서비스 이용 불편</strong> — 화면이 보이지 않거나 매칭 결과가
            이상한 경우, 사용하신 브라우저와 기기 종류를 알려주세요.
          </li>
          <li>
            <strong>광고·제휴 문의</strong> — 광고 게재나 콘텐츠 제휴 관련 문의도
            같은 이메일로 받고 있습니다.
          </li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">참고 사항</h2>
        <ul className="text-sm text-text leading-relaxed space-y-2 list-disc pl-4">
          <li>
            정책의 세부 자격요건이나 신청 절차는 각 정책의 공식 사이트 또는
            주관 기관에 직접 문의해주세요. 개별 신청 결과나 심사 진행 상황은
            본 서비스에서 확인할 수 없습니다.
          </li>
          <li>
            본 서비스는 정부·공공기관의 공식 서비스가 아닌 비공식 민간
            서비스입니다. 정보는 참고용으로만 활용해주세요.
          </li>
          <li>
            운영자: <strong>김태양</strong> · 개인정보 보호 책임자: 김태양
          </li>
        </ul>
        <p className="text-[12px] text-muted leading-relaxed mt-3">
          개인정보 처리 기준은{' '}
          <Link href="/privacy" className="text-primary no-underline hover:underline">
            개인정보처리방침
          </Link>
          에서, 정보 제공 범위와 한계는{' '}
          <Link href="/disclaimer" className="text-primary no-underline hover:underline">
            면책조항
          </Link>
          에서 확인하실 수 있습니다.
        </p>
      </Card>
    </>
  );
}
