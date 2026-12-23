'use client';

import { useCallback, useState, useEffect } from 'react';
import Link from 'next/link';
import Card, { SectionTitle } from '@/components/Card';
import PolicyCard from '@/components/PolicyCard';
import { SIDO, SIGUNGU } from '@/lib/regions';
import type { MatchSummary, PolicyLight, UserCondition } from '@/lib/types';
import type { SmartResult } from '@/lib/recommend';
import type { MatchResponse } from '@/lib/matchApi';
import { daysUntil, nowMs } from '@/lib/time';
import {
  RESET_EVENT,
  RUN_MATCH_EVENT,
  clearCondition,
  loadCondition,
  saveCondition,
} from '@/lib/savedCondition';

const EMPLOYMENT_OPTIONS = [
  { value: '미취업', label: '미취업·구직중' },
  { value: '재직', label: '재직중' },
  { value: '재학', label: '재학중' },
  { value: '창업', label: '창업' },
];

const INCOME_OPTIONS = [
  { value: 60, label: '중위 60% 이하' },
  { value: 100, label: '중위 100% 이하' },
  { value: 150, label: '중위 150% 이하' },
  { value: 999, label: '해당 없음' },
];

const EDUCATION_OPTIONS = [
  { value: '', label: '선택 안함' },
  { value: '고졸 이하', label: '고졸 이하' },
  { value: '대학 재학', label: '대학 재학' },
  { value: '대졸', label: '대졸' },
  { value: '석박사', label: '석박사' },
];

const CAT_COLORS: Record<string, string> = {
  '주거': 'bg-primary-bg text-primary',
  '취업': 'bg-[#e0f2fe] text-[#0369a1]',
  '금융·자산': 'bg-green-bg text-green',
  '교육': 'bg-[#f3e8ff] text-[#7c3aed]',
  '복지·문화': 'bg-[#fce7f3] text-[#be185d]',
  '기타': 'bg-[#f3f5f9] text-[#4e5968]',
};

const INTEREST_OPTIONS = [
  { value: '주거', label: '주거' },
  { value: '취업', label: '취업' },
  { value: '금융·자산', label: '금융·자산' },
  { value: '교육', label: '교육' },
  { value: '복지·문화', label: '복지·문화' },
];

const inputCls =
  'w-full py-2.5 px-3 border border-line rounded-[var(--radius-sm)] text-[13px] bg-white font-semibold text-text outline-none focus:border-primary';
const chipCls = (on: boolean) =>
  `inline-flex min-h-[38px] items-center justify-center px-3 py-2 border rounded-lg text-[12px] font-medium cursor-pointer transition-all ${
    on
      ? 'bg-primary/10 border-primary text-primary font-bold'
      : 'border-line bg-white text-muted hover:border-line2 hover:text-text'
  }`;
const sectionLabel = 'block text-[12px] font-bold text-text mb-1.5';

const EMPTY_SUMMARY: MatchSummary = { topCats: [], deadlineSoonCount: 0 };
const EMPTY_RECOMMEND: SmartResult = { picks: [], tip: '' };

export default function MatchingForm() {
  const currentYear = new Date().getFullYear();

  const [birthYear, setBirthYear] = useState<number>(2000);
  const [sido, setSido] = useState('');
  const [sigungu, setSigungu] = useState('');
  const [employment, setEmployment] = useState('');
  const [incomePct, setIncomePct] = useState<number>(0);
  const [education, setEducation] = useState('');
  const [married, setMarried] = useState<boolean | undefined>(undefined);
  const [homeless, setHomeless] = useState<boolean | undefined>(undefined);
  const [interests, setInterests] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [listCat, setListCat] = useState('전체');
  const [listPage, setListPage] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  // 매칭은 서버(/api/match)가 한다. 정책 2,300여 건을 브라우저로 내려받지 않는다.
  const [response, setResponse] = useState<MatchResponse | null>(null);
  const [matching, setMatching] = useState(false);
  const [matchError, setMatchError] = useState('');

  // localStorage에서 조건 불러오기
  // 저장값은 브라우저에만 있어서 렌더 중에 읽으면 서버 HTML과 달라진다(하이드레이션 불일치).
  // 마운트 뒤 한 번 채우는 이 방식이 맞아, effect 안의 setState 경고만 예외로 둔다.
  useEffect(() => {
    const saved = loadCondition();
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBirthYear(saved.birthYear);
      setSido(saved.sido);
      setSigungu(saved.sigungu);
      setEmployment(saved.employment);
      setIncomePct(saved.incomePct);
      setEducation(saved.education);
      setMarried(saved.married);
      setHomeless(saved.homeless);
      setInterests(saved.interests || []);
      setHasSaved(true);
    }
    setLoaded(true);
  }, []);

  const age = currentYear - birthYear;
  const canSubmit = birthYear > 0 && sido !== '' && employment !== '' && incomePct > 0;

  const condition: UserCondition = {
    birthYear, sido, sigungu, employment, incomePct,
    education: education || undefined,
    married,
    homeless,
    interests: interests.length > 0 ? interests : undefined,
  };

  const matchResults: PolicyLight[] = submitted && !matching ? response?.items ?? [] : [];
  const summary: MatchSummary = response?.summary ?? EMPTY_SUMMARY;
  const recommend: SmartResult = response?.recommend ?? EMPTY_RECOMMEND;

  /** 서버에 조건을 보내 매칭 결과를 받아 온다. */
  const runMatch = useCallback(async (cond: UserCondition) => {
    setMatching(true);
    setMatchError('');
    try {
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cond),
      });
      if (!res.ok) throw new Error('match failed');
      setResponse((await res.json()) as MatchResponse);
    } catch {
      setResponse(null);
      setMatchError('결과를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setMatching(false);
    }
  }, []);

  // 재방문 배너의 '내 조건으로 다시 찾기'를 받아 저장된 조건으로 바로 찾아 준다.
  useEffect(() => {
    const handleRun = () => {
      const saved = loadCondition();
      if (!saved) return;
      setSubmitted(true);
      void runMatch({ ...saved, interests: saved.interests ?? [] });
    };
    window.addEventListener(RUN_MATCH_EVENT, handleRun);
    return () => window.removeEventListener(RUN_MATCH_EVENT, handleRun);
  }, [runMatch]);

  const handleSubmit = () => {
    if (!canSubmit || matching) return;
    setSubmitted(true);
    saveCondition({
      birthYear, sido, sigungu, employment, incomePct, education,
      married, homeless, interests, savedAt: new Date().toISOString(),
    });
    setHasSaved(true);
    void runMatch(condition);
  };

  const toggleInterest = (v: string) => {
    setInterests(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v]);
    setSubmitted(false);
  };

  const resetForm = () => {
    setSubmitted(false);
    setMatchError('');
    setListCat('전체');
    setListPage(1);
  };

  /** 입력한 조건과 저장된 조건을 모두 지웁니다. 퀵매치(지역·상황)에도 알립니다. */
  const resetAll = () => {
    clearCondition();
    setBirthYear(2000);
    setSido('');
    setSigungu('');
    setEmployment('');
    setIncomePct(0);
    setEducation('');
    setMarried(undefined);
    setHomeless(undefined);
    setInterests([]);
    setSubmitted(false);
    setListCat('전체');
    setListPage(1);
    setHasSaved(false);
    try {
      window.dispatchEvent(new Event(RESET_EVENT));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {}
  };

  return (
    <>
      <div id="match" className="scroll-mt-[104px]">
      <Card>
        <SectionTitle>조건 입력</SectionTitle>

        {/* 기본 정보 */}
        <div className="space-y-3">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label className={sectionLabel}>출생연도</label>
              {birthYear >= 1970 && (
                <span className="tnum text-[11px] font-bold text-primary">만 {age}세</span>
              )}
            </div>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="bday-year"
              enterKeyHint="done"
              value={birthYear || ''}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
                setBirthYear(digits ? Number(digits) : 0);
                resetForm();
              }}
              placeholder="예: 2000"
              aria-label="출생연도"
              className={inputCls + ' tnum'}
            />
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="text-[10.5px] text-muted">빠른 선택</span>
              {[24, 27, 30, 33].map((a) => {
                const year = currentYear - a;
                return (
                  <button
                    key={a}
                    type="button"
                    onClick={() => {
                      setBirthYear(year);
                      resetForm();
                    }}
                    className={`tnum rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                      birthYear === year
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-line bg-white text-muted hover:border-primary/40 hover:text-primary'
                    }`}
                  >
                    {year}년생
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className={sectionLabel}>거주 지역</label>
            <div className="flex gap-1.5">
              <select
                value={sido}
                onChange={(e) => { setSido(e.target.value); setSigungu(''); resetForm(); }}
                className={inputCls + ' flex-1 appearance-none'}
              >
                <option value="">시/도</option>
                {SIDO.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <select
                value={sigungu}
                onChange={(e) => { setSigungu(e.target.value); resetForm(); }}
                disabled={!sido}
                className={inputCls + ' flex-1 appearance-none'}
              >
                <option value="">시/군/구</option>
                {sido && SIGUNGU[sido]?.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={sectionLabel}>현재 상태</label>
              <select
                value={employment}
                onChange={(e) => { setEmployment(e.target.value); resetForm(); }}
                className={inputCls + ' appearance-none'}
              >
                <option value="">선택</option>
                {EMPLOYMENT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={sectionLabel}>최종 학력</label>
              <select
                value={education}
                onChange={(e) => { setEducation(e.target.value); resetForm(); }}
                className={inputCls + ' appearance-none'}
              >
                {EDUCATION_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 구분선 */}
        <div className="border-t border-line my-3" />

        {/* 소득·주거·결혼 */}
        <div className="space-y-3">
          <div>
            <label className={sectionLabel}>가구 소득 수준</label>
            <div className="flex flex-wrap gap-1.5">
              {INCOME_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  onClick={() => { setIncomePct(o.value); resetForm(); }}
                  className={chipCls(incomePct === o.value)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={sectionLabel}>결혼 여부</label>
              <div className="flex gap-1.5">
                {[
                  { value: false, label: '미혼' },
                  { value: true, label: '기혼' },
                ].map((o) => (
                  <button
                    key={String(o.value)}
                    onClick={() => { setMarried(o.value as boolean); resetForm(); }}
                    className={chipCls(married === o.value) + ' flex-1 whitespace-nowrap px-2'}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={sectionLabel}>주택 소유</label>
              <div className="flex gap-1.5">
                {[
                  { value: true, label: '무주택' },
                  { value: false, label: '유주택' },
                ].map((o) => (
                  <button
                    key={String(o.value)}
                    onClick={() => { setHomeless(o.value as boolean); resetForm(); }}
                    className={chipCls(homeless === o.value) + ' flex-1 whitespace-nowrap px-2'}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 구분선 */}
        <div className="border-t border-line my-3" />

        {/* 관심 분야 */}
        <div>
          <label className={sectionLabel}>관심 분야 (복수 선택)</label>
          <div className="flex flex-wrap gap-1.5">
            {INTEREST_OPTIONS.map((o) => (
              <button
                key={o.value}
                onClick={() => toggleInterest(o.value)}
                className={chipCls(interests.includes(o.value))}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!canSubmit || matching}
          className={`mt-4 min-h-[48px] w-full rounded-[var(--radius-sm)] text-[14px] font-bold text-white transition-colors ${
            canSubmit && !matching ? 'bg-primary hover:bg-primary-d' : 'bg-line text-muted cursor-not-allowed'
          }`}
        >
          {matching ? '조건에 맞는 정책을 찾는 중…' : '내 정책 찾기'}
        </button>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <p className="text-[11px] text-muted leading-relaxed">
            {loaded && hasSaved
              ? '지난번에 입력한 조건을 불러왔습니다. 브라우저에만 저장됩니다.'
              : '조건은 브라우저에만 저장되어 다음 방문 시 자동 입력됩니다.'}
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="shrink-0 text-[12px] font-bold px-3 py-1.5 rounded-lg border border-line text-muted hover:text-primary hover:border-primary transition-colors"
          >
            조건 초기화
          </button>
        </div>
      </Card>
      </div>

      {/* 매칭 결과 */}
      {submitted && matching && (
        <div className="mt-3 text-center py-10 bg-surface border border-line rounded-[var(--radius)]">
          <p className="text-[13px] font-semibold text-text">조건에 맞는 정책을 찾고 있습니다…</p>
          <p className="text-[11.5px] text-muted mt-1">잠시만 기다려 주세요.</p>
        </div>
      )}

      {submitted && !matching && matchError && (
        <div className="mt-3 text-center py-8 bg-surface border border-line rounded-[var(--radius)]">
          <p className="text-[13px] text-muted">{matchError}</p>
          <button
            onClick={() => void runMatch(condition)}
            className="mt-2 text-[12px] font-semibold text-primary underline underline-offset-2"
          >
            다시 시도
          </button>
        </div>
      )}

      {submitted && !matching && !matchError && (
        <div className="mt-3" aria-live="polite">
          {/* 결과 요약 카드 */}
          {matchResults.length > 0 && (
            <div className="bg-primary text-white rounded-[var(--radius)] p-4 mb-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[12px] font-semibold opacity-80">
                  {sido}{sigungu ? ` ${sigungu}` : ''} · 만 {age}세 기준
                </p>
                <button
                  type="button"
                  onClick={() => document.getElementById('match')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="shrink-0 rounded-md bg-white/15 px-2 py-1 text-[10.5px] font-bold text-white"
                >
                  조건 바꾸기
                </button>
              </div>
              <p className="mt-1 tnum text-[30px] font-extrabold leading-none break-keep">
                {matchResults.length}건
              </p>
              <p className="mt-1 text-[13px] font-bold leading-snug break-keep">
                내 조건에 맞는 정책을 찾았습니다
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed opacity-80 break-keep">
                입력한 조건과 신청 가능성을 대조해 추린 결과입니다. 조건을 더 넣을수록 정확해집니다.
              </p>

              {summary.topCats.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {summary.topCats.map(([cat, count]) => (
                    <span key={cat} className="text-[11px] font-semibold bg-white/15 rounded-md px-2 py-1">
                      {cat} {count}건
                    </span>
                  ))}
                </div>
              )}

              {summary.deadlineSoonCount > 0 && (
                <div className="mt-3 bg-white/15 rounded-lg p-2.5">
                  <p className="text-[12px] font-bold">
                    30일 내 마감 <span className="tnum">{summary.deadlineSoonCount}</span>건
                  </p>
                  <p className="text-[11px] opacity-80 mt-0.5">
                    놓치면 다음 모집까지 기다려야 합니다
                  </p>
                  <Link
                    href="/policies?mine=1&order=deadline"
                    className="mt-1.5 inline-block text-[11px] font-bold text-white underline underline-offset-2"
                  >
                    마감 임박순으로 보기 →
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* 맞춤 추천 TOP 5 */}
          {recommend.picks.length > 0 && (
            <div className="mb-3">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <p className="text-[14px] font-extrabold text-text">
                  맞춤 추천 TOP {recommend.picks.length}
                </p>
                <p className="min-w-0 text-[10.5px] leading-snug text-muted break-keep">{recommend.tip}</p>
              </div>

              <div className="space-y-2.5">
                {recommend.picks.map((pick, i) => {
                  const p = matchResults[pick.idx];
                  if (!p) return null;
                  const catColor = CAT_COLORS[p.category] || 'bg-primary-bg text-primary';
                  const dd = daysUntil(p.apply_end, nowMs());

                  return (
                    <div key={pick.idx} className="bg-surface border border-line rounded-[var(--radius)] p-4">
                      {/* 헤더: 순위 + 카테고리 + 추천 이유 */}
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                          pick.priority === '높음' ? 'bg-primary text-white' : 'bg-line text-muted'
                        }`}>
                          {i + 1}
                        </span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${catColor}`}>
                          {p.category}
                        </span>
                        <span className="text-[10px] font-semibold text-primary bg-primary-bg px-1.5 py-0.5 rounded-md">
                          {pick.reason}
                        </span>
                        {dd !== null && dd >= 0 && dd <= 30 && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-bg text-amber ml-auto">
                            {dd === 0 ? 'D-day' : `D-${dd}`}
                          </span>
                        )}
                      </div>

                      {/* 정책명 */}
                      <h3 className="text-[14px] font-extrabold text-text leading-snug mb-1.5">
                        {p.name}
                      </h3>

                      {/* 요약 */}
                      <p className="text-[12px] text-muted leading-relaxed mb-2">
                        {p.summary}
                      </p>

                      {/* 혜택 */}
                      <div className="bg-green-bg/60 rounded-lg px-3 py-2 mb-3">
                        <p className="text-[12px] font-semibold text-green leading-relaxed">
                          {p.benefit}
                        </p>
                      </div>

                      {/* 메타 정보 */}
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted mb-3">
                        {p.org_name && <span>{p.org_name}</span>}
                        {p.min_age != null && p.max_age != null && (
                          <span>만 {p.min_age}~{p.max_age}세</span>
                        )}
                        {p.regions && p.regions.length > 0 && (
                          <span>{p.regions.includes('전국') ? '전국' : p.regions[0]}</span>
                        )}
                        {p.apply_end && (
                          <span>마감 {p.apply_end.replace(/-/g, '.')}</span>
                        )}
                      </div>

                      {/* 신청 방법 + 링크 */}
                      <div className="flex gap-2">
                        <Link
                          href={`/policy/${p.id}`}
                          className="flex-1 py-2.5 text-center bg-primary text-white text-[12px] font-bold rounded-lg hover:bg-primary-d transition-colors no-underline"
                        >
                          자세히 보기
                        </Link>
                        {p.apply_url && (
                          <a
                            href={p.apply_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2.5 text-center border border-primary text-primary text-[12px] font-bold rounded-lg hover:bg-primary-bg transition-colors no-underline"
                          >
                            바로 신청하기
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 전체 정책 목록 */}
          {matchResults.length > 0 && (() => {
            const CATS = ['전체', ...Object.keys(CAT_COLORS)];
            const catCounts: Record<string, number> = { '전체': matchResults.length };
            matchResults.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
            const filtered = listCat === '전체' ? matchResults : matchResults.filter(p => p.category === listCat);
            const PAGE_SIZE = 20;
            const paged = filtered.slice(0, listPage * PAGE_SIZE);
            const hasMore = paged.length < filtered.length;

            return (
              <>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-[16px] font-extrabold">
                    전체 정책 <span className="text-primary">{filtered.length}건</span>
                  </h2>
                  <span className="text-[11px] text-muted">만 {age}세 · {sido}</span>
                </div>

                {/* 카테고리 필터 */}
                <div className="flex gap-1.5 overflow-x-auto pb-1 mb-2 no-scrollbar">
                  {CATS.map(c => (
                    <button
                      key={c}
                      onClick={() => { setListCat(c); setListPage(1); }}
                      className={`shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                        listCat === c
                          ? 'bg-primary text-white border-primary'
                          : 'border-line text-muted hover:border-primary/30 hover:text-text'
                      }`}
                    >
                      {c} <span className="opacity-60">{catCounts[c] || 0}</span>
                    </button>
                  ))}
                </div>

                {filtered.length === 0 ? (
                  <Card>
                    <div className="text-center py-4">
                      <p className="text-[13px] text-muted">
                        해당 카테고리에 맞는 정책이 없습니다.
                      </p>
                    </div>
                  </Card>
                ) : (
                  <>
                    <div className="space-y-2">
                      {paged.map(p => (
                        <PolicyCard key={p.id} policy={p} />
                      ))}
                    </div>
                    {hasMore && (
                      <button
                        onClick={() => setListPage(prev => prev + 1)}
                        className="w-full mt-2 py-3 border border-line rounded-xl text-[13px] font-semibold text-muted hover:text-primary hover:border-primary/30 transition-colors"
                      >
                        더보기 ({paged.length} / {filtered.length})
                      </button>
                    )}
                    {!hasMore && filtered.length > PAGE_SIZE && (
                      <p className="text-center text-[11px] text-muted mt-2">
                        전체 {filtered.length}개 정책을 모두 표시했습니다.
                      </p>
                    )}
                  </>
                )}
              </>
            );
          })()}
        </div>
      )}

    </>
  );
}
