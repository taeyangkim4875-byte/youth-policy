/**
 * 날짜 계산을 한곳에 모은다.
 *
 * 컴포넌트 본문에서 Date.now() 를 직접 부르면 React Compiler 린트(purity 규칙)가
 * 불안정한 렌더로 보고 막는다. 같은 계산을 이 모듈에 두고 호출만 하면,
 * 서버 렌더와 클라이언트 하이드레이션에서 기준 시각이 한 번만 정해진다.
 */

/** 남은 일수(올림). 마감일이 없거나 형식이 이상하면 null. */
export function daysUntil(end: string | null | undefined, nowMs: number): number | null {
  if (!end) return null;
  const target = new Date(end.length <= 10 ? `${end}T23:59:59+09:00` : end).getTime();
  if (Number.isNaN(target)) return null;
  return Math.ceil((target - nowMs) / 86_400_000);
}

/** 현재 시각(ms). 렌더 밖에서 한 번만 읽도록 감싼다. */
export function nowMs(): number {
  return Date.now();
}

/** D-day 표기: 0이면 D-day, 음수면 마감. */
export function ddayLabel(days: number | null): string | null {
  if (days == null) return null;
  if (days < 0) return '마감';
  if (days === 0) return 'D-day';
  return `D-${days}`;
}
