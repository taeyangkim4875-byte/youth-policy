'use client';

import { useMemo, useSyncExternalStore } from 'react';
import {
  COMPARE_MAX,
  parseCompare,
  readCompareRaw,
  subscribeCompare,
  type CompareItem,
} from './compare';

const SERVER_SNAPSHOT = '[]';

/**
 * 비교함 상태 훅. 저장값은 브라우저에만 있어서 서버 렌더에서는 빈 비교함으로 그린다.
 */
export function useCompare() {
  const raw = useSyncExternalStore(subscribeCompare, readCompareRaw, () => SERVER_SNAPSHOT);
  const items = useMemo(() => parseCompare(raw), [raw]);
  return {
    items,
    ids: items.map((item: CompareItem) => item.id),
    isFull: items.length >= COMPARE_MAX,
  };
}
