'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import PolicyCard from '@/components/PolicyCard';
import type { PolicyLight } from '@/lib/types';
import {
  LIST_CATEGORIES,
  LIST_REGIONS,
  REGION_SHORT,
} from '@/lib/policyList';
import { conditionToQuery, describeCondition, loadCondition, type SavedCondition } from '@/lib/savedCondition';

interface PolicyListProps {
  /** 서버가 미리 그려 준 첫 페이지(30건). SEO 크롤러가 읽는 본문이다. */
  initialItems: PolicyLight[];
  initialTotal: number;
  /** 카테고리 칩에 쓰는 전체 건수 */
  initialCounts: Record<string, number>;
}

interface ListResponse {
  items: PolicyLight[];
  total: number;
}

export default function PolicyList({ initialItems, initialTotal, initialCounts }: PolicyListProps) {
  // useSearchParams 를 쓰면 정적 페이지가 CSR 로 빠져 서버 HTML 에 카드가 안 들어간다.
  // 첫 화면은 서버가 그린 그대로 두고, URL 필터는 마운트 뒤에 읽어 반영한다.
  const [activeCat, setActiveCat] = useState('전체');
  const [activeRegion, setActiveRegion] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState<PolicyLight[]>(initialItems);
  const [total, setTotal] = useState(initialTotal);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  // 저장한 조건으로만 보기 / 마감 임박순 정렬
  const [savedCondition, setSavedCondition] = useState<SavedCondition | null>(null);
  const [mine, setMine] = useState(false);
  const [order, setOrder] = useState<'default' | 'deadline'>('default');
  // 빠른 마감 필터: 이번 주(7일)·30일 내(마감일 있는 정책)·상시 모집(마감일 없는 정책)
  const [deadline, setDeadline] = useState<'' | '7' | '30' | 'none'>('');

  // load 가 조건을 참조하므로 렌더마다 새로 만들지 않는다.
  const conditionRef = useRef<SavedCondition | null>(null);

  // 늦게 도착한 이전 요청이 최신 결과를 덮지 않도록 순번을 센다.
  const requestSeq = useRef(0);
  const firstFilterRun = useRef(true);
  const urlFilterApplied = useRef(false);

  const load = useCallback(async (params: {
    cat: string;
    region: string;
    q: string;
    page: number;
    mine?: boolean;
    order?: 'default' | 'deadline';
    deadline?: '' | '7' | '30' | 'none';
  }) => {
    const seq = ++requestSeq.current;
    setLoading(true);
    setFailed(false);
    try {
      const qs = new URLSearchParams({
        cat: params.cat,
        region: params.region,
        page: String(params.page),
      });
      if (params.q.trim()) qs.set('q', params.q.trim());
      if (params.order === 'deadline') qs.set('order', 'deadline');
      if (params.deadline) qs.set('deadline', params.deadline);
      if (params.mine && conditionRef.current) {
        new URLSearchParams(conditionToQuery(conditionRef.current)).forEach((value, key) => {
          qs.set(key, value);
        });
      }

      const res = await fetch(`/api/policies?${qs.toString()}`);
      if (!res.ok) throw new Error('policies failed');
      const data = (await res.json()) as ListResponse;
      if (seq !== requestSeq.current) return;

      setItems((prev) => (params.page === 1 ? data.items : [...prev, ...data.items]));
      setTotal(data.total);
      setPage(params.page);
    } catch {
      if (seq === requestSeq.current) setFailed(true);
    } finally {
      if (seq === requestSeq.current) setLoading(false);
    }
  }, []);

  // ?cat=·?region=·?mine=1·?order=deadline 같은 URL 값을 마운트 뒤 한 번 적용한다.
  useEffect(() => {
    if (urlFilterApplied.current) return;
    urlFilterApplied.current = true;

    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    const region = params.get('region');
    const nextCat = cat && LIST_CATEGORIES.includes(cat) ? cat : '전체';
    const nextRegion = region && LIST_REGIONS.includes(region) ? region : '전체';
    const saved = loadCondition();
    const wantsMine = params.get('mine') === '1' && saved !== null;
    const wantsDeadline = params.get('order') === 'deadline';
    const dl = params.get('deadline');
    const nextDeadline: '' | '7' | '30' | 'none' = dl === '7' || dl === '30' || dl === 'none' ? dl : '';

    conditionRef.current = saved;
    setSavedCondition(saved);
    if (!wantsMine && !wantsDeadline && !nextDeadline && nextCat === '전체' && nextRegion === '전체') return;

    const timer = setTimeout(() => {
      setActiveCat(nextCat);
      setActiveRegion(nextRegion);
      if (wantsMine) setMine(true);
      if (wantsDeadline) setOrder('deadline');
      if (nextDeadline) setDeadline(nextDeadline);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // 필터가 바뀌면 첫 페이지부터 다시 받아 온다. (검색어는 입력이 멈춘 뒤)
  useEffect(() => {
    if (firstFilterRun.current) {
      firstFilterRun.current = false;
      return;
    }
    const timer = setTimeout(
      () => {
        void load({ cat: activeCat, region: activeRegion, q: searchQuery, page: 1, mine, order, deadline });
      },
      searchQuery.trim() ? 300 : 0
    );
    return () => clearTimeout(timer);
  }, [activeCat, activeRegion, searchQuery, mine, order, deadline, load]);

  // 필터 변경 시 페이지 리셋
  const handleCat = (c: string) => { setActiveCat(c); setPage(1); };
  const handleRegion = (r: string) => { setActiveRegion(r); setPage(1); };
  const handleSearch = (q: string) => { setSearchQuery(q); setPage(1); };

  /** '내 조건만'을 켜고 끄면 주소도 같이 바꿔서 새로고침·공유에도 같은 화면이 뜨게 한다. */
  const toggleMine = () => {
    const next = !mine;
    setMine(next);
    setPage(1);
    try {
      const url = new URL(window.location.href);
      if (next) url.searchParams.set('mine', '1');
      else url.searchParams.delete('mine');
      window.history.replaceState(null, '', url.toString());
    } catch {}
  };

  /** 마감 필터 칩도 주소에 담아 새로고침·공유에 유지한다. */
  const toggleDeadline = (key: '7' | '30' | 'none') => {
    const next = deadline === key ? '' : key;
    setDeadline(next);
    setPage(1);
    try {
      const url = new URL(window.location.href);
      if (next) url.searchParams.set('deadline', next);
      else url.searchParams.delete('deadline');
      window.history.replaceState(null, '', url.toString());
    } catch {}
  };

  const DEADLINE_CHIPS: { key: '7' | '30' | 'none'; label: string }[] = [
    { key: '7', label: '이번 주 마감' },
    { key: '30', label: '30일 내 마감' },
    { key: 'none', label: '상시·수시 모집' },
  ];
  const deadlineLabel = DEADLINE_CHIPS.find((chip) => chip.key === deadline)?.label ?? null;

  const hasMore = items.length < total;
  const showEmpty = !loading && items.length === 0;

  return (
    <>
      {/* 저장한 조건이 있으면 맨 위에 한 줄로 켜고 끌 수 있게 둔다 */}
      {savedCondition && (
        <div className="mb-3 flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={toggleMine}
            aria-pressed={mine}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold border transition-colors ${
              mine
                ? 'bg-primary text-white border-primary'
                : 'bg-surface border-line text-muted hover:border-primary/40 hover:text-primary'
            }`}
          >
            <span aria-hidden>{mine ? '✓' : '+'}</span>
            내 조건만 보기
          </button>
          <p className="text-[11px] text-muted min-w-0 truncate">
            {describeCondition(savedCondition)}
          </p>
        </div>
      )}

      {/* 검색 */}
      <div className="relative mb-3">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="정책명, 키워드로 검색..."
          aria-label="정책 검색"
          className="w-full py-2.5 pl-9 pr-9 border border-line rounded-xl text-[13px] bg-surface text-text outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => handleSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text text-[18px] leading-none"
            aria-label="검색어 지우기"
          >
            &times;
          </button>
        )}
      </div>

      {/* 필터 행: 카테고리 + 지역 */}
      <div className="flex items-center gap-2 mb-3">
        {/* 카테고리 칩 */}
        <div className="flex-1 min-w-0 flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {LIST_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => handleCat(c)}
              className={`shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                activeCat === c
                  ? 'bg-primary text-white border-primary'
                  : 'border-line text-muted hover:border-primary/30 hover:text-text'
              }`}
            >
              {c}
              <span className={`ml-0.5 ${activeCat === c ? 'opacity-80' : 'opacity-50'}`}>
                {initialCounts[c] || 0}
              </span>
            </button>
          ))}
        </div>

        {/* 지역 드롭다운 */}
        <div className="relative shrink-0">
          <select
            value={activeRegion}
            onChange={(e) => handleRegion(e.target.value)}
            className="py-1.5 pl-2.5 pr-7 border border-line rounded-lg text-[11px] font-semibold bg-surface text-text outline-none focus:border-primary appearance-none cursor-pointer"
          >
            {LIST_REGIONS.map((r) => (
              <option key={r} value={r}>
                {r === '전체' ? '전체 지역' : REGION_SHORT[r] || r}
              </option>
            ))}
          </select>
          <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* 결과 헤더 */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-[13px] text-muted">
          {mine && <span className="font-semibold text-text">내 조건 </span>}
          {activeCat !== '전체' && <span className="font-semibold text-text">{activeCat}</span>}
          {activeCat !== '전체' && activeRegion !== '전체' && ' · '}
          {activeRegion !== '전체' && <span className="font-semibold text-text">{REGION_SHORT[activeRegion] || activeRegion}</span>}
          {(activeCat !== '전체' || activeRegion !== '전체' || mine) && ' '}
          <span className="font-extrabold text-primary">{total}</span>건
          {order === 'deadline' && <span className="ml-1.5 text-[11px] font-semibold text-amber">마감 임박순</span>}
          {loading && <span className="ml-1.5 text-[11px] text-muted">불러오는 중…</span>}
        </p>
        {(activeCat !== '전체' || activeRegion !== '전체' || searchQuery || mine || order === 'deadline' || deadline) && (
          <button
            onClick={() => {
              handleCat('전체');
              handleRegion('전체');
              handleSearch('');
              if (mine) toggleMine();
              if (order === 'deadline') setOrder('default');
              if (deadline) toggleDeadline(deadline);
            }}
            className="shrink-0 text-[11px] text-muted hover:text-primary transition-colors"
          >
            필터 초기화
          </button>
        )}
      </div>

      {/* 정렬·마감 필터 — 서버가 order=deadline 으로 마감 임박순을 준다. */}
      <div className="mb-2.5 space-y-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {DEADLINE_CHIPS.map((chip) => {
            const on = deadline === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => toggleDeadline(chip.key)}
                aria-pressed={on}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  on
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-surface text-muted hover:border-primary/40 hover:text-primary'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => { setOrder(order === 'deadline' ? 'default' : 'deadline'); setPage(1); }}
            aria-pressed={order === 'deadline'}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
              order === 'deadline'
                ? 'border-amber bg-amber-bg text-amber'
                : 'border-line bg-surface text-muted hover:border-primary/40 hover:text-primary'
            }`}
          >
            <span aria-hidden>⏳</span>
            마감 임박순
          </button>
          <span className="text-[10.5px] text-muted">
            {order === 'deadline'
              ? '신청 마감이 가까운 정책부터 보여 드립니다'
              : deadlineLabel
                ? `${deadlineLabel} 정책만 보고 있습니다`
                : '기본은 추천 순서입니다'}
          </span>
        </div>
      </div>

      {/* 정책 목록 */}
      {failed && !loading && (
        <div className="text-center py-10">
          <p className="text-[14px] font-semibold text-text mb-1">목록을 불러오지 못했습니다</p>
          <button
            onClick={() => void load({ cat: activeCat, region: activeRegion, q: searchQuery, page: 1, mine, order, deadline })}
            className="mt-1 text-[12px] font-semibold text-primary underline underline-offset-2"
          >
            다시 시도
          </button>
        </div>
      )}

      {showEmpty && (
        <div className="text-center py-12">
          <p className="text-[14px] font-semibold text-text mb-1">조건에 맞는 정책이 없습니다</p>
          <p className="text-[12px] text-muted">다른 카테고리나 지역을 선택해 보세요.</p>
        </div>
      )}

      {items.length > 0 && (
        <>
          <div className={`grid gap-2 sm:grid-cols-2 transition-opacity ${loading ? 'opacity-60' : 'opacity-100'}`}>
            {items.map((p) => (
              <PolicyCard key={p.id} policy={p} />
            ))}
          </div>

          {/* 더보기 / 페이지 정보 */}
          {hasMore && (
            <button
              onClick={() => void load({ cat: activeCat, region: activeRegion, q: searchQuery, page: page + 1, mine, order, deadline })}
              disabled={loading}
              className="w-full mt-3 py-3 border border-line rounded-xl text-[13px] font-semibold text-muted hover:text-primary hover:border-primary/30 transition-colors disabled:cursor-wait"
            >
              {loading ? '불러오는 중…' : `더보기 (${items.length} / ${total})`}
            </button>
          )}
          {!hasMore && total > 30 && (
            <p className="text-center text-[11px] text-muted mt-3">
              전체 {total}개 정책을 모두 표시했습니다.
            </p>
          )}
        </>
      )}

      <div className="mt-4 p-3 bg-surface border border-line rounded-xl text-[11px] text-muted leading-relaxed">
        본 정보는 참고용이며 최종 자격·신청은 공식 사이트에서 확인하세요.
        <br />출처: 한국고용정보원 온통청년 · 비공식 민간 서비스
      </div>
    </>
  );
}
