import type { Metadata } from 'next';
import Card from '@/components/Card';

export const metadata: Metadata = {
  title: '소개 — 데이터 출처와 갱신 주기',
  description:
    '모든 지원금이 정책 데이터를 어디서 받아 언제 갱신하는지, 가이드를 어떤 기준으로 쓰는지, 오류를 발견했을 때 어디로 알려야 하는지 정리했습니다.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: '소개 — 데이터 출처와 갱신 주기 | 모든 지원금',
    description:
      '모든 지원금이 정책 데이터를 어디서 받아 언제 갱신하는지, 가이드를 어떤 기준으로 쓰는지, 오류를 발견했을 때 어디로 알려야 하는지 정리했습니다.',
    url: 'https://youth.moduncalc.com/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <h1 className="text-2xl font-extrabold mb-1">서비스 소개</h1>
      <p className="text-sm text-muted mb-5">About · 최종 검토 2026년 12월 23일</p>

      <Card>
        <h2 className="text-lg font-bold mb-3">왜 만들었나요?</h2>
        <p className="text-sm text-text leading-relaxed mb-3">
          청년 정책은 중앙정부와 지방자치단체, 공공기관이 각각 운영합니다. 자격이
          되는지 확인하려면 여러 사이트를 하나씩 뒤져야 하고, 같은 사업인데도 운영
          주체에 따라 기준과 신청 창구가 달라 헷갈립니다.
        </p>
        <p className="text-sm text-text leading-relaxed">
          그래서 출생연도·거주 지역·취업 상태만 입력하면 공식 공공데이터에서
          &ldquo;지금 신청할 수 있는 정책&rdquo;을 추려 보여주는{' '}
          <strong className="text-text">모든 지원금</strong>을 만들었습니다. 자격
          판단과 신청의 최종 기준은 언제나 각 기관의 공식 공고문이며, 이 사이트는
          그곳까지 가는 시간을 줄이는 안내 도구입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">정보를 어떻게 만들고 확인하나요?</h2>
        <ul className="text-sm text-text leading-relaxed space-y-2 list-disc pl-4 mb-3">
          <li>
            <strong>정책 목록</strong> — <strong>한국고용정보원 온통청년 Open API</strong>를
            통해 매일 새벽에 수집하고, 연령·지역·소득·마감일이 비어 있거나 원문이
            지나치게 짧은 항목은 별도로 표시하거나 검색 노출에서 제외합니다.
          </li>
          <li>
            <strong>가이드</strong> — 보건복지부 고시, 금융위원회·서민금융진흥원,
            국토교통부·마이홈·서울주거포털, 고용노동부, 중소벤처기업부 등 공식
            자료를 대조해 씁니다. 기준이 바뀌면 글의 검토일과 함께 고칩니다.
          </li>
          <li>
            <strong>편집 원칙</strong> — 확인하지 못한 금액·기한은 추정하지 않고
            &ldquo;공식 공고에서 확인&rdquo;으로 남깁니다. 운영자가 직접 신청해
            본 개인 경험을 사실인 것처럼 쓰지 않습니다.
          </li>
        </ul>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px] text-text">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-2 pr-3 font-semibold">구분</th>
                <th className="py-2 pr-3 font-semibold">출처</th>
                <th className="py-2 font-semibold">갱신 주기</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2">
              <tr>
                <td className="py-2 pr-3 font-semibold">정책 목록·상세</td>
                <td className="py-2 pr-3">한국고용정보원 온통청년 Open API</td>
                <td className="py-2">매일 새벽 자동 수집 (사이트 목록은 5분 메모리 캐시)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">기준 중위소득</td>
                <td className="py-2 pr-3">보건복지부 고시</td>
                <td className="py-2">매년 8월 1일 고시 시 반영</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">금융·주거 제도</td>
                <td className="py-2 pr-3">
                  금융위원회·서민금융진흥원, 국토교통부·주택도시기금·서울주거포털
                </td>
                <td className="py-2">제도 변경 공고 확인 시 수정</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">가이드 23편</td>
                <td className="py-2 pr-3">각 글에 인용한 공식 자료</td>
                <td className="py-2">각 글의 최종 검토일 표기 (이번 일괄 검토 2026-12-23)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted leading-relaxed mt-3">
          정책 데이터 특성상 실제 공고와 수집 시점 사이에 차이가 있을 수 있습니다.
          신청 전에는 반드시 각 정책의 공식 사이트에서 최신 공고를 확인해 주세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">오류를 발견하셨다면</h2>
        <ol className="text-sm text-text leading-relaxed space-y-2 list-decimal pl-4 mb-3">
          <li>
            아래 이메일로 <strong>정책명·잘못된 부분(금액, 자격, 기간 등)·확인한
            공식 자료 링크</strong>를 함께 보내 주세요.
          </li>
          <li>
            접수 후 온통청년 원문과 해당 기관 공고문을 대조해 확인합니다.
          </li>
          <li>
            확인되면 해당 정책·가이드를 수정하고, 글의 검토일을 갱신한 뒤 답신
            드립니다. 공고 원문이 맞는 경우에는 그 근거를 함께 안내합니다.
          </li>
        </ol>
        <p className="text-sm text-text leading-relaxed">
          오류 제보·문의:{' '}
          <a href="mailto:zxcv0888@naver.com" className="text-primary no-underline hover:underline">
            zxcv0888@naver.com
          </a>{' '}
          · 영업일 기준 보통 2~3일 안에 답신드립니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">운영자</h2>
        <p className="text-sm text-text leading-relaxed mb-2">
          <strong>김태양</strong> — 모든 시리즈(모든 계산기·모든 체크·모든 지원금·모든
          서식·모든 ETF)를 혼자 운영하는 개인 개발자입니다.
        </p>
        <p className="text-sm text-muted leading-relaxed">
          회원가입·로그인이 없고, 입력한 조건은 브라우저에만 저장됩니다. 문의:{' '}
          <a href="mailto:zxcv0888@naver.com" className="text-primary no-underline hover:underline">
            zxcv0888@naver.com
          </a>
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold mb-3">데이터 출처와 서비스 성격</h2>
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
        <p className="text-sm text-muted leading-relaxed mb-3">
          본 서비스는 정부·공공기관의 공식 서비스가 아닌{' '}
          <strong className="text-text">비공식 민간 서비스</strong>입니다.
          최종 자격 확인과 신청은 반드시 각 정책의 공식 사이트에서 해주세요.
        </p>
        <p className="text-sm text-muted leading-relaxed">
          이 사이트는 Google 애드센스 광고를 게재하며, 광고 수익은 서비스 운영비로
          쓰입니다. 광고 내용은 Google 정책에 따라 자동으로 선택되며, 운영자가
          특정 제도를 대가를 받고 추천하거나 소개하는 내용은 없습니다. 쿠키 사용
          범위는{' '}
          <a href="/privacy" className="text-primary no-underline hover:underline">
            개인정보처리방침
          </a>
          에서, 정보 제공 범위와 한계는{' '}
          <a href="/disclaimer" className="text-primary no-underline hover:underline">
            면책조항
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
          <li>
            <a
              href="https://etf.moduncalc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary no-underline hover:underline"
            >
              모든 ETF(etf.moduncalc.com)
            </a>
            : 레버리지 ETF 주말 예상가·평단 손익 계산
          </li>
        </ul>
      </Card>
    </>
  );
}
