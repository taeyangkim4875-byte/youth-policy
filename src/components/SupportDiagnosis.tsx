'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  STEPS,
  diagnose,
  buildShareText,
  manwon,
  type DiagnosisAnswers,
  type DiagnosisResult,
  type MatchedSupport,
  type StepKey,
} from '@/lib/diagnosis';

const STORAGE_KEY = 'youth-policy:diagnosis';
const STORAGE_EVENT = 'youth-policy:diagnosis-change';

/** 저장된 진단을 외부 저장소로 취급해 하이드레이션 불일치 없이 읽는다. */
function subscribeSaved(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(STORAGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(STORAGE_EVENT, onChange);
  };
}

function getSavedRaw(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

type AnswerMap = Partial<Record<StepKey, string>>;

const KIND_LABEL: Record<MatchedSupport['item']['kind'], string> = {
  cash: '현금성 지원',
  asset: '목돈·주거',
  tax: '세금 감면',
  loan: '대출',
};

const KIND_STYLE: Record<MatchedSupport['item']['kind'], string> = {
  cash: 'bg-green-bg text-green',
  asset: 'bg-primary-bg text-primary-d',
  tax: 'bg-amber-bg text-amber',
  loan: 'bg-[#eef1f4] text-muted',
};

function toAnswers(map: AnswerMap): DiagnosisAnswers | null {
  const { age, region, status, housing, income } = map;
  if (!age || !region || !status || !housing || !income) return null;
  return {
    age: age as DiagnosisAnswers['age'],
    region: region as DiagnosisAnswers['region'],
    status: status as DiagnosisAnswers['status'],
    housing: housing as DiagnosisAnswers['housing'],
    income: income as DiagnosisAnswers['income'],
  };
}

/** 결과를 문자·메신저로 공유하고, 안 되면 복사로 대신한다. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(area);
      return copied;
    } catch {
      return false;
    }
  }
}

export default function SupportDiagnosis() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [editing, setEditing] = useState(false);
  const [shareState, setShareState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const resultRef = useRef<HTMLDivElement>(null);
  const savedRaw = useSyncExternalStore(subscribeSaved, getSavedRaw, () => '');
  const hasSaved = useMemo(() => {
    if (!savedRaw) return false;
    try {
      return toAnswers(JSON.parse(savedRaw) as AnswerMap) !== null;
    } catch {
      return false;
    }
  }, [savedRaw]);

  // 조건 초기화(다른 컴포넌트의 '초기화' 버튼)에 함께 맞춘다.
  useEffect(() => {
    const onReset = () => {
      setAnswers({});
      setResult(null);
      setStepIndex(0);
      setEditing(false);
      setShareState('idle');
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* noop */
      }
      window.dispatchEvent(new Event(STORAGE_EVENT));
    };
    window.addEventListener('youth-policy:reset', onReset);
    return () => window.removeEventListener('youth-policy:reset', onReset);
  }, []);

  const finish = useCallback((map: AnswerMap) => {
    const parsed = toAnswers(map);
    if (!parsed) return;

    const next = diagnose(parsed);
    setResult(next);
    setStepIndex(STEPS.length);
    setEditing(false);
    setShareState('idle');

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      /* 저장 실패는 기능에 영향 없음 */
    }

    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', 'diagnosis_complete', {
      age: parsed.age,
      region: parsed.region,
      status: parsed.status,
      housing: parsed.housing,
      income: parsed.income,
      matched: next.items.length,
    });
  }, []);

  const choose = useCallback(
    (key: StepKey, value: string) => {
      const nextMap: AnswerMap = { ...answers, [key]: value };
      setAnswers(nextMap);

      if (editing) {
        finish(nextMap);
        return;
      }
      if (stepIndex === STEPS.length - 1) {
        finish(nextMap);
        return;
      }
      setStepIndex((i) => i + 1);
    },
    [answers, editing, finish, stepIndex],
  );

  const startOver = useCallback(() => {
    setAnswers({});
    setResult(null);
    setStepIndex(0);
    setEditing(false);
    setShareState('idle');
  }, []);

  const restore = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as AnswerMap;
      const valid = toAnswers(parsed);
      if (!valid) return;
      setAnswers(parsed);
      setResult(diagnose(valid));
      setStepIndex(STEPS.length);
    } catch {
      /* noop */
    }
  }, []);

  const editStep = useCallback((key: StepKey) => {
    const index = STEPS.findIndex((s) => s.key === key);
    if (index < 0) return;
    setStepIndex(index);
    setEditing(true);
    setResult(null);
  }, []);

  useEffect(() => {
    if (!result) return;
    const node = resultRef.current;
    if (!node) return;
    const timer = window.setTimeout(() => {
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [result]);

  const share = useCallback(async () => {
    if (!result) return;
    const text = buildShareText(result);
    const nav = navigator as Navigator & { share?: (data: { title: string; text: string }) => Promise<void> };
    if (typeof nav.share === 'function') {
      try {
        await nav.share({ title: '1분 청년 지원금 조합 진단', text });
        return;
      } catch {
        /* 사용자가 공유를 취소했거나 미지원 → 복사로 대체 */
      }
    }
    setShareState((await copyText(text)) ? 'copied' : 'failed');
  }, [result]);

  const copy = useCallback(async () => {
    if (!result) return;
    setShareState((await copyText(buildShareText(result))) ? 'copied' : 'failed');
  }, [result]);

  const step = STEPS[stepIndex];
  const total = STEPS.length;

  return (
    <section
      id="diagnosis"
      aria-labelledby="diagnosis-title"
      className="mb-5 scroll-mt-20 rounded-[var(--radius)] border border-line bg-surface p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="diagnosis-title" className="text-[15px] font-extrabold leading-snug text-text">
            <span className="text-primary">1분</span> 청년 지원금 조합 진단
          </h2>
          <p className="mt-0.5 text-[11px] text-muted">
            5문항이면 내 조건에 맞는 제도와 예상 금액이 정리됩니다
          </p>
        </div>
        <span className="flex-none rounded-full bg-primary-bg px-2 py-1 text-[10px] font-bold text-primary-d">
          {result ? '진단 완료' : `${Math.min(stepIndex + 1, total)} / ${total}`}
        </span>
      </div>

      {result ? (
        <div ref={resultRef} className="diag-fade mt-3.5 scroll-mt-20">
          <ResultView
            result={result}
            onEdit={editStep}
            onRestart={startOver}
            onCopy={copy}
            onShare={share}
            shareState={shareState}
          />
        </div>
      ) : (
        <div className="mt-3.5">
          {/* 진행 막대 */}
          <div className="flex gap-1" aria-hidden="true">
            {STEPS.map((s, i) => (
              <span
                key={s.key}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  i < stepIndex ? 'bg-primary' : i === stepIndex ? 'bg-primary/60' : 'bg-line'
                }`}
              />
            ))}
          </div>

          <p className="mt-3 text-[14px] font-extrabold leading-snug text-text">{step.title}</p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted">{step.hint}</p>
          <p className="sr-only" aria-live="polite">
            {stepIndex + 1}번째 문항: {step.title}
          </p>

          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {step.options.map((option) => {
              const selected = answers[step.key] === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => choose(step.key, option.value)}
                  aria-pressed={selected}
                  className={`rounded-xl border-2 px-3 py-2.5 text-left transition-colors ${
                    selected
                      ? 'border-primary bg-primary-bg'
                      : 'border-line bg-surface hover:border-primary/40 hover:bg-[#f7f9fc]'
                  }`}
                >
                  <span
                    className={`block text-[12.5px] font-bold leading-snug ${
                      selected ? 'text-primary-d' : 'text-text'
                    }`}
                  >
                    {option.label}
                  </span>
                  {option.sub ? (
                    <span className="mt-0.5 block text-[10px] text-muted">{option.sub}</span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            {stepIndex > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setStepIndex((i) => Math.max(0, i - 1));
                  setEditing(false);
                }}
                className="rounded-lg px-2 py-1 text-[11px] font-semibold text-muted hover:text-text"
              >
                ← 이전
              </button>
            ) : (
              <span />
            )}

            {stepIndex === 0 && hasSaved ? (
              <button
                type="button"
                onClick={restore}
                className="rounded-lg px-2 py-1 text-[11px] font-semibold text-primary hover:underline"
              >
                지난번 진단 결과 이어 보기
              </button>
            ) : (
              <span className="text-[10px] text-muted">고른 즉시 다음 문항으로 넘어갑니다</span>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

/* ── 결과 화면 ─────────────────────────────────────────────── */

function ResultView({
  result,
  onEdit,
  onRestart,
  onCopy,
  onShare,
  shareState,
}: {
  result: DiagnosisResult;
  onEdit: (key: StepKey) => void;
  onRestart: () => void;
  onCopy: () => void;
  onShare: () => void;
  shareState: 'idle' | 'copied' | 'failed';
}) {
  const hasCash = result.cashItems.length > 0;
  const extra = [...result.assetItems, ...result.taxItems, ...result.loanItems];

  return (
    <div>
      {/* 요약 */}
      <div className="rounded-2xl bg-primary p-4 text-white">
        <p className="text-[11px] font-semibold opacity-80">내 조건 기준 1년 현금성 지원</p>
        {hasCash ? (
          <p className="mt-1 text-[28px] font-black leading-none">최대 약 {manwon(result.cashTotal)}</p>
        ) : (
          <p className="mt-1 text-[20px] font-black leading-snug">현금성 지원은 확인되지 않았습니다</p>
        )}
        <p className="mt-2 text-[10.5px] leading-relaxed opacity-80">
          {hasCash
            ? `현금성 ${result.cashItems.length}건 · 공고 기준 최대 금액입니다. 실제 수령은 심사와 예산에 따라 달라집니다.`
            : '나이·소득·주거 조건이 맞는 현금성 제도가 없습니다. 아래 대출·세금 감면과 가이드를 확인해 보세요.'}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {result.profile.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => onEdit(p.key)}
              className="rounded-full bg-white/15 px-2 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-white/25"
            >
              {p.label} <span aria-hidden="true">✎</span>
            </button>
          ))}
        </div>
      </div>

      {result.ageOutOfRange ? (
        <p className="mt-2 rounded-lg bg-amber-bg p-2.5 text-[11px] leading-relaxed text-amber">
          청년 제도는 대부분 만 39세까지입니다. 나이 제한이 없는 일반 제도만 추렸으니, 아래 가이드에서
          다른 지원 제도를 함께 확인해 보세요.
        </p>
      ) : null}

      {result.incomeUnconfirmed ? (
        <p className="mt-2 rounded-lg bg-primary-bg p-2.5 text-[11px] leading-relaxed text-primary-d">
          소득 구간을 모른다고 답하셔서, 소득 요건이 있는 제도도 함께 표시했습니다. 「소득 확인 필요」
          표시가 붙은 항목은 가구 중위소득 비율을 확인한 뒤 신청하세요.
        </p>
      ) : null}

      {/* 현금성 지원 */}
      {hasCash ? (
        <div className="mt-4">
          <h3 className="text-[13px] font-extrabold text-text">
            지금 조건으로 받을 수 있는 지원 <span className="text-primary">{result.cashItems.length}건</span>
          </h3>
          <p className="mt-0.5 text-[10.5px] text-muted">
            금액이 큰 순서입니다. 금액이 공고별로 다른 제도는 합계에서 뺐습니다. 가이드 링크에서 자격
            요건과 신청 방법을 확인하세요.
          </p>
          <div className="mt-2 space-y-2">
            {result.cashItems.map((m) => (
              <SupportCard key={m.item.id} matched={m} showTip />
            ))}
          </div>
        </div>
      ) : null}

      {/* 함께 챙길 제도 */}
      {extra.length > 0 ? (
        <div className="mt-4">
          <h3 className="text-[13px] font-extrabold text-text">
            함께 챙기면 좋은 제도 <span className="text-muted">{extra.length}건</span>
          </h3>
          <p className="mt-0.5 text-[10.5px] text-muted">
            대출·세금 감면·목돈은 위 합계에 넣지 않았습니다. 조건이 맞으면 별도로 신청하세요.
          </p>
          <div className="mt-2 space-y-2">
            {extra.map((m) => (
              <SupportCard key={m.item.id} matched={m} />
            ))}
          </div>
        </div>
      ) : null}

      {/* 신청 준비 */}
      <div className="mt-4 rounded-xl border border-line bg-[#fafbfc] p-3.5">
        <p className="text-[12px] font-extrabold text-text">신청 전에 준비할 서류 3가지</p>
        <ul className="mt-1.5 space-y-1 text-[11px] leading-relaxed text-muted">
          <li>· 주민등록등본 — 정부24에서 무료 발급, 신청일 기준 30일 이내 발급분</li>
          <li>· 소득 증빙 — 건강보험료 납부확인서 또는 소득금액증명</li>
          <li>· 임대차계약서 사본과 확정일자 — 월세·전세 지원 신청 시 필수</li>
        </ul>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold">
          <Link href="/guide/checklist" className="text-primary no-underline hover:underline">
            서류 준비 가이드 →
          </Link>
          <Link href="/guide/income-check" className="text-primary no-underline hover:underline">
            내 소득 확인 방법 →
          </Link>
          <Link href="/guide/timeline" className="text-primary no-underline hover:underline">
            신청 일정 캘린더 →
          </Link>
        </div>
      </div>

      {/* 모든 시리즈 연쇄 링크 */}
      {result.nextSteps.length > 0 ? (
        <div className="mt-4">
          <h3 className="text-[13px] font-extrabold text-text">다음 단계로 이어서 확인하세요</h3>
          <p className="mt-0.5 text-[10.5px] text-muted">
            지원금을 받은 뒤에 필요한 계산과 점검을 같은 운영자의 사이트에서 바로 할 수 있습니다.
          </p>
          <div className="mt-2 space-y-2">
            {result.nextSteps.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-line bg-surface p-3 no-underline transition-colors hover:border-primary/50 hover:bg-primary-bg/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-muted">{s.site}</span>
                  <span aria-hidden="true" className="text-[10px] text-muted">
                    ↗
                  </span>
                </div>
                <p className="mt-0.5 text-[12.5px] font-bold leading-snug text-text">{s.title}</p>
                <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted">{s.desc}</p>
              </a>
            ))}
          </div>
        </div>
      ) : null}

      {/* 저장·공유 */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onCopy}
          className="flex-1 rounded-xl border border-line bg-surface px-3 py-2.5 text-[12px] font-bold text-text transition-colors hover:border-primary/50"
        >
          결과 복사
        </button>
        <button
          type="button"
          onClick={onShare}
          className="flex-1 rounded-xl bg-primary px-3 py-2.5 text-[12px] font-bold text-white transition-colors hover:bg-primary-d"
        >
          공유하기
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="flex-1 rounded-xl border border-line bg-surface px-3 py-2.5 text-[12px] font-bold text-muted transition-colors hover:border-primary/50 hover:text-text"
        >
          다시 진단
        </button>
      </div>
      <p aria-live="polite" className="mt-1.5 min-h-4 text-[10.5px] text-green">
        {shareState === 'copied'
          ? '결과를 복사했습니다. 메모장이나 메신저에 붙여 넣으세요.'
          : shareState === 'failed'
            ? '복사에 실패했습니다. 화면을 길게 눌러 직접 복사해 주세요.'
            : ''}
      </p>

      <p className="mt-1 text-[10px] leading-relaxed text-muted">
        이 진단은 사이트 가이드에 정리된 2026년 기준 제도를 바탕으로 합니다. 제도와 금액은 공고마다
        달라지므로 최종 자격 확인과 신청은 각 기관 공식 사이트에서 진행하세요. 본 서비스는 정부·공공기관의
        공식 서비스가 아닌 비공식 민간 서비스입니다.
      </p>
    </div>
  );
}

function SupportCard({ matched, showTip = false }: { matched: MatchedSupport; showTip?: boolean }) {
  const { item, reason, incomeUnconfirmed } = matched;
  return (
    <div className="rounded-xl border border-line bg-surface p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold text-muted">
            {item.category} · {item.org}
          </p>
          <p className="text-[13px] font-extrabold leading-snug text-text">{item.name}</p>
        </div>
        <span
          className={`flex-none rounded-full px-2 py-0.5 text-[10px] font-bold ${KIND_STYLE[item.kind]}`}
        >
          {KIND_LABEL[item.kind]}
        </span>
      </div>

      <p className="mt-1 text-[12px] font-extrabold text-green">{item.amount}</p>
      <p className="mt-0.5 text-[11px] leading-relaxed text-muted">{item.summary}</p>

      <div className="mt-1.5 flex flex-wrap gap-1.5">
        <span className="rounded-md bg-primary-bg px-1.5 py-0.5 text-[10px] font-semibold text-primary-d">
          {reason}
        </span>
        {incomeUnconfirmed ? (
          <span className="rounded-md bg-amber-bg px-1.5 py-0.5 text-[10px] font-semibold text-amber">
            소득 확인 필요
          </span>
        ) : null}
      </div>

      {showTip ? (
        <p className="mt-2 rounded-lg bg-[#f7f8fa] px-2.5 py-2 text-[10.5px] leading-relaxed text-muted">
          <span className="font-bold text-text">TIP </span>
          {item.tip}
        </p>
      ) : null}

      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold">
        <Link href={item.guide.href} className="text-primary no-underline hover:underline">
          {item.guide.label} →
        </Link>
        {item.official ? (
          <a
            href={item.official.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted no-underline hover:text-primary"
          >
            {item.official.label} ↗
          </a>
        ) : null}
      </div>
    </div>
  );
}
