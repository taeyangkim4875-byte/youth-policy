'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  EMPTY_CONDITION_SNAPSHOT,
  RUN_MATCH_EVENT,
  conditionToQuery,
  describeCondition,
  dismissBanner,
  getConditionSnapshot,
  readBannerState,
  subscribeCondition,
} from '@/lib/savedCondition';

interface Counts {
  total: number;
  week: number;
}

/**
 * 다시 방문했을 때 상단에 뜨는 '저장한 내 조건' 안내.
 * 조건을 저장한 사람에게만 보이고, 누르면 바로 그 조건으로 걸러 준다.
 */
export default function SavedConditionBanner({
  context,
}: {
  context: 'home' | 'list' | 'deadline';
}) {
  const snapshot = useSyncExternalStore(
    subscribeCondition,
    getConditionSnapshot,
    () => EMPTY_CONDITION_SNAPSHOT
  );
  const condition = useMemo(() => readBannerState(snapshot), [snapshot]);
  // 조건(savedAt)마다 마지막 요청 결과를 따로 가진다. 조건이 바뀌면 예전 건수는 쓰지 않고,
  // 요청이 실패해도 '세는 중'에서 멈추지 않고 실패 문구를 보여 준다.
  const [result, setResult] = useState<{ key: string; counts: Counts | null; failed: boolean } | null>(null);
  const conditionKey = condition?.savedAt ?? '';
  const currentResult = result && result.key === conditionKey ? result : null;
  const counts = currentResult?.counts ?? null;
  const countFailed = currentResult?.failed ?? false;

  useEffect(() => {
    if (!condition) return;
    const key = condition.savedAt;
    let alive = true;
    fetch(`/api/my-condition?${conditionToQuery(condition)}`)
      .then((res) => (res.ok ? (res.json() as Promise<Counts>) : Promise.reject(new Error(String(res.status)))))
      .then((data) => {
        if (alive) setResult({ key, counts: { total: data.total, week: data.week }, failed: false });
      })
      .catch(() => {
        if (alive) setResult({ key, counts: null, failed: true });
      });
    return () => {
      alive = false;
    };
  }, [condition]);

  if (!condition) return null;

  const close = () => dismissBanner(condition.savedAt);

  const runAgain = () => {
    window.dispatchEvent(new Event(RUN_MATCH_EVENT));
    const target = document.getElementById('match');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const primaryClass =
    'inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-primary text-white text-[12px] font-bold no-underline hover:bg-primary-d transition-colors';

  return (
    <section className="mb-4 bg-surface border border-primary/30 rounded-[var(--radius)] p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-primary">저장한 조건으로 보기</p>
          <p className="text-[13.5px] font-extrabold text-text mt-0.5 leading-snug">
            {describeCondition(condition)}
          </p>
          <p className="text-[11.5px] text-muted mt-1 leading-relaxed">
            {counts === null
              ? countFailed
                ? '맞는 지원금 건수를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.'
                : '맞는 지원금을 세는 중입니다…'
              : counts.total === 0
                ? '지금 조건에 맞는 지원금이 없습니다. 조건을 조금 넓혀 보세요.'
                : counts.week > 0
                  ? `신청 가능한 지원금 ${counts.total.toLocaleString('ko-KR')}건 · 이번 주 마감 ${counts.week}건`
                  : `신청 가능한 지원금 ${counts.total.toLocaleString('ko-KR')}건 · 이번 주 마감은 없습니다`}
          </p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="안내 닫기"
          className="shrink-0 w-6 h-6 grid place-items-center rounded-md text-muted hover:text-text text-[15px] leading-none"
        >
          ×
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-2.5">
        {context === 'home' && (
          <button type="button" onClick={runAgain} className={primaryClass}>
            내 조건으로 다시 찾기
          </button>
        )}
        {context === 'list' && (
          <Link href="/policies?mine=1" className={primaryClass}>
            내 조건만 보기
          </Link>
        )}
        {context === 'deadline' && (
          <Link href="/policies?mine=1&order=deadline" className={primaryClass}>
            마감 임박순으로 보기
          </Link>
        )}
        {context === 'home' ? (
          <Link
            href="/policies?mine=1"
            className="text-[11.5px] font-semibold text-muted no-underline hover:text-primary"
          >
            목록에서 보기
          </Link>
        ) : (
          <Link
            href="/?edit=1#match"
            className="text-[11.5px] font-semibold text-muted no-underline hover:text-primary"
          >
            조건 바꾸기
          </Link>
        )}
      </div>
    </section>
  );
}
