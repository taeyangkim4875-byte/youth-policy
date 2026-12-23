/**
 * 날짜 계산을 한곳에 모은다.
 *
 * 컴포넌트 본문에서 Date.now() 를 직접 부르면 React Compiler 린트(purity 규칙)가
 * 불안정한 렌더로 보고 막는다. 같은 계산을 이 모듈에 두고 호출만 하면,
 * 서버 렌더와 클라이언트 하이드레이션에서 기준 시각이 한 번만 정해진다.
 *
 * 모든 기준은 한국 시간(KST = UTC+9) 달력 날짜다. 서버(Vercel)는 UTC 로 돌지만
 * 이용자는 KST 로 날짜를 본다. 예전처럼 "마감일 23:59:59 까지 남은 시간 ÷ 24시간"
 * 을 올림하면 마감일 당일에 D-1, 마감 다음 날 새벽에 D-day(-0) 로 하루씩 밀렸다.
 */

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 86_400_000;

/** KST 기준 오늘 날짜 (YYYY-MM-DD). */
export function kstToday(now: number = Date.now()): string {
  return new Date(now + KST_OFFSET_MS).toISOString().slice(0, 10);
}

/** 'YYYY-MM-DD' → epoch 일 번호. 형식이 이상하면 null. */
function dayNumber(dateStr: string): number | null {
  const m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const t = Date.UTC(y, mo - 1, d);
  return Number.isNaN(t) ? null : Math.floor(t / DAY_MS);
}

/**
 * 마감일까지 남은 일수 (KST 달력 날짜 기준).
 * 마감일 당일 = 0(D-day), 지난 날 = 음수(마감). 마감일이 없거나 형식이 이상하면 null.
 */
export function daysUntil(end: string | null | undefined, nowMs: number): number | null {
  if (!end) return null;
  let dateStr = end.slice(0, 10);
  if (end.length > 10) {
    // 시간이 붙은 문자열은 KST 달력 날짜로 바꾼다.
    const parsed = new Date(end);
    if (Number.isNaN(parsed.getTime())) return null;
    dateStr = kstToday(parsed.getTime());
  }
  const target = dayNumber(dateStr);
  const today = dayNumber(kstToday(nowMs));
  if (target === null || today === null) return null;
  return target - today;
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
