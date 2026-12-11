'use client';

import { useCallback, useState } from 'react';
import PolicyCompare from '@/components/PolicyCompare';
import type { PolicyLight } from '@/lib/types';
import { useSyncExternalStore } from 'react';
import { clearCompare, removeCompare } from '@/lib/compare';
import { useCompare } from '@/lib/useCompare';

/** 쿠키 안내 바가 떠 있으면 그 위로 올라간다(둘 다 화면 아래에 붙어서 겹친다). */
const CONSENT_EVENT = 'cookie-consent-change';

function subscribeConsent(onChange: () => void): () => void {
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

function readConsent(): string {
  try {
    return localStorage.getItem('cookie-consent') ?? '';
  } catch {
    return 'accepted';
  }
}

/**
 * 화면 아래에 붙는 비교함 바와 비교 표.
 * 레이아웃에 한 번만 두어서 목록·상세·매칭 결과 어디서 담아도 같은 바가 뜬다.
 * 정책 내용은 비교를 열 때 서버에서 id로 받아 온다(카드마다 무거운 값을 들고 다니지 않는다).
 */
export default function CompareTray() {
  const { items } = useCompare();
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => 'accepted');
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState<PolicyLight[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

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

  if (items.length === 0) return null;

  return (
    <>
      <div
        className={`fixed left-0 right-0 z-40 bg-surface border-t border-line shadow-[0_-4px_16px_rgba(0,0,0,0.06)] ${
          consent === 'accepted' ? 'bottom-0' : 'bottom-[68px]'
        }`}
      >
        <div className="max-w-[680px] lg:max-w-[820px] mx-auto px-5 py-3 pb-[max(12px,env(safe-area-inset-bottom))] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[12.5px] font-bold text-text">
              비교함 {items.length}개 <span className="font-normal text-muted">/ 최대 3개</span>
            </p>
            <p className="text-[11px] text-muted truncate mt-0.5">
              {items.map((item) => item.name).join(' · ')}
            </p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={() => {
                clearCompare();
                setOpen(false);
              }}
              className="px-3 py-2 text-[12px] font-semibold text-muted border border-line rounded-lg hover:text-text transition-colors"
            >
              비우기
            </button>
            <button
              type="button"
              onClick={openCompare}
              disabled={items.length < 2}
              className={`px-4 py-2 text-[12px] font-bold rounded-lg transition-colors ${
                items.length >= 2
                  ? 'bg-primary text-white hover:bg-primary-d'
                  : 'bg-line text-muted cursor-not-allowed'
              }`}
            >
              {items.length < 2 ? '한 개 더 담기' : '나란히 비교'}
            </button>
          </div>
        </div>
      </div>

      {open && items.length >= 2 && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center">
          <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-line">
              <h2 className="text-[15px] font-extrabold text-text">
                나란히 비교 <span className="text-primary">{details.length}건</span>
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[13px] text-muted hover:text-text transition-colors"
              >
                닫기
              </button>
            </div>

            <div className="flex-1 overflow-auto">
              {loading && (
                <p className="text-center text-[12.5px] text-muted py-10">비교할 내용을 불러오는 중…</p>
              )}
              {!loading && failed && (
                <div className="text-center py-10">
                  <p className="text-[13px] text-muted mb-2">비교 내용을 불러오지 못했습니다.</p>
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
