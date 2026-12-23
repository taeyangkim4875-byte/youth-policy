import Link from 'next/link';
import CompareAddButton from '@/components/CompareAddButton';
import type { PolicyLight } from '@/lib/types';
import { daysUntil, ddayLabel, nowMs } from '@/lib/time';

const CATEGORY_COLORS: Record<string, string> = {
  '주거': 'bg-primary-bg text-primary',
  '취업': 'bg-[#e0f2fe] text-[#0369a1]',
  '금융·자산': 'bg-green-bg text-green',
  '교육': 'bg-[#f3e8ff] text-[#7c3aed]',
  '복지·문화': 'bg-[#fce7f3] text-[#be185d]',
  '기타': 'bg-[#f3f5f9] text-[#4e5968]',
};

/**
 * 마감 표시. 카드에서 가장 먼저 눈에 들어와야 하는 정보라
 * 가까운 마감일수록 진한 색으로, 먼 마감·상시는 옅은 회색으로 둔다.
 */
function deadlineOf(dateStr: string | null) {
  const days = daysUntil(dateStr, nowMs());
  if (days === null) return { label: '상시', tone: 'bg-[#f3f5f9] text-muted' };
  if (days < 0) return { label: '마감', tone: 'bg-[#f3f5f9] text-[#a2acb8]' };
  if (days === 0) return { label: 'D-day', tone: 'bg-[#fdecee] text-[#d22030]' };
  if (days <= 7) return { label: ddayLabel(days)!, tone: 'bg-[#fdecee] text-[#d22030]' };
  if (days <= 30) return { label: ddayLabel(days)!, tone: 'bg-amber-bg text-amber' };
  if (!dateStr) return { label: '상시', tone: 'bg-[#f3f5f9] text-muted' };
  return {
    label: `~${dateStr.slice(5, 7)}.${dateStr.slice(8, 10)}`,
    tone: 'bg-[#f3f5f9] text-muted',
  };
}

function truncate(str: string, max: number) {
  if (str.length <= max) return str;
  return str.slice(0, max) + '…';
}

export default function PolicyCard({
  policy: p,
  actions = 'full',
}: {
  policy: PolicyLight;
  /** 카드 아래 동작 버튼: 전체(비교+캘린더) · 비교만 · 없음 */
  actions?: 'full' | 'compare' | false;
}) {
  const colorClass = CATEGORY_COLORS[p.category] || 'bg-primary-bg text-primary';
  const deadline = deadlineOf(p.apply_end);

  return (
    <div className="relative min-w-0 max-w-full bg-surface border border-line rounded-[var(--radius)] p-3.5 hover:border-primary/40 hover:shadow-sm transition-all group">
      {/* 카드 전체가 상세로 가는 링크. 안쪽 버튼은 이 위에 따로 얹는다. */}
      <Link
        href={`/policy/${p.id}`}
        aria-label={`${p.name} 상세 보기`}
        className="absolute inset-0 z-0 rounded-[var(--radius)]"
      />

      <div className="relative z-10 pointer-events-none">
        {/* 상단: 카테고리 + 지역 + 마감(D-day) */}
        <div className="flex items-center gap-1.5 mb-1.5 min-w-0">
          <span className={`shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded-md ${colorClass}`}>
            {p.category}
          </span>
          {p.regions && p.regions.length > 0 && (
            <span className="shrink-0 text-[10px] font-medium text-muted px-1.5 py-0.5 rounded-md bg-[#f3f5f9]">
              {p.regions.includes('전국') ? '전국' : p.regions[0]}
            </span>
          )}
          <span
            className={`ml-auto shrink-0 tnum text-[10.5px] font-extrabold px-1.5 py-0.5 rounded-md ${deadline.tone}`}
          >
            {deadline.label}
          </span>
        </div>

        {/* 정책명 */}
        <h3 className="text-[14px] font-extrabold text-text leading-snug mb-1.5 group-hover:text-primary transition-colors wrap-any">
          {p.name}
        </h3>

        {/* 지원 내용 — 카드에서 두 번째로 눈에 띄어야 하는 값 */}
        {p.benefit && (
          <div className="flex items-start gap-1.5 rounded-lg bg-green-bg/70 px-2 py-1.5 mb-1.5">
            <span className="shrink-0 mt-px text-[9.5px] font-extrabold text-green bg-white/70 rounded px-1 py-px">
              지원
            </span>
            <p className="min-w-0 text-[12px] font-bold text-[#0b7a3e] leading-snug line-clamp-2 wrap-any">
              {truncate(p.benefit, 52)}
            </p>
          </div>
        )}

        {/* 요약 */}
        <p className="text-[11.5px] text-muted leading-relaxed mb-2 line-clamp-2 wrap-any">
          {p.summary}
        </p>

        {/* 하단: 메타 + 버튼 */}
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0 text-[10px] text-muted">
            <div className="flex items-center gap-2 min-w-0">
              {p.org_name && <span className="truncate">{p.org_name}</span>}
              {p.min_age != null && p.max_age != null && (
                <span className="shrink-0 tnum">{p.min_age}~{p.max_age}세</span>
              )}
            </div>
            {p.apply_end && (
              <span className="tnum block mt-0.5 text-[10px] text-[#8b95a1]">
                신청 마감 {p.apply_end.replace(/-/g, '.')}
              </span>
            )}
          </div>

          {actions && (
            <div className="flex items-center gap-1.5 shrink-0 pointer-events-auto">
              {actions === 'full' && p.apply_end && (
                <a
                  href={`/api/ics?id=${p.id}`}
                  title="마감일을 캘린더에 저장 (.ics)"
                  aria-label="마감일을 캘린더에 저장"
                  className="mini-act"
                >
                  <svg className="mini-ico" viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M8 3v4M16 3v4M3 10h18" />
                  </svg>
                </a>
              )}
              <CompareAddButton id={p.id} name={p.name} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
