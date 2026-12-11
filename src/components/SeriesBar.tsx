/**
 * '모든 시리즈' 상단 1줄 패밀리 바.
 *
 * 공통 헤더 바로 아래에 붙어 다른 사이트로 바로 건너갈 수 있게 한다.
 * 모바일에서 줄바꿈으로 높이가 커지지 않도록 한 줄 가로 스크롤(overflow-x-auto +
 * whitespace-nowrap)로 두고, 높이는 h-9(36px)로 고정해 첫 화면 본문을 밀어내지 않는다.
 * 현재 사이트는 이동 링크 대신 강조 칩으로 그린다.
 */
const SERIES = [
  { key: 'calc', icon: '🧮', name: '모든 계산기', href: 'https://moduncalc.com' },
  { key: 'check', icon: '✅', name: '모든 체크', href: 'https://check.moduncalc.com' },
  { key: 'youth', icon: '💰', name: '모든 지원금', href: 'https://youth.moduncalc.com' },
  { key: 'form', icon: '📝', name: '모든 서식', href: 'https://form.moduncalc.com' },
  { key: 'etf', icon: '📈', name: '모든 ETF', href: 'https://etf.moduncalc.com' },
] as const;

type SeriesKey = (typeof SERIES)[number]['key'];

export default function SeriesBar({ current = 'youth' }: { current?: SeriesKey }) {
  return (
    <nav aria-label="모든 시리즈 바로가기" className="border-b border-line bg-[#fafbfc]">
      <div className="mx-auto max-w-[680px] px-3 lg:max-w-[820px]">
        <div className="no-scrollbar flex h-9 items-center gap-1 overflow-x-auto whitespace-nowrap">
          {SERIES.map((s) => {
            const isCurrent = s.key === current;
            const label = (
              <>
                <span aria-hidden="true" className="text-[12px] leading-none">
                  {s.icon}
                </span>
                <span>{s.name}</span>
              </>
            );

            if (isCurrent) {
              return (
                <span
                  key={s.key}
                  aria-current="page"
                  className="flex h-7 flex-none items-center gap-1.5 rounded-full border border-primary/35 bg-primary-bg px-2.5 text-[11.5px] font-extrabold text-primary-d"
                >
                  {label}
                </span>
              );
            }

            return (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 flex-none items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-semibold text-muted no-underline transition-colors hover:bg-white hover:text-text"
              >
                {label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
