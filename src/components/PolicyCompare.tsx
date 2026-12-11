'use client';

import Link from 'next/link';
import type { PolicyLight } from '@/lib/types';

/**
 * 담아 둔 정책을 한 표에서 나란히 보여 준다.
 * 창(모달)은 부르는 쪽이 만들고, 이 컴포넌트는 표만 그린다.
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
    <table className="w-full text-[12px] border-collapse">
      <thead>
        <tr className="border-b border-line">
          <th className="w-[64px] shrink-0" />
          {policies.map((p) => (
            <th key={p.id} className="px-2.5 py-3 text-left align-top">
              <div className="flex items-start justify-between gap-1">
                <Link
                  href={`/policy/${p.id}`}
                  className="text-[12.5px] font-extrabold text-text leading-snug hover:text-primary transition-colors no-underline"
                >
                  {p.name}
                </Link>
                <button
                  type="button"
                  onClick={() => onRemove(p.id)}
                  aria-label={`${p.name} 비교함에서 빼기`}
                  className="shrink-0 text-[10px] text-muted hover:text-red-500 transition-colors mt-0.5"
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
              <td key={p.id} className="px-2.5 py-2.5 text-[11.5px] text-text leading-relaxed align-top">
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
  );
}
