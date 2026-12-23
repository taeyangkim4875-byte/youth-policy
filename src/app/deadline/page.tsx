import type { Metadata } from 'next';
import { fetchLightPolicies } from '@/lib/supabase';
import PolicyCard from '@/components/PolicyCard';
import SavedConditionBanner from '@/components/SavedConditionBanner';
import Card from '@/components/Card';
import Link from 'next/link';
import { daysUntil, nowMs } from '@/lib/time';

// 배치가 하루 한 번 갱신되므로 1시간마다 ISR로 다시 만든다.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: '이번 달 마감 청년 지원금 — 놓치면 1년 기다려야',
  description:
    '지금 접수 중인 사업의 마감일을 월별로 세어보니 이번 달에 몰려 있어요. 7일 안에 끝나는 것부터 마감일이 없는 예산 소진형까지, 급한 순서대로 모았어요.',
  alternates: { canonical: '/deadline' },
  openGraph: {
    title: '이번 달 마감 청년 지원금 — 놓치면 1년 기다려야',
    description:
      '지금 접수 중인 사업의 마감일을 월별로 세어보니 이번 달에 몰려 있어요. 7일 안에 끝나는 것부터 마감일이 없는 예산 소진형까지, 급한 순서대로 모았어요.',
    url: 'https://youth.moduncalc.com/deadline',
  },
};

const MONTH_LABEL = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

export default async function DeadlinePage() {
  const policies = await fetchLightPolicies();
  const now = nowMs();

  // 남은 일수는 KST 달력 날짜 기준(마감일 당일 = 0, 다음 날부터 음수).
  const upcoming = policies
    .filter((p) => p.status === 'active' && p.apply_end && daysUntil(p.apply_end, now) !== null)
    .map((p) => ({ policy: p, daysLeft: daysUntil(p.apply_end, now) as number }))
    .filter((x) => x.daysLeft >= 0)
    .sort((a, b) => {
      if (a.daysLeft !== b.daysLeft) return a.daysLeft - b.daysLeft;
      return (a.policy.apply_end ?? '').localeCompare(b.policy.apply_end ?? '');
    });

  const urgent = upcoming.filter((x) => x.daysLeft <= 30);
  const within7 = urgent.filter((x) => x.daysLeft <= 7);
  const within30 = urgent.filter((x) => x.daysLeft > 7);

  // 30일 이내 마감은 같은 날짜에 수백 건이 몰리기도 한다(예: 12월 31일 마감 200여 건).
  // 카드 한 장마다 요약·지원내용·버튼이 들어가 HTML 이 1MB 를 넘었으므로,
  // 날짜별로 묶고 큰 묶음은 앞의 몇 건만 카드로, 나머지는 가벼운 링크 목록으로 그린다.
  const FEATURED_PER_DATE = 3;
  const groupsByDate: { date: string; label: string; items: typeof within30 }[] = [];
  for (const item of within30) {
    const date = (item.policy.apply_end ?? '').slice(0, 10);
    const found = groupsByDate.find((g) => g.date === date);
    if (found) found.items.push(item);
    else
      groupsByDate.push({
        date,
        label: `${Number(date.slice(5, 7))}월 ${Number(date.slice(8, 10))}일`,
        items: [item],
      });
  }

  // 마감일이 언제 몰리는지: 다음 4개월의 접수 마감 건수 (KST 기준 달력)
  const kstNow = new Date(now + 9 * 60 * 60 * 1000);
  const kstYear = kstNow.getUTCFullYear();
  const kstMonth = kstNow.getUTCMonth(); // 0~11
  const monthBuckets: { key: string; label: string; count: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(Date.UTC(kstYear, kstMonth + i, 1));
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
    monthBuckets.push({
      key,
      label: i === 0 ? '이번 달' : MONTH_LABEL[d.getUTCMonth()],
      count: upcoming.filter((x) => (x.policy.apply_end ?? '').startsWith(key)).length,
    });
  }
  const maxMonth = Math.max(...monthBuckets.map((b) => b.count), 1);

  const openEnded = policies.filter((p) => p.status === 'active' && !p.apply_end).length;
  const totalActive = policies.filter((p) => p.status === 'active').length;

  return (
    <>
      <nav aria-label="위치" className="mb-3 text-[11.5px] text-muted">
        <Link href="/" className="text-muted no-underline hover:text-primary">홈</Link>
        <span className="mx-1">/</span>
        <span className="text-text">마감 임박</span>
      </nav>

      <h1 className="text-[22px] font-extrabold leading-tight mb-1">
        마감 임박 정책
      </h1>
      <p className="text-[13px] text-muted mb-4">
        놓치면 다음 모집까지 기다려야 합니다. 서둘러 확인하세요.
      </p>

      <SavedConditionBanner context="deadline" />

      {urgent.length > 0 && (
        <Card>
          <h2 className="text-[13px] font-extrabold text-text mb-2">언제 마감이 몰릴까</h2>
          <p className="text-[11.5px] text-muted leading-relaxed mb-3">
            지금 접수 중인 사업 {upcoming.length}건의 마감일을 월별로 세어 봤습니다. 마감이 몰리는
            달에는 접수 사이트가 느려지고 서류 확인도 밀리니, 여유 있게 준비하세요.
          </p>
          <div className="space-y-2">
            {monthBuckets.map((bucket) => (
              <div key={bucket.key} className="flex items-center gap-2">
                <span className="w-14 shrink-0 text-[11.5px] text-muted">{bucket.label}</span>
                <div className="flex-1 h-3 rounded-full bg-[#F1F3F7] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${Math.round((bucket.count / maxMonth) * 100)}%` }}
                  />
                </div>
                <span className="w-10 shrink-0 text-right text-[11.5px] font-semibold text-text">
                  {bucket.count}건
                </span>
              </div>
            ))}
          </div>
          {openEnded > 0 && (
            <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
              한편 전체 {totalActive.toLocaleString('ko-KR')}건 가운데 {openEnded.toLocaleString('ko-KR')}건은
              공고에 마감일이 적혀 있지 않습니다. 상시·수시 모집이거나 기관이 따로 공고하는
              사업이라, 마감일이 없다고 해서 언제든 받을 수 있다는 뜻은 아닙니다. 예산이 차면
              조기에 닫히므로 이런 사업부터 신청하시는 편이 안전합니다.
            </p>
          )}
        </Card>
      )}

      {within7.length > 0 && (
        <>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[13px] font-extrabold text-text">7일 이내 마감</span>
            <span className="text-[11px] font-bold text-white bg-primary px-1.5 py-0.5 rounded">{within7.length}건</span>
          </div>
          <div className="space-y-2 mb-5">
            {within7.map(({ policy, daysLeft }) => (
              <div key={policy.id} className="relative">
                <div className="absolute top-3 right-3 z-10 text-[10px] font-bold text-white bg-amber px-1.5 py-0.5 rounded">
                  {daysLeft <= 0 ? 'D-day' : `D-${daysLeft}`}
                </div>
                <PolicyCard policy={policy} actions="compare" />
              </div>
            ))}
          </div>
        </>
      )}

      {within30.length > 0 && (
        <>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[13px] font-extrabold text-text">30일 이내 마감</span>
            <span className="text-[11px] font-bold text-white bg-muted px-1.5 py-0.5 rounded">{within30.length}건</span>
          </div>
          <div className="space-y-4 mb-4">
            {groupsByDate.map((group) => {
              const featured = group.items.slice(0, FEATURED_PER_DATE);
              const rest = group.items.slice(FEATURED_PER_DATE);
              const daysLeft = group.items[0].daysLeft;
              return (
                <section key={group.date} aria-label={`${group.label} 마감`}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="text-[12.5px] font-extrabold text-text">
                      {group.label} 마감
                    </h3>
                    <span className="text-[10.5px] font-bold text-muted">{group.items.length}건</span>
                    <span className="ml-auto text-[10px] font-bold text-primary bg-primary-bg px-1.5 py-0.5 rounded">
                      {daysLeft <= 0 ? 'D-day' : `D-${daysLeft}`}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {featured.map(({ policy }) => (
                      <PolicyCard key={policy.id} policy={policy} actions="compare" />
                    ))}
                  </div>
                  {rest.length > 0 && (
                    <details className="mt-2 rounded-xl border border-line bg-surface">
                      <summary className="cursor-pointer px-3 py-2.5 text-[12px] font-bold text-primary">
                        {group.label} 마감 나머지 {rest.length}건 펼치기
                      </summary>
                      <ul className="m-0 list-none divide-y divide-line border-t border-line p-0">
                        {rest.map(({ policy }) => (
                          <li key={policy.id}>
                            <Link
                              href={`/policy/${policy.id}`}
                              className="flex items-center gap-2 px-3 py-2 text-[12px] text-text no-underline hover:text-primary"
                            >
                              <span className="min-w-0 flex-1 truncate font-semibold">{policy.name}</span>
                              <span className="shrink-0 text-[10.5px] text-muted">
                                {(policy.regions ?? []).includes('전국')
                                  ? '전국'
                                  : (policy.regions ?? [])[0] ?? ''}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="border-t border-line px-3 py-2">
                        <Link
                          href="/policies?order=deadline"
                          className="text-[11.5px] font-semibold text-primary no-underline hover:underline"
                        >
                          전체 정책을 마감 임박순으로 보기 →
                        </Link>
                      </div>
                    </details>
                  )}
                </section>
              );
            })}
          </div>
        </>
      )}

      {urgent.length === 0 && (
        <div className="text-center py-10">
          <p className="text-[14px] font-semibold text-text mb-1">30일 내 마감 정책이 없습니다</p>
          <p className="text-[12px] text-muted mb-4">
            {policies.length === 0
              ? '정책 데이터가 연결되면 여기에 표시됩니다. 그동안은 가이드에서 확인하실 수 있어요.'
              : '정책이 새로 등록되면 여기에 표시됩니다.'}
          </p>
          <Link
            href="/guide"
            className="inline-block px-4 py-2.5 bg-primary text-white text-[12.5px] font-bold rounded-lg no-underline hover:bg-primary-d transition-colors"
          >
            가이드 전체 보기 →
          </Link>
        </div>
      )}

      <Card>
        <h2 className="text-base font-bold mb-2">마감을 놓치지 않는 세 가지 원칙</h2>
        <ol className="space-y-3">
          {[
            {
              t: '마감일이 없는 사업을 먼저 신청하세요',
              d: '위에서 본 것처럼 접수 중인 사업의 상당수는 마감일이 공고에 없습니다. 예산 소진형 사업은 마감일보다 먼저 닫히므로, 날짜가 정해진 사업 뒤로 미루면 기회를 잃기 쉽습니다.',
            },
            {
              t: '서류 발급에 걸리는 시간을 빼고 역산하세요',
              d: '주민등록등본·소득금액증명원은 당일 발급되지만, 회사 재직증명서나 학교 증명서는 며칠 걸리기도 합니다. 마감 사흘 전에 시작하면 늦을 수 있으니, 서류부터 확인하세요.',
            },
            {
              t: '마감일에는 오전에 접수하세요',
              d: '접수 마지막 날 저녁에는 신청이 몰려 사이트가 느려지거나, 서류 보완 요청을 받을 시간이 남지 않습니다. 하루 이틀 앞당겨 접수하면 보완할 여유가 생깁니다.',
            },
          ].map((item, idx) => (
            <li key={idx} className="flex gap-3 items-start">
              <span className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-bg text-primary text-[11px] font-bold shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-text">{item.t}</p>
                <p className="text-[11.5px] text-muted mt-0.5 leading-relaxed">{item.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
          <Link href="/guide/timeline" className="text-[12px] font-semibold text-primary no-underline hover:underline">
            2026년 신청 캘린더 →
          </Link>
          <Link href="/guide/overlap" className="text-[12px] font-semibold text-primary no-underline hover:underline">
            중복 수혜 기준표 →
          </Link>
          <Link href="/guide/checklist" className="text-[12px] font-semibold text-primary no-underline hover:underline">
            서류 준비 체크리스트 →
          </Link>
        </div>
      </Card>
    </>
  );
}
