import type { Metadata } from 'next';
import { Suspense } from 'react';
import { fetchAllPolicies } from '@/lib/supabase';
import PolicyList from './PolicyList';
import PolicyNotice from '@/components/PolicyNotice';

// 배치가 하루 한 번 갱신되므로 1시간마다 ISR로 다시 만든다.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: '전체 정책 목록',
  description:
    '주거, 취업, 금융, 교육, 복지 등 분야별 청년 지원정책을 한눈에 확인하세요.',
};

export default async function PoliciesPage() {
  const policies = await fetchAllPolicies();

  return (
    <>
      <div className="mb-5">
        <h1 className="text-[22px] font-extrabold leading-tight">
          청년정책 <span className="text-primary">전체 목록</span>
        </h1>
        <p className="text-[13px] text-muted mt-1.5">
          분야별로 현재 신청 가능한 청년 정책을 확인하세요.
        </p>
      </div>

      {policies.length > 0 ? (
        <Suspense fallback={<div className="text-sm text-muted">불러오는 중...</div>}>
          <PolicyList policies={policies} />
        </Suspense>
      ) : (
        <PolicyNotice context="list" />
      )}
    </>
  );
}
