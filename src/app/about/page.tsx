import type { Metadata } from 'next';
import Card from '@/components/Card';

export const metadata: Metadata = {
  title: '왜 만들었나 — 모든 지원금 소개',
  description:
    '월세 지원을 받고 나서 왜 진작 몰랐지 싶었던 경험에서 시작했어요. 정책 숫자는 공식 공고를 먼저 보고, 기준이 바뀌면 바로 고쳐 둬요.',
  openGraph: {
    title: '왜 만들었나 — 모든 지원금 소개',
    description:
      '월세 지원을 받고 나서 왜 진작 몰랐지 싶었던 경험에서 시작했어요. 정책 숫자는 공식 공고를 먼저 보고, 기준이 바뀌면 바로 고쳐 둬요.',
    url: 'https://youth.moduncalc.com/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <h1 className="text-2xl font-extrabold mb-1">서비스 소개</h1>
      <p className="text-sm text-muted mb-5">About</p>

      <Card>
        <h2 className="text-lg font-bold mb-3">왜 만들었나요?</h2>
        <p className="text-sm text-text leading-relaxed mb-4">
          청년 정책은 해마다 새롭게 쏟아지지만, 정작 &ldquo;내가 받을 수 있는
          건지&rdquo; 확인하려면 여러 사이트를 뒤져야 합니다. 저 역시 월세
          지원, 이사비 지원, 청년도약계좌 등 여러 정책을 직접 신청하면서
          &ldquo;이걸 왜 진작 몰랐지?&rdquo; 하는 순간이 많았습니다.
        </p>
        <p className="text-sm text-text leading-relaxed mb-4">
          자격이 되는데도 존재 자체를 모르거나, 선착순 마감을 놓쳐서 혜택을
          못 받는 분들이 너무 많습니다. 그래서 출생연도·지역·취업 상태만
          입력하면 바로 &ldquo;나에게 해당되는 정책&rdquo;을 보여주는{' '}
          <strong className="text-text">모든 지원금</strong>을 만들었습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">정보를 어떻게 만들고 확인하나요?</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          가이드는 온통청년 Open API와 각 기관의 공식 공고(서울주거포털,
          서민금융진흥원, 복지로 등)를 확인한 뒤, 실제로 신청해 본 경험과 함께
          정리합니다. 숫자와 자격 기준은 공식 자료를 우선하고, 해마다 바뀌는
          기준(기준 중위소득, 납입 한도, 금리 등)은 새 고시가 나오면 바로
          수정합니다.
        </p>
        <ul className="text-sm text-text leading-relaxed space-y-2 list-disc pl-4 mb-3">
          <li>
            <strong>편집 원칙</strong> — 확인하지 못한 금액은 추정치로 밝혀 적고,
            &ldquo;공식 사이트에서 확인하세요&rdquo;라는 안내를 함께 넣습니다.
          </li>
          <li>
            <strong>검수</strong> — 정책 요건·기간·서류는 공고문과 대조해 확인하고,
            오류 제보를 받으면 사실 확인 후 해당 페이지를 수정합니다.
          </li>
          <li>
            <strong>갱신</strong> — 정책 목록은 매일 자동 갱신되며, 가이드는 제도
            변경이 있을 때마다 날짜를 표시해 업데이트합니다.
          </li>
        </ul>
        <p className="text-sm text-muted leading-relaxed">
          정보 오류를 발견하시면{' '}
          <a href="mailto:zxcv0888@naver.com" className="text-primary no-underline hover:underline">
            이메일
          </a>
          로 알려주세요. 정책명과 잘못된 부분을 함께 적어주시면 빠르게 확인하겠습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">운영자</h2>
        <p className="text-sm text-text leading-relaxed mb-2">
          <strong>김태양</strong>
        </p>
        <p className="text-sm text-text leading-relaxed mb-4">
          청년도약계좌(70만 원 × 3년), 서울시 월세 지원(월 20만 원 × 10개월),
          이사비 지원(20만 원) 등을 직접 신청·수령한 경험을 바탕으로 이
          서비스를 운영하고 있습니다.
        </p>
        <p className="text-sm text-muted leading-relaxed">
          문의:{' '}
          <a href="mailto:zxcv0888@naver.com" className="text-primary no-underline hover:underline">
            zxcv0888@naver.com
          </a>
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">데이터 출처</h2>
        <p className="text-sm text-text leading-relaxed mb-2">
          정책 데이터는{' '}
          <a
            href="https://www.youthcenter.go.kr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary no-underline hover:underline"
          >
            한국고용정보원 온통청년
          </a>
          의 Open API를 통해 수집하며, 매일 자동 갱신됩니다.
        </p>
        <p className="text-sm text-muted leading-relaxed mb-4">
          본 서비스는 정부·공공기관의 공식 서비스가 아닌{' '}
          <strong className="text-text">비공식 민간 서비스</strong>입니다.
          최종 자격 확인과 신청은 반드시 각 정책의 공식 사이트에서 해주세요.
        </p>
        <p className="text-sm text-muted leading-relaxed">
          본 사이트는 Google 애드센스 광고를 게재하며, 광고 수익은 서비스 운영비로
          사용됩니다. 광고 내용은 Google의 정책에 따라 자동으로 선택되며, 운영자가
          특정 제도를 추천하거나 대가를 받고 소개하는 내용은 없습니다. 쿠키 사용
          범위는{' '}
          <a href="/privacy" className="text-primary no-underline hover:underline">
            개인정보처리방침
          </a>
          에서 확인하실 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">함께 쓰면 좋은 서비스</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          모든 지원금은 같은 운영자가 만든 서비스입니다.
        </p>
        <ul className="text-sm text-text leading-relaxed space-y-2 list-disc pl-4">
          <li>
            <a
              href="https://moduncalc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              모든 계산기(moduncalc.com)
            </a>
            : 연봉 실수령액, 적금 이자, 대출 이자 계산
          </li>
          <li>
            <a
              href="https://check.moduncalc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              모든 체크(check.moduncalc.com)
            </a>
            : 신청 전에 확인할 것들을 한 번에 점검
          </li>
          <li>
            <a
              href="https://form.moduncalc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              모든 서식(form.moduncalc.com)
            </a>
            : 행정 서식·문서 양식을 무료로 내려받기
          </li>
        </ul>
      </Card>
    </>
  );
}
