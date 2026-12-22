import type { Metadata } from 'next';
import Card from '@/components/Card';

export const metadata: Metadata = {
  title: '개인정보처리방침',
  description:
    '모든 지원금이 어떤 정보를 받고 얼마나 보관하는지, 조건 입력값이 어디로 가는지, 쿠키와 제3자 서비스를 어떻게 쓰는지 정리한 문서입니다.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: '개인정보처리방침 | 모든 지원금',
    description:
      '모든 지원금이 어떤 정보를 받고 얼마나 보관하는지, 조건 입력값이 어디로 가는지, 쿠키와 제3자 서비스를 어떻게 쓰는지 정리한 문서입니다.',
    url: 'https://youth.moduncalc.com/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <h1 className="text-2xl font-extrabold mb-1">개인정보처리방침</h1>
      <p className="text-sm text-muted mb-5">Privacy Policy · 최종 검토: 2026년 12월 23일</p>

      <Card>
        <h2 className="text-lg font-bold mb-3">1. 수집하는 정보와 이용 목적</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          모든 지원금(이하 &ldquo;서비스&rdquo;)은 <strong>회원가입과 로그인이
          없으며</strong>, 이름·전화번호·이메일·주민등록번호처럼 본인을 식별하는
          정보를 입력받지 않습니다.
        </p>
        <ul className="text-sm text-text leading-relaxed space-y-2 list-disc pl-4 mb-3">
          <li>
            <strong>매칭 조건</strong>(출생연도, 거주 지역, 취업 상태, 소득 구간,
            관심 분야) — 정책을 추려 보여주는 목적으로만 씁니다. 입력값은 이용자
            브라우저의 localStorage에 저장되고, 목록 조회·건수 계산을 할 때
            쿼리 문자열로 서버 API(<code>/api/policies</code>,{' '}
            <code>/api/my-condition</code>, <code>/api/match</code>)에 전달됩니다.
            서버는 그 값을 <strong>데이터베이스에 저장하지 않으며</strong>, 응답을
            만든 뒤 남기지 않습니다.
          </li>
          <li>
            <strong>자동 생성 정보</strong> — 서비스 운영 과정에서 접속 IP, 브라우저
            종류, 접속 시각, 요청 주소가 호스팅 사업자(Vercel)의 서버 로그에 남을 수
            있습니다. 보안·장애 대응 목적으로만 쓰며 별도로 보관·분석하지 않습니다.
          </li>
          <li>
            <strong>오류 제보·문의</strong> — 이메일로 보내주신 내용은 답신과 내용
            수정 목적으로만 확인합니다.
          </li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">2. 쿠키·저장소와 제3자 서비스</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          이 서비스는 자체 쿠키를 사용하지 않습니다. 브라우저 localStorage에 저장한
          조건·쿠키 동의 여부·비교함 항목은 브라우저 데이터를 지우면 함께 사라집니다.
          다음 제3자 서비스는 쿠키나 유사 기술을 사용할 수 있습니다.
        </p>
        <ul className="text-sm text-text leading-relaxed space-y-2 list-disc pl-4 mb-3">
          <li>
            <strong>Google 애드센스(AdSense)</strong> — 광고 게재를 위해 쿠키를
            사용할 수 있습니다. Google을 포함한 제3자 광고 사업자는 쿠키로 이용자의
            이 사이트·다른 사이트 방문 기록을 활용해 광고를 표시할 수 있습니다.
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline ml-1"
            >
              Google 광고 설정
            </a>
            에서 맞춤 광고를 끌 수 있고, 자세한 내용은{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              Google의 파트너 사이트 정보 수집 안내
            </a>
            에서 확인할 수 있습니다.
          </li>
          <li>
            <strong>Google 애널리틱스(GA4)</strong> — 방문 통계(페이지 조회, 유입
            경로) 분석에 사용하며, IP 주소는 익명 처리됩니다.
          </li>
          <li>
            <strong>Vercel</strong> — 사이트 호스팅과 서버 로그 처리.
          </li>
        </ul>
        <p className="text-sm text-text leading-relaxed">
          브라우저 설정에서 쿠키 저장을 거부할 수 있으며, 이 경우 일부 기능(비교함
          유지 등)이 제한될 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">3. 보관 기간과 파기</h2>
        <p className="text-sm text-text leading-relaxed">
          브라우저에 저장된 조건·비교함·동의 여부는 이용자가 직접 지울 때까지
          남습니다. 서버 데이터베이스에는 이용자별 정보를 저장하지 않으므로 별도의
          회원 탈퇴·파기 절차가 없습니다. 이메일 문의 내용은 답신 후 필요 이상으로
          보관하지 않습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">4. 이용자의 권리</h2>
        <ul className="text-sm text-text leading-relaxed space-y-2 list-disc pl-4">
          <li>브라우저 설정에서 저장된 조건·비교함·쿠키를 언제든 삭제할 수 있습니다.</li>
          <li>Google 맞춤 광고는 위 Google 광고 설정 링크에서 해제할 수 있습니다.</li>
          <li>
            문의·열람·삭제 요청:{' '}
            <a href="mailto:zxcv0888@naver.com" className="text-primary no-underline hover:underline">
              zxcv0888@naver.com
            </a>
          </li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">5. 개인정보 보호 책임자</h2>
        <p className="text-sm text-text leading-relaxed">
          성명: 김태양
          <br />
          이메일:{' '}
          <a href="mailto:zxcv0888@naver.com" className="text-primary no-underline hover:underline">
            zxcv0888@naver.com
          </a>
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">6. 방침 변경</h2>
        <p className="text-sm text-text leading-relaxed">
          이 방침이 바뀌면 이 페이지에 최종 검토일과 함께 게시합니다.
        </p>
      </Card>
    </>
  );
}
