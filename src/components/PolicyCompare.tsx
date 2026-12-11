'use client';

import Link from 'next/link';
import type { PolicyLight } from '@/lib/types';
import { daysUntil, ddayLabel, nowMs } from '@/lib/time';

/**
 * 담아 둔 정책을 나란히 보여 준다.
 * 창(모달)은 부르는 쪽이 만들고, 이 컴포넌트는 표만 그린다.
 *
 * 375px·320px 에서는 3열 표가 글자마다 줄바꿈되어 읽기 어려워지므로,
 * 좁은 화면은 정책별 카드로 세로로 쌓고 sm 이상에서만 표를 그린다.
 */

const FIELDS: { key: string; label: string; render: (p: PolicyLight) => string }[] = [
  { key: 'category', label: '분야', render: (p) => p.category || '-' },
  {
    key: 'age',
    label: '연령',
    render: (p) =>
      p.min_age != null && p.max_age != null ? `만 ${p.min_age}~${p.max_age}세` : '연령 제한 없음',
  },
  { key: 'region', label: '지역', render: (p) => p.regions?.join(', ') || '전국' },
  { key: 'income', label: '소득 조건', render: (p) => (p.income_pct ? `중위 ${p.income_pct}% 이하` : '제한 없음') },
  {
    key: 'employment',
    label: '고용 조건',
    render: (p) => (p.employment && p.employment.length > 0 ? p.employment.join(', ') : '제한 없음'),
  },
  { key: 'housing', label: '주거 요건', render: (p) => p.housing_req || '없음' },
  { key: 'benefit', label: '지원 내용', render: (p) => p.benefit || '-' },
  { key: 'deadline', label: '신청 마감', render: (p) => p.apply_end?.replace(/-/g, '.') || '상시·공고 확인' },
  { key: 'org', label: '주관 기관', render: (p) => p.org_name || '-' },
];

/** 마감이 가까운 순서로 색을 달리해 표에서도 눈에 띄게. */
function deadlineTone(p: PolicyLight) {
  const days = daysUntil(p.apply_end, nowMs());
  if (days === null) return 'text-muted';
  if (days < 0) return 'text-[#a2acb8]';
  if (days <= 7) return 'text-[#d22030] font-extrabold';
  if (days <= 30) return 'text-amber font-bold';
  return 'text-text';
}

function deadlineText(p: PolicyLight) {
  const days = daysUntil(p.apply_end, nowMs());
  const label = ddayLabel(days);
  if (!p.apply_end) return '상시·공고 확인';
  const date = p.apply_end.replace(/-/g, '.');
  return label && days !== null && days >= 0 ? `${date} (${label})` : `${date} (마감)`;
}

export default function PolicyCompare({
  policies,
  onRemove,
}: {
  policies: PolicyLight[];
  onRemove: (id: string) => void;
  onClose?: () => void;
}) {
  if (policies.length === 0) return null;

  return (
    <>
      {/* ── 좁은 화면: 정책별 카드 ─────────────────────────── */}
      <div className="sm:hidden px-3 py-3 space-y-3">
        {policies.map((p) => (
          <article key={p.id} className="rounded-xl border border-line bg-white p-3.5">
            <div className="flex items-start justify-between gap-2">
              <Link
                href={`/policy/${p.id}`}
                className="min-w-0 text-[13.5px] font-extrabold text-text leading-snug hover:text-primary transition-colors no-underline wrap-any"
              >
                {p.name}
              </Link>
              <button
                type="button"
                onClick={() => onRemove(p.id)}
                aria-label={`${p.name} 비교함에서 빼기`}
                className="shrink-0 px-1.5 py-1 -mr-1 text-[11px] font-semibold text-muted hover:text-red-500"
              >
                빼기
              </button>
            </div>

            {p.benefit && (
              <p className="mt-1.5 rounded-lg bg-green-bg/70 px-2.5 py-2 text-[12px] font-bold leading-snug text-[#0b7a3e] wrap-any">
                {p.benefit}
              </p>
            )}

            <dl className="mt-2.5 divide-y divide-line2 text-[12px]">
              {FIELDS.filter((f) => f.key !== 'deadline' && f.key !== 'org' && f.key !== 'benefit').map((f) => (
                <div key={f.key} className="flex items-start gap-3 py-1.5">
                  <dt className="w-[62px] shrink-0 text-[11px] font-bold text-muted">{f.label}</dt>
                  <dd className="min-w-0 flex-1 text-[11.5px] leading-relaxed text-text wrap-any">
                    {f.render(p)}
                  </dd>
                </div>
              ))}
              <div className="flex items-start gap-3 py-1.5">
                <dt className="w-[62px] shrink-0 text-[11px] font-bold text-muted">신청 마감</dt>
                <dd className={`min-w-0 flex-1 tnum text-[11.5px] ${deadlineTone(p)}`}>
                  {deadlineText(p)}
                </dd>
              </div>
              <div className="flex items-start gap-3 py-1.5">
                <dt className="w-[62px] shrink-0 text-[11px] font-bold text-muted">주관 기관</dt>
                <dd className="min-w-0 flex-1 text-[11.5px] text-text wrap-any">
                  {p.org_name || '-'}
                </dd>
              </div>
            </dl>

            <div className="mt-2.5 flex gap-2">
              <Link
                href={`/policy/${p.id}`}
                className="flex-1 rounded-lg bg-primary-bg py-2 text-center text-[12px] font-bold text-primary no-underline"
              >
                상세보기
              </Link>
              {p.apply_url && (
                <a
                  href={p.apply_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-lg border border-primary py-2 text-center text-[12px] font-bold text-primary no-underline"
                >
                  신청 사이트
                </a>
              )}
            </div>
          </article>
        ))}
        <p className="text-center text-[10.5px] leading-relaxed text-muted">
          두 정책을 번갈아 보며 비교해 보세요. 항목 이름은 각 카드 안에 있습니다.
        </p>
      </div>

      {/* ── 넓은 화면: 나란한 표 ───────────────────────────── */}
      <div className="hidden sm:block">
        <table className="w-full table-fixed text-[12px] border-collapse">
          <thead>
            <tr className="border-b border-line">
              <th className="w-[62px]" />
              {policies.map((p) => (
                <th key={p.id} className="px-2.5 py-3 text-left align-top">
                  <div className="flex flex-col gap-1">
                    <Link
                      href={`/policy/${p.id}`}
                      className="text-[12.5px] font-extrabold text-text leading-snug hover:text-primary transition-colors no-underline wrap-any"
                    >
                      {p.name}
                    </Link>
                    <span className={`tnum text-[10.5px] ${deadlineTone(p)}`}>
                      {deadlineText(p)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(p.id)}
                      aria-label={`${p.name} 비교함에서 빼기`}
                      className="self-start text-[10px] text-muted hover:text-red-500 transition-colors"
                    >
                      빼기
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FIELDS.map((f, i) => (
              <tr key={f.key} className={i % 2 === 0 ? 'bg-[#f8f9fb]' : ''}>
                <td className="px-2.5 py-2.5 text-[11px] font-bold text-muted whitespace-nowrap align-top">
                  {f.label}
                </td>
                {policies.map((p) => (
                  <td
                    key={p.id}
                    className={`px-2.5 py-2.5 text-[11.5px] leading-relaxed align-top wrap-any ${
                      f.key === 'deadline' ? `tnum ${deadlineTone(p)}` : 'text-text'
                    }`}
                  >
                    {f.render(p)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="px-2.5 py-2.5 text-[11px] font-bold text-muted whitespace-nowrap align-top">
                바로가기
              </td>
              {policies.map((p) => (
                <td key={p.id} className="px-2.5 py-2.5 align-top">
                  <div className="flex flex-col gap-1">
                    <Link
                      href={`/policy/${p.id}`}
                      className="text-[11px] font-bold text-primary hover:underline no-underline"
                    >
                      상세보기
                    </Link>
                    {p.apply_url && (
                      <a
                        href={p.apply_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold text-green hover:underline no-underline"
                      >
                        신청 사이트
                      </a>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
