'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { SIDO } from '@/lib/regions';
import type { PolicyLight } from '@/lib/types';
import { SITUATIONS, type Situation } from '@/lib/quickMatch';
import PolicySwipe from '@/components/PolicySwipe';

const CONDITION_KEY = 'youth-policy-condition';

/** 자주 고르는 지역. 값은 SIDO 목록과 같게 두어야 선택 상자와 어긋나지 않는다. */
const QUICK_REGIONS = [
  { value: '서울특별시', label: '서울' },
  { value: '경기도', label: '경기' },
  { value: '인천광역시', label: '인천' },
  { value: '부산광역시', label: '부산' },
] as const;
const CONDITION_EVENT = 'youth-policy:reset';

function subscribeCondition(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CONDITION_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CONDITION_EVENT, onChange);
  };
}

function readSavedSido(): string {
  try {
    const raw = localStorage.getItem(CONDITION_KEY);
    if (!raw) return '';
    const saved = JSON.parse(raw);
    return typeof saved?.sido === 'string' ? saved.sido : '';
  } catch {
    return '';
  }
}

interface QuickResult {
  total: number;
  items: PolicyLight[];
}

export default function QuickMatch() {
  // 저장된 지역은 effect 로 state 를 덮지 않고 외부 저장소에서 바로 읽는다.
  const savedSido = useSyncExternalStore(
    subscribeCondition,
    () => readSavedSido(),
    () => ''
  );
  const [sidoState, setSido] = useState<string | null>(null);
  const sido = sidoState ?? savedSido;
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<QuickResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  // 조건 초기화 이벤트 수신
  useEffect(() => {
    const onReset = () => {
      setSido('');
      setSelected(null);
      setResult(null);
      setFailed(false);
    };
    window.addEventListener(CONDITION_EVENT, onReset);
    return () => window.removeEventListener(CONDITION_EVENT, onReset);
  }, []);

  /** 상황·지역으로 서버에 결과를 요청한다. 정책 목록 자체는 내려받지 않는다. */
  const requestMatch = async (sit: Situation, region: string) => {
    setLoading(true);
    setFailed(false);
    try {
      const params = new URLSearchParams({ situation: sit.id, sido: region });
      const res = await fetch(`/api/quick-match?${params.toString()}`);
      if (!res.ok) throw new Error('quick-match failed');
      const data = (await res.json()) as QuickResult;
      setResult({ total: data.total ?? data.items.length, items: data.items ?? [] });
    } catch {
      setResult(null);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (sit: Situation) => {
    if (selected === sit.id) {
      setSelected(null);
      setResult(null);
      setFailed(false);
      return;
    }
    setSelected(sit.id);
    void requestMatch(sit, sido);
  };

  const handleSidoChange = (newSido: string) => {
    setSido(newSido);
    // 이미 상황이 선택된 상태면 결과 갱신
    if (selected) {
      const sit = SITUATIONS.find((s) => s.id === selected);
      if (sit) void requestMatch(sit, newSido);
    }
  };

  return (
    <div className="mb-4">
      {/* 지역 선택 — 좁은 화면에서는 이름과 선택 상자를 세로로 둔다. */}
      <div className="mb-2 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
        <label htmlFor="quick-sido" className="shrink-0 text-[13px] font-extrabold text-text">
          어느 지역에 사시나요?
        </label>
        <select
          id="quick-sido"
          value={sido}
          onChange={(e) => handleSidoChange(e.target.value)}
          className="w-full min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2.5 text-[13px] font-semibold text-text outline-none focus:border-primary sm:w-auto"
        >
          <option value="">전국</option>
          {SIDO.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* 자주 고르는 지역은 한 번에. */}
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        <span className="text-[10.5px] text-muted">빠른 선택</span>
        {QUICK_REGIONS.map((region) => (
          <button
            key={region.value}
            type="button"
            onClick={() => handleSidoChange(sido === region.value ? '' : region.value)}
            aria-pressed={sido === region.value}
            className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
              sido === region.value
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-line bg-white text-muted hover:border-primary/40 hover:text-primary'
            }`}
          >
            {region.label}
          </button>
        ))}
      </div>

      <p className="text-[13px] font-extrabold text-text mb-2">
        지금 어떤 상황이신가요?
      </p>

      <div className="grid grid-cols-2 gap-2">
        {SITUATIONS.map((sit) => (
          <button
            key={sit.id}
            onClick={() => handleSelect(sit)}
            aria-pressed={selected === sit.id}
            className={`min-h-[64px] rounded-xl border-2 p-3 text-left transition-all ${
              selected === sit.id
                ? 'border-primary bg-primary/5'
                : 'border-line bg-surface hover:border-primary/30'
            }`}
          >
            <span className={`block text-[12.5px] font-bold leading-snug wrap-any ${
              selected === sit.id ? 'text-primary' : 'text-text'
            }`}>
              {sit.label}
            </span>
            <span className="mt-0.5 block text-[10px] leading-snug text-muted">
              {sit.sub}
            </span>
          </button>
        ))}
      </div>

      {/* 결과: 스와이프 모드 */}
      {selected && (
        <div className="mt-3" aria-live="polite">
          {loading && (
            <div className="text-center py-6 bg-surface rounded-xl border border-line">
              <p className="text-[13px] text-muted">해당 상황의 정책을 찾고 있습니다…</p>
            </div>
          )}

          {!loading && failed && (
            <div className="text-center py-6 bg-surface rounded-xl border border-line">
              <p className="text-[13px] text-muted">결과를 불러오지 못했습니다.</p>
              <button
                onClick={() => {
                  const sit = SITUATIONS.find((s) => s.id === selected);
                  if (sit) void requestMatch(sit, sido);
                }}
                className="mt-2 text-[12px] font-semibold text-primary underline underline-offset-2"
              >
                다시 시도
              </button>
            </div>
          )}

          {!loading && !failed && result && result.items.length > 0 && (
            <>
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                <p className="text-[12px] text-muted">
                  <span className="tnum font-bold text-primary">{result.total}건</span>의 관련 정책을 찾았습니다.
                  넘기면서 확인해 보세요.
                  {result.total > result.items.length && (
                    <span className="text-[11px]"> (관련도 높은 {result.items.length}건부터)</span>
                  )}
                </p>
                <a
                  href="#match"
                  className="text-[11px] font-bold text-primary no-underline hover:underline"
                >
                  조건 넣고 더 정확히 →
                </a>
              </div>
              <PolicySwipe policies={result.items} />
            </>
          )}

          {!loading && !failed && result && result.items.length === 0 && (
            <div className="text-center py-6 bg-surface rounded-xl border border-line">
              <p className="text-[13px] text-muted">
                해당 상황에 맞는 정책이 없습니다.
              </p>
              <p className="text-[11px] text-muted mt-1">
                아래에서 조건을 직접 입력해 보세요.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
