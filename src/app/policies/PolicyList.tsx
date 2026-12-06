'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import PolicyCard from '@/components/PolicyCard';
import type { PolicyLight } from '@/lib/types';
import {
  LIST_CATEGORIES,
  LIST_REGIONS,
  REGION_SHORT,
} from '@/lib/policyList';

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

  // 늦게 도착한 이전 요청이 최신 결과를 덮지 않도록 순번을 센다.
  const requestSeq = useRef(0);
  const firstFilterRun = useRef(true);
  const urlFilterApplied = useRef(false);

  const load = useCallback(async (params: { cat: string; region: string; q: string; page: number }) => {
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

  // ?cat=주거 처럼 URL 로 들어온 필터를 마운트 뒤 한 번 적용한다.
  useEffect(() => {
    if (urlFilterApplied.current) return;
    urlFilterApplied.current = true;

    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    const region = params.get('region');
    const nextCat = cat && LIST_CATEGORIES.includes(cat) ? cat : '전체';
    const nextRegion = region && LIST_REGIONS.includes(region) ? region : '전체';
    if (nextCat === '전체' && nextRegion === '전체') return;

    const timer = setTimeout(() => {
      setActiveCat(nextCat);
      setActiveRegion(nextRegion);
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
        void load({ cat: activeCat, region: activeRegion, q: searchQuery, page: 1 });
      },
      searchQuery.trim() ? 300 : 0
    );
    return () => clearTimeout(timer);
  }, [activeCat, activeRegion, searchQuery, load]);

  // 필터 변경 시 페이지 리셋
  const handleCat = (c: string) => { setActiveCat(c); setPage(1); };
  const handleRegion = (r: string) => { setActiveRegion(r); setPage(1); };
  const handleSearch = (q: string) => { setSearchQuery(q); setPage(1); };

  const hasMore = items.length < total;
  const showEmpty = !loading && items.length === 0;

  return (
    <>
      {/* 검색 */}
      <div className="relative mb-3">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="정책명, 키워드로 검색..."
          className="w-full py-2.5 pl-9 pr-3 border border-line rounded-xl text-[13px] bg-surface text-text outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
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
        <div className="flex-1 flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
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
          {activeCat !== '전체' && <span className="font-semibold text-text">{activeCat}</span>}
          {activeCat !== '전체' && activeRegion !== '전체' && ' · '}
          {activeRegion !== '전체' && <span className="font-semibold text-text">{REGION_SHORT[activeRegion] || activeRegion}</span>}
          {(activeCat !== '전체' || activeRegion !== '전체') && ' '}
          <span className="font-extrabold text-primary">{total}</span>건
          {loading && <span className="ml-1.5 text-[11px] text-muted">불러오는 중…</span>}
        </p>
        {(activeCat !== '전체' || activeRegion !== '전체' || searchQuery) && (
          <button
            onClick={() => { handleCat('전체'); handleRegion('전체'); handleSearch(''); }}
            className="text-[11px] text-muted hover:text-primary transition-colors"
          >
            필터 초기화
          </button>
        )}
      </div>

      {/* 정책 목록 */}
      {failed && !loading && (
        <div className="text-center py-10">
          <p className="text-[14px] font-semibold text-text mb-1">목록을 불러오지 못했습니다</p>
          <button
            onClick={() => void load({ cat: activeCat, region: activeRegion, q: searchQuery, page: 1 })}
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
              onClick={() => void load({ cat: activeCat, region: activeRegion, q: searchQuery, page: page + 1 })}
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
