'use client';

import { COMPARE_MAX, toggleCompare } from '@/lib/compare';
import { useCompare } from '@/lib/useCompare';

/**
 * 비교함에 담는 버튼.
 * 카드 위에 놓을 때(compact)는 + 아이콘만, 상세 페이지처럼 넓게 쓸 때는 글자로 보여 준다.
 */
export default function CompareAddButton({
  id,
  name,
  wide = false,
}: {
  id: string;
  name: string;
  wide?: boolean;
}) {
  const { items, isFull } = useCompare();
  const selected = items.some((item) => item.id === id);
  const blocked = isFull && !selected;

  const label = selected ? '비교함에서 빼기' : blocked ? `비교는 ${COMPARE_MAX}개까지 담을 수 있어요` : '비교함에 담기';

  const handle = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (blocked) return;
    toggleCompare({ id, name });
  };

  if (wide) {
    return (
      <button
        type="button"
        onClick={handle}
        aria-pressed={selected}
        disabled={blocked}
        title={label}
        className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
          selected
            ? 'bg-primary-bg border-primary text-primary'
            : blocked
              ? 'border-line text-muted cursor-not-allowed'
              : 'bg-surface border-line text-text hover:border-primary/50'
        }`}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" strokeLinecap="round" />
        </svg>
        {selected ? '비교함에 담았어요' : '비교함에 담기'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handle}
      aria-pressed={selected}
      aria-label={`${name} ${selected ? '비교함에서 빼기' : blocked ? '비교함이 가득 찼습니다' : '비교함에 담기'}`}
      disabled={blocked}
      title={label}
      className={`mini-act mini-act-wide${selected ? ' is-on' : ''}${blocked ? ' is-off' : ''}`}
    >
      <span aria-hidden="true">{selected ? '✓' : '+'}</span>
      <span className="text-[9.5px] font-extrabold leading-none">
        {selected ? '담김' : '비교'}
      </span>
    </button>
  );
}
