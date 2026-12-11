'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import PolicyCompare from '@/components/PolicyCompare';
import type { PolicyLight } from '@/lib/types';
import { clearCompare, removeCompare } from '@/lib/compare';
import { useCompare } from '@/lib/useCompare';

/**
 * 화면 아래에 붙는 비교함 바와 비교 표.
 * 레이아웃에 한 번만 두어서 목록·상세·매칭 결과 어디서 담아도 같은 바가 뜬다.
 * 정책 내용은 비교를 열 때 서버에서 id로 받아 온다(카드마다 무거운 값을 들고 다니지 않는다).
 *
 * 쿠키 안내 바와 푸터 사이에 끼지 않도록, 바의 높이를 CSS 변수(--compare-h)로
 * 알려 본문 아래 여백을 확보하고, 쿠키 바 높이(--cookie-bar-h)만큼 위로 올린다.
 */

function useBodyBarOffset(itemsCount: number) {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (itemsCount === 0) {
      root.style.removeProperty('--compare-h');
      return;
    }
    const el = barRef.current;
    if (!el) return;
    const apply = () => root.style.setProperty('--compare-h', `${el.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--compare-h');
    };
  }, [itemsCount]);

  return barRef;
}

export default function CompareTray() {
  const { items } = useCompare();
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState<PolicyLight[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const barRef = useBodyBarOffset(items.length);

  const loadDetails = useCallback(async (ids: string[]) => {
    if (ids.length < 2) return;
    setLoading(true);
    setFailed(false);
    try {
      const res = await fetch(`/api/policies?ids=${encodeURIComponent(ids.join(','))}`);
      if (!res.ok) throw new Error('compare failed');
      const data = (await res.json()) as { items: PolicyLight[] };
      setDetails(data.items ?? []);
    } catch {
      setFailed(true);
      setDetails([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const openCompare = () => {
    setOpen(true);
    void loadDetails(items.map((item) => item.id));
  };

  /** 비교 표에서 한 건을 빼면 남은 건으로 표를 다시 받는다. 두 건 미만이면 창을 닫는다. */
  const removeFromCompare = (id: string) => {
    const next = items.filter((item) => item.id !== id);
    removeCompare(id);
    if (next.length < 2) {
      setOpen(false);
      return;
    }
    void loadDetails(next.map((item) => item.id));
  };

  // 모달이 열린 동안 배경 스크롤을 잠그고, Esc 로 닫는다.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (items.length === 0) return null;

  return (
    <>
      <div
        ref={barRef}
        style={{ bottom: 'var(--cookie-bar-h, 0px)' }}
        className="fixed left-0 right-0 z-40 border-t border-line bg-surface shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
      >
        <div className="mx-auto flex max-w-[680px] items-center gap-2 px-4 py-2.5 pb-[max(10px,env(safe-area-inset-bottom))] lg:max-w-[820px]">
          <div className="min-w-0 flex-1">
            <p className="flex items-baseline gap-1 text-[12px] font-bold text-text">
              비교함
              <span className="tnum text-primary">{items.length}</span>
              <span className="text-[10.5px] font-normal text-muted">/ 3</span>
            </p>
            <p className="mt-0.5 truncate text-[10.5px] text-muted">
              {items.map((item) => item.name).join(' · ')}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                clearCompare();
                setOpen(false);
              }}
              aria-label="비교함 비우기"
              title="비교함 비우기"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line text-[13px] text-muted transition-colors hover:text-text"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={openCompare}
              disabled={items.length < 2}
              className={`h-9 min-w-[92px] rounded-lg px-3 text-[12px] font-bold transition-colors ${
                items.length >= 2
                  ? 'bg-primary text-white hover:bg-primary-d'
                  : 'bg-line text-muted'
              }`}
            >
              {items.length < 2 ? '1개 더 담기' : '비교하기'}
            </button>
          </div>
        </div>
      </div>

      {open && items.length >= 2 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="정책 나란히 비교"
          className="fixed inset-0 z-[400] flex items-end justify-center bg-black/50 sm:items-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white sm:rounded-2xl">
            <div className="shrink-0 border-b border-line px-4 pb-2.5 pt-2">
              <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-line sm:hidden" aria-hidden />
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[15px] font-extrabold text-text">
                  나란히 비교{' '}
                  <span className="tnum text-primary">{details.length || items.length}</span>건
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold text-muted transition-colors hover:bg-line2 hover:text-text"
                >
                  닫기
                </button>
              </div>
              <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted">
                정책마다 같은 항목을 같은 순서로 보여 줍니다. 빼기를 누르면 그 정책만 빠집니다.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">
              {loading && (
                <div className="space-y-2 px-3 py-4" aria-live="polite">
                  {items.map((item) => (
                    <div key={item.id} className="h-24 animate-pulse rounded-xl bg-line2" />
                  ))}
                  <p className="text-center text-[12px] text-muted">비교할 내용을 불러오는 중…</p>
                </div>
              )}
              {!loading && failed && (
                <div className="py-10 text-center">
                  <p className="mb-2 text-[13px] text-muted">비교 내용을 불러오지 못했습니다.</p>
                  <button
                    type="button"
                    onClick={() => void loadDetails(items.map((item) => item.id))}
                    className="text-[12px] font-semibold text-primary underline underline-offset-2"
                  >
                    다시 시도
                  </button>
                </div>
              )}
              {!loading && !failed && details.length > 0 && (
                <PolicyCompare policies={details} onRemove={removeFromCompare} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
