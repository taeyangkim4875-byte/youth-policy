import Link from 'next/link';

/** 같은 운영자의 '모든 시리즈' 사이트. 새 사이트를 열면 세 곳 모두에 추가할 것. */
const SERIES = [
  {
    key: 'calc',
    name: '모든 계산기',
    tagline: '연봉·적금·대출·세금 계산',
    href: 'https://moduncalc.com',
  },
  {
    key: 'check',
    name: '모든 체크',
    tagline: '놓치기 쉬운 절차 점검',
    href: 'https://check.moduncalc.com',
  },
  {
    key: 'youth',
    name: '모든 지원금',
    tagline: '청년 지원금·정책 매칭',
    href: 'https://youth.moduncalc.com',
  },
  {
    key: 'form',
    name: '모든 서식',
    tagline: '행정 서식·문서 양식',
    href: 'https://form.moduncalc.com',
  },
  {
    key: 'etf',
    name: '모든 ETF',
    tagline: '레버리지 ETF 주말 예상가',
    href: 'https://etf.moduncalc.com',
  },
] as const;

function SeriesNav() {
  return (
    <nav aria-label="모든 시리즈" className="text-left mb-5">
      <p className="m-0 mb-2 text-[11px] font-bold tracking-wide text-muted">모든 시리즈</p>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-5">
        {SERIES.map((s) => {
          const current = s.key === 'youth';
          const inner = (
            <>
              <span className="flex items-center gap-1.5">
                <span className="text-[12.5px] font-extrabold text-text">{s.name}</span>
                {current ? (
                  <span className="rounded px-1 py-0.5 text-[9px] font-bold text-primary-d bg-primary-bg">
                    현재
                  </span>
                ) : (
                  <span aria-hidden="true" className="text-[10px] text-muted">
                    ↗
                  </span>
                )}
              </span>
              <span className="mt-0.5 block text-[11px] text-muted">{s.tagline}</span>
            </>
          );

          return current ? (
            <div key={s.key} className="rounded-xl border border-primary bg-primary-bg px-3 py-2">
              {inner}
            </div>
          ) : (
            <a
              key={s.key}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-line px-3 py-2 no-underline transition-colors hover:border-primary hover:bg-primary-bg"
            >
              {inner}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="max-w-[680px] lg:max-w-[820px] mx-auto px-5 py-6 text-[11px] text-muted leading-relaxed">
        <SeriesNav />

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2">
          <Link href="/" className="text-[12px] font-extrabold text-text no-underline">
            모든 지원금
          </Link>
          <span className="text-muted">청년 지원금·정책 매칭</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2">
          <Link href="/about" className="hover:text-text no-underline text-muted">소개</Link>
          <Link href="/terms" className="hover:text-text no-underline text-muted">이용약관</Link>
          <Link href="/privacy" className="hover:text-text no-underline text-muted">개인정보처리방침</Link>
          <Link href="/disclaimer" className="hover:text-text no-underline text-muted">면책조항</Link>
          <Link href="/contact" className="hover:text-text no-underline text-muted">문의</Link>
        </div>
        <p className="mb-0.5">
          출처:{' '}
          <a href="https://www.youthcenter.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary no-underline hover:underline">
            한국고용정보원 온통청년
          </a>
          {' · '}비공식 민간 서비스
        </p>
        <p>&copy; 2026 김태양 · 모든 지원금(youth.moduncalc.com)</p>
      </div>
    </footer>
  );
}
