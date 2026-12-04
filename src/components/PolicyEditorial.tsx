import Link from 'next/link';
import Card from '@/components/Card';
import type { Policy } from '@/lib/types';
import {
  cautions,
  documents,
  faq,
  fitChecks,
  fitRows,
  intro,
  knowledgeFor,
  overlapNote,
  procedure,
  relatedGuides,
} from '@/lib/editorial';

export interface SimilarItem {
  id: string;
  name: string;
  summary: string;
  category: string;
  regions: string[] | null;
  apply_end: string | null;
  org_name: string | null;
}

function regionLabel(p: { regions: string[] | null }): string {
  const list = (p.regions ?? []).filter(Boolean);
  if (list.length === 0) return '지역 제한 없음';
  if (list.includes('전국')) return '전국';
  return list.join('·');
}

/**
 * 정책 상세의 해석·가이드 섹션.
 * 원문 필드로 계산한 자격 요약, 주의사항, 서류·절차, 대안, FAQ를 서버에서 그린다.
 */
export default function PolicyEditorial({
  policy,
  now,
  similar,
}: {
  policy: Policy;
  now: number;
  similar: SimilarItem[];
}) {
  const rows = fitRows(policy);
  const checks = fitChecks(policy);
  const warns = cautions(policy, now);
  const docs = documents(policy);
  const proc = procedure(policy, now);
  const questions = faq(policy, now);
  const guides = relatedGuides(policy);
  const k = knowledgeFor(policy);

  return (
    <>
      <Card>
        <h2 className="text-base font-bold mb-2">이 정책, 어떻게 읽어야 할까</h2>
        <div className="space-y-2 mb-4">
          {intro(policy).map((paragraph, idx) => (
            <p key={idx} className="text-[13px] leading-relaxed text-text">
              {paragraph}
            </p>
          ))}
        </div>

        <h3 className="text-[13px] font-extrabold text-text mb-2">한눈에 보는 신청 자격</h3>
        <dl className="divide-y divide-line border-y border-line mb-4">
          {rows.map((row) => (
            <div key={row.label} className="flex gap-3 py-2">
              <dt className="w-16 shrink-0 text-[12px] text-muted">{row.label}</dt>
              <dd className="text-[12.5px] text-text leading-snug">
                {row.value}
                {row.note && <span className="block text-[11px] text-muted mt-0.5">{row.note}</span>}
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="text-[13px] font-extrabold text-text mb-2">이 조건부터 확인하세요</h3>
        <div className="space-y-2.5 mb-4">
          {checks.map((check) => (
            <div key={check.title} className="rounded-xl bg-[#F7F8FA] p-3">
              <p className="text-[12.5px] font-bold text-text">{check.title}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">{check.body}</p>
            </div>
          ))}
        </div>

        <h3 className="text-[13px] font-extrabold text-text mb-2">신청 전에 알아 둘 주의사항</h3>
        <ul className="space-y-2">
          {warns.map((warn, idx) => (
            <li key={idx} className="flex gap-2 text-[12px] leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-[3px] shrink-0 text-amber">•</span>
              <span>{warn}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="text-base font-bold mb-2">신청 전 준비 — 서류와 절차</h2>
        <p className="text-[12.5px] leading-relaxed text-text mb-1">{proc.schedule}</p>
        <p className="text-[12.5px] leading-relaxed text-muted mb-4">{proc.channel}</p>

        <h3 className="text-[13px] font-extrabold text-text mb-2">준비 서류</h3>
        <ul className="space-y-2 mb-4">
          {docs.map((doc) => (
            <li key={doc.label} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-[7px] shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
              <div>
                <p className="text-[12.5px] font-semibold text-text">{doc.label}</p>
                <p className="text-[11.5px] text-muted leading-relaxed">
                  {doc.desc}
                  {doc.where && <span> · {doc.where}</span>}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-[11.5px] text-muted leading-relaxed mb-4">
          표에 적힌 서류는 공고문에 자주 나오는 항목을 기준으로 정리한 것입니다. 실제 제출 서류는
          사업마다 다르니, 접수 전에 공고문의 제출 서류 목록과 대조해 주세요.
        </p>

        <h3 className="text-[13px] font-extrabold text-text mb-2">진행 순서</h3>
        <ol className="space-y-3">
          {proc.steps.map((step, idx) => (
            <li key={`${step.label}-${idx}`} className="flex items-start gap-3">
              <span className="shrink-0 w-6 h-6 rounded-full bg-primary-bg text-primary text-[11px] font-bold flex items-center justify-center mt-0.5">
                {idx + 1}
              </span>
              <div>
                <p className="text-[12.5px] font-semibold text-text leading-snug">{step.label}</p>
                <p className="text-[11.5px] text-muted mt-0.5 leading-relaxed">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        {proc.notes.length > 0 && (
          <div className="mt-4 rounded-xl bg-[#F7F8FA] p-3">
            <p className="text-[11.5px] font-bold text-text mb-1">공고 원문에 함께 적힌 안내</p>
            <ul className="space-y-1">
              {proc.notes.map((note, idx) => (
                <li key={idx} className="text-[11.5px] leading-relaxed text-muted">
                  · {note}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      <Card>
        <h2 className="text-base font-bold mb-2">떨어졌다면 — 다음 후보</h2>
        <p className="text-[12.5px] leading-relaxed text-muted mb-3">{overlapNote(policy)}</p>

        {similar.length > 0 ? (
          <ul className="space-y-2">
            {similar.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/policy/${item.id}`}
                  className="block rounded-xl border border-line p-3 no-underline transition-colors hover:border-primary/50 hover:bg-primary-bg/40"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-primary-bg px-1.5 py-0.5 text-[10px] font-bold text-primary-d">
                      {item.category}
                    </span>
                    <span className="text-[10.5px] text-muted">{regionLabel(item)}</span>
                    {item.apply_end && (
                      <span className="ml-auto text-[10.5px] text-muted">
                        {item.apply_end.slice(5).replace('-', '.')} 마감
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[12.5px] font-bold text-text leading-snug">{item.name}</p>
                  {item.summary && (
                    <p className="mt-0.5 text-[11px] text-muted leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[12px] text-muted leading-relaxed">
            지금은 함께 볼 만한 사업을 찾지 못했습니다. 아래 가이드에서 같은 분야의 다른 사업을
            확인하실 수 있습니다.
          </p>
        )}

        <div className="mt-3 rounded-xl bg-[#F7F8FA] p-3">
          <p className="text-[11.5px] font-bold text-text mb-1.5">더 읽어 볼 가이드</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {guides.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="text-[11.5px] font-semibold text-primary no-underline hover:underline"
              >
                {g.label} →
              </Link>
            ))}
            <Link
              href="/guide/overlap"
              className="text-[11.5px] font-semibold text-primary no-underline hover:underline"
            >
              2026 중복 수혜 기준표 →
            </Link>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">{k.guide.label}에서 이 분야 사업을 묶어서 설명합니다.</p>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-bold mb-2">자주 묻는 질문</h2>
        <div className="divide-y divide-line">
          {questions.map((item) => (
            <details key={item.q} className="group py-2.5">
              <summary className="flex cursor-pointer list-none items-start gap-2 text-[12.5px] font-semibold text-text">
                <span aria-hidden="true" className="text-primary">Q</span>
                <span className="flex-1">{item.q}</span>
                <span aria-hidden="true" className="text-muted transition-transform group-open:rotate-180">⌄</span>
              </summary>
              <p className="mt-1.5 pl-4 text-[12px] leading-relaxed text-muted whitespace-pre-line">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Card>
    </>
  );
}
