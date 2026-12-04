import { SITE_META, type NextStep } from '@/lib/nextSteps';

/**
 * 결과·정책을 읽은 직후에 보여 주는 '모든 시리즈' 다음 단계 카드.
 *
 * 1분 진단 결과와 정책 상세가 같은 모양으로 이어지도록 한곳에서 그린다.
 * 사이트 배지 + 제목 + 설명 + ↗ 로, 모든 계산기·모든 체크·모든 서식이 각각
 * 무슨 일을 해 주는지 한눈에 보이게 한다.
 */
export default function SeriesNextSteps({
  steps,
  note,
}: {
  steps: NextStep[];
  note?: string;
}) {
  if (steps.length === 0) return null;

  return (
    <section
      aria-label="모든 시리즈 다음 할 일"
      className="mt-4 rounded-2xl border border-[#d8e7fd] bg-[#f5f9ff] p-3.5"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-[13px] font-extrabold text-text">다음 할 일</h3>
        <span className="text-[10px] font-bold tracking-wide text-primary-d">모든 시리즈</span>
      </div>
      <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted">
        {note ?? '계산·점검·서류 작성을 같은 운영자의 사이트에서 바로 이어서 할 수 있습니다.'}
      </p>

      <div className="mt-2 space-y-2">
        {steps.map((s) => {
          const meta = SITE_META[s.site];
          return (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-line bg-surface p-3 no-underline transition-colors hover:border-primary/50 hover:bg-primary-bg/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-primary-bg px-1.5 py-0.5 text-[10px] font-bold text-primary-d">
                  <span aria-hidden="true">{meta.icon}</span>
                  {s.site}
                </span>
                <span aria-hidden="true" className="text-[10px] text-muted">
                  ↗
                </span>
              </div>
              <p className="mt-1 text-[12.5px] font-bold leading-snug text-text">{s.title}</p>
              <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted">{s.desc}</p>
            </a>
          );
        })}
      </div>
    </section>
  );
}
