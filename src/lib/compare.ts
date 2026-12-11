/**
 * 정책 비교함(localStorage).
 *
 * 목록·마감 목록·상세 어디에서 담아도 같은 비교함을 쓰고, 페이지를 옮겨 다녀도
 * 담아 둔 정책이 남는다. 실제 정책 내용은 비교를 열 때 서버(/api/policies?ids=)에서
 * 받아 오므로 저장하는 값은 id와 이름뿐이다.
 */

const KEY = 'youth-policy-compare';

export const COMPARE_EVENT = 'youth-policy:compare';
export const COMPARE_MAX = 3;

export interface CompareItem {
  id: string;
  name: string;
}

/** 저장된 원문 문자열. useSyncExternalStore 스냅샷으로 그대로 쓴다. */
export function readCompareRaw(): string {
  try {
    return localStorage.getItem(KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

export function parseCompare(raw: string): CompareItem[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((x): x is CompareItem => {
        if (!x || typeof x !== 'object') return false;
        const item = x as Record<string, unknown>;
        return typeof item.id === 'string' && typeof item.name === 'string';
      })
      .slice(0, COMPARE_MAX);
  } catch {
    return [];
  }
}

export function subscribeCompare(onChange: () => void): () => void {
  window.addEventListener(COMPARE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(COMPARE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

function write(items: CompareItem[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(items.slice(0, COMPARE_MAX)));
  } catch {
    // 저장이 막힌 브라우저에서는 이번 화면에만 반영된다.
  }
  window.dispatchEvent(new Event(COMPARE_EVENT));
}

/** 담기/빼기. 이미 3개면 담지 않고 'full'을 돌려준다. */
export function toggleCompare(item: CompareItem): 'added' | 'removed' | 'full' {
  const current = parseCompare(readCompareRaw());
  if (current.some((x) => x.id === item.id)) {
    write(current.filter((x) => x.id !== item.id));
    return 'removed';
  }
  if (current.length >= COMPARE_MAX) return 'full';
  write([...current, item]);
  return 'added';
}

export function removeCompare(id: string): void {
  write(parseCompare(readCompareRaw()).filter((x) => x.id !== id));
}

export function clearCompare(): void {
  write([]);
}
