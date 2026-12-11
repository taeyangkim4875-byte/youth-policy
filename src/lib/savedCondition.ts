/**
 * 저장한 조건(localStorage)을 다루는 곳.
 *
 * 조건 입력 폼, 재방문 배너, 목록의 '내 조건만 보기'가 모두 같은 값을 읽어야 해서
 * 키·모양·문구를 여기 한 곳에 둔다.
 */

const CONDITION_KEY = 'youth-policy-condition';
const DISMISS_KEY = 'youth-policy-banner-dismissed';

/** 조건을 지웠을 때 퀵매치 등에 알리는 이벤트. */
export const RESET_EVENT = 'youth-policy:reset';
/** 배너의 '내 조건으로 다시 찾기'가 입력 폼에 매칭을 시키는 이벤트. */
export const RUN_MATCH_EVENT = 'youth-policy:run-match';
/** 저장 조건이나 닫기 표시가 바뀌었을 때 구독자에게 알리는 이벤트. */
const CHANGE_EVENT = 'youth-policy:condition-change';

export interface SavedCondition {
  birthYear: number;
  sido: string;
  sigungu: string;
  employment: string;
  incomePct: number;
  education: string;
  married?: boolean;
  homeless?: boolean;
  interests?: string[];
  savedAt: string;
}

const EMPLOYMENT_LABEL: Record<string, string> = {
  '미취업': '구직 중',
  '재직': '재직 중',
  '재학': '재학 중',
  '창업': '창업 준비',
};

const SIDO_SHORT: Record<string, string> = {
  '서울특별시': '서울', '부산광역시': '부산', '대구광역시': '대구',
  '인천광역시': '인천', '광주광역시': '광주', '대전광역시': '대전',
  '울산광역시': '울산', '세종특별자치시': '세종', '경기도': '경기',
  '강원특별자치도': '강원', '충청북도': '충북', '충청남도': '충남',
  '전북특별자치도': '전북', '전라북도': '전북', '전남광주통합특별시': '전남광주',
  '전라남도': '전남', '경상북도': '경북', '경상남도': '경남',
  '제주특별자치도': '제주',
};

export function loadCondition(): SavedCondition | null {
  try {
    const raw = localStorage.getItem(CONDITION_KEY);
    if (!raw) return null;
    return parseCondition(raw);
  } catch {
    return null;
  }
}

/** 저장된 JSON 문자열을 검사해 안전한 조건으로 바꾼다. */
function parseCondition(raw: string): SavedCondition | null {
  try {
    const parsed = JSON.parse(raw) as Partial<SavedCondition>;
    if (!parsed || typeof parsed.birthYear !== 'number' || !parsed.sido) return null;
    return {
      birthYear: parsed.birthYear,
      sido: parsed.sido,
      sigungu: parsed.sigungu ?? '',
      employment: parsed.employment ?? '',
      incomePct: parsed.incomePct ?? 0,
      education: parsed.education ?? '',
      married: parsed.married,
      homeless: parsed.homeless,
      interests: Array.isArray(parsed.interests) ? parsed.interests : [],
      savedAt: parsed.savedAt ?? '',
    };
  } catch {
    return null;
  }
}

export function saveCondition(condition: SavedCondition): void {
  try {
    localStorage.setItem(CONDITION_KEY, JSON.stringify(condition));
    // 조건을 새로 저장하면 닫아 두었던 안내도 다시 보여 준다.
    localStorage.removeItem(DISMISS_KEY);
  } catch {
    // 저장이 막힌 브라우저에서는 이번 방문 동안만 기억된다.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function clearCondition(): void {
  try {
    localStorage.removeItem(CONDITION_KEY);
    localStorage.removeItem(DISMISS_KEY);
  } catch {
    // 무시
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** 같은 조건에 대해 배너를 닫아 두었는지. 조건을 다시 저장하면 다시 뜬다. */
export function isBannerDismissed(savedAt: string): boolean {
  try {
    return localStorage.getItem(DISMISS_KEY) === savedAt && savedAt !== '';
  } catch {
    return false;
  }
}

export function dismissBanner(savedAt: string): void {
  try {
    localStorage.setItem(DISMISS_KEY, savedAt);
  } catch {
    // 무시
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/* ── 배너가 쓰는 읽기 전용 스냅샷 ─────────────────────────
 * 조건과 닫기 표시를 한 문자열로 묶어 useSyncExternalStore 에 넘긴다.
 * 저장된 JSON 에는 줄바꿈이 그대로 들어가지 않으므로 \n 을 구분자로 씀다. */
export const EMPTY_CONDITION_SNAPSHOT = '\n';

export function getConditionSnapshot(): string {
  try {
    const condition = localStorage.getItem(CONDITION_KEY) ?? '';
    const dismissed = localStorage.getItem(DISMISS_KEY) ?? '';
    return `${condition}\n${dismissed}`;
  } catch {
    return EMPTY_CONDITION_SNAPSHOT;
  }
}

export function subscribeCondition(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** 스냅샷 → 배너에 필요한 값. 조건이 없거나 닫아 둔 조건이면 null 이다. */
export function readBannerState(snapshot: string): SavedCondition | null {
  const [rawCondition, dismissed] = snapshot.split('\n');
  if (!rawCondition) return null;
  const condition = parseCondition(rawCondition);
  if (!condition) return null;
  if (dismissed === condition.savedAt && condition.savedAt !== '') return null;
  return condition;
}

/** 저장한 조건을 서버 조회용 쿼리 문자열로 바꾼다. */
export function conditionToQuery(condition: SavedCondition): string {
  const qs = new URLSearchParams();
  qs.set('birthYear', String(condition.birthYear));
  qs.set('sido', condition.sido);
  if (condition.sigungu) qs.set('sigungu', condition.sigungu);
  if (condition.employment) qs.set('employment', condition.employment);
  qs.set('incomePct', String(condition.incomePct));
  if (condition.education) qs.set('education', condition.education);
  if (condition.married !== undefined) qs.set('married', condition.married ? '1' : '0');
  if (condition.homeless !== undefined) qs.set('homeless', condition.homeless ? '1' : '0');
  return qs.toString();
}

/** 배너에 한 줄로 보여 줄 조건 요약. 예: 만 30세 · 서울 · 구직 중 */
export function describeCondition(condition: SavedCondition): string {
  const age = new Date().getFullYear() - condition.birthYear;
  const region = condition.sigungu
    ? condition.sigungu
    : SIDO_SHORT[condition.sido] ?? condition.sido;
  const parts = [`만 ${age}세`, region];
  const employment = EMPLOYMENT_LABEL[condition.employment] ?? condition.employment;
  if (employment) parts.push(employment);
  return parts.join(' · ');
}

/** 조건 chip 이 '중위 60% 이하'처럼 읽히도록. */
export function incomeLabel(incomePct: number): string {
  if (!incomePct || incomePct >= 999) return '소득 조건 없음';
  return `중위 ${incomePct}% 이하`;
}
