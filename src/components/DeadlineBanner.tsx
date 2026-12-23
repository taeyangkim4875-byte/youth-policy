'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export interface DeadlineBannerItem {
  id: string;
  name: string;
  /** 'D-3' | 'D-day' — 서버에서 KST 기준으로 계산해 넘긴다. */
  dday: string;
}

/**
 * 홈 상단 마감 임박 배너.
 *
 * 예전에는 이 컴포넌트가 브라우저 현재 시각으로 정책을 다시 걸러서, 서버가 그린
 * HTML 과 클라이언트 첫 렌더가 달라질 수 있었다(하이드레이션 불일치). 게다가
 * 날짜만 있는 마감일을 UTC 자정으로 해석해 마감일 오전 9시 이후에는 그 정책이
 * 목록에서 사라지기도 했다. 이제는 서버가 KST 기준으로 고른 목록을 그대로 받아
 * 회전만 담당한다.
 */
export default function DeadlineBanner({ items }: { items: DeadlineBannerItem[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) return null;

  const activeIndex = current % items.length;

  return (
    <div className="mb-4 rounded-[var(--radius-sm)] bg-surface border border-line overflow-hidden">
      <div className="flex items-center">
        <Link href="/deadline" className="shrink-0 bg-primary text-white text-[11px] font-extrabold px-2.5 py-2 no-underline hover:bg-primary-d transition-colors">
          마감임박
        </Link>
        <div className="flex-1 overflow-hidden relative h-[36px]">
          {items.map((it, i) => (
            <Link
              key={it.id}
              href={`/policy/${it.id}`}
              className={`absolute inset-0 flex items-center gap-1.5 px-3 no-underline transition-all duration-500 ${
                i === activeIndex
                  ? 'translate-y-0 opacity-100'
                  : i === (activeIndex - 1 + items.length) % items.length
                    ? '-translate-y-full opacity-0'
                    : 'translate-y-full opacity-0'
              }`}
            >
              <span className="text-primary text-[11px] font-extrabold shrink-0">{it.dday}</span>
              <span className="text-text text-[12px] font-medium truncate hover:text-primary transition-colors">{it.name}</span>
            </Link>
          ))}
        </div>
        <Link href="/deadline" className="shrink-0 flex items-center gap-1 text-[10px] font-bold text-primary pr-3 no-underline hover:underline">
          {items.length}건 전체보기 &rsaquo;
        </Link>
      </div>
    </div>
  );
}
