'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Card from '@/components/Card';

export interface GuideItem {
  href: string;
  title: string;
  desc: string;
}

export interface GuideCategory {
  name: string;
  items: GuideItem[];
}

/**
 * 가이드 허브의 검색 + 주제 필터.
 *
 * 18편이라도 목록을 내리며 찾는 것보다, 지금 궁금한 말을 한 번 치는 편이
 * 빠릅니다. 첫 렌더(서버 HTML)에는 전체 18편이 그대로 들어갑니다.
 */
export default function GuideExplorer({ categories }: { categories: GuideCategory[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<string>('전체');

  const topics = useMemo(() => ['전체', ...categories.map(c => c.name)], [categories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/) : [];
    return categories
      .filter(cat => topic === '전체' || cat.name === topic)
      .map(cat => ({
        ...cat,
        items: cat.items.filter(item => {
          if (tokens.length === 0) return true;
          const hay = `${cat.name} ${item.title} ${item.desc}`.toLowerCase();
          return tokens.every(t => hay.includes(t));
        }),
      }))
      .filter(cat => cat.items.length > 0);
  }, [categories, query, topic]);

  const hitCount = filtered.reduce((n, cat) => n + cat.items.length, 0);
  const filtering = query.trim().length > 0 || topic !== '전체';

  return (
    <>
      <div className="relative mb-2">
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="가이드 검색: 전세, 적금, 서류, 중위소득…"
          aria-label="가이드 검색"
          className="w-full py-3 pl-10 pr-9 border border-line rounded-xl text-[13px] font-semibold text-text bg-surface outline-none focus:border-primary"
        />
        <span
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-muted"
          aria-hidden="true"
        >
          🔍
        </span>
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="검색어 지우기"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-line text-muted text-[11px] font-bold grid place-items-center"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1 mb-4">
        {topics.map(t => {
          const on = topic === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              aria-pressed={on}
              className={`flex-none px-3 py-1.5 rounded-lg text-[11.5px] font-bold border transition-colors ${
                on
                  ? 'bg-primary text-white border-primary'
                  : 'bg-surface text-muted border-line hover:text-text'
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      {filtering && (
        <p className="text-[11.5px] font-semibold text-muted mb-3" role="status">
          {hitCount > 0 ? `${hitCount}편을 찾았습니다` : '검색 결과가 없습니다'}
        </p>
      )}

      {filtered.length === 0 ? (
        <Card className="text-center">
          <p className="text-[13px] font-bold text-text mb-1">
            &lsquo;{query}&rsquo;에 해당하는 가이드가 없습니다.
          </p>
          <p className="text-[11.5px] text-muted mb-3">다른 단어로 찾아보시거나, 전체 목록을 확인해 보세요.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTopic('전체');
            }}
            className="px-3 py-1.5 rounded-lg bg-primary-bg text-primary text-[12px] font-bold"
          >
            전체 가이드 보기
          </button>
        </Card>
      ) : (
        filtered.map(cat => (
          <section key={cat.name} className="mb-6">
            <h2 className="text-[13px] font-extrabold text-text mb-3">{cat.name}</h2>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map(item => (
                <Link key={item.href} href={item.href} className="block">
                  <Card className="hover:border-primary transition-colors cursor-pointer">
                    <h3 className="text-[13px] font-bold text-text mb-1">{item.title}</h3>
                    <p className="text-[11px] text-muted leading-relaxed">{item.desc}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </>
  );
}
