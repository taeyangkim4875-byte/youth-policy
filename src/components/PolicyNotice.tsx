import Link from 'next/link';
import Card from '@/components/Card';

/**
 * 정책 데이터가 아직 연결되지 않았을 때 보여 주는 안내.
 *
 * Supabase 키가 없거나 DB가 응답하지 않으면 정책 목록이 비어 있습니다.
 * 이때 샘플 정책을 진짜처럼 보여 주면 이용자가 실제로 없는 제도를 신청하려
 * 하게 되므로, 대신 준비 중임을 밝히고 가이드로 보냅니다.
 */
export default function PolicyNotice({
  context = 'home',
}: {
  context?: 'home' | 'list' | 'deadline';
}) {
  const title =
    context === 'deadline'
      ? '마감 일정을 아직 불러오지 못했습니다'
      : '정책 목록을 준비하고 있습니다';

  return (
    <Card className="text-center">
      <p className="text-[14px] font-extrabold text-text mb-1.5">{title}</p>
      <p className="text-[12px] text-muted leading-relaxed mb-3">
        {context === 'home' ? (
          <>
            실시간 정책 목록만 아직 연결되지 않았습니다. 위의 1분 진단은 그대로 동작하니
            <br />
            진단 결과에서 가이드로 이어서 확인하실 수 있어요.
          </>
        ) : (
          <>
            지금은 실시간 정책 데이터가 연결되지 않았습니다.
            <br />
            그동안은 정리해 둔 가이드에서 확인하실 수 있어요.
          </>
        )}
      </p>
      <Link
        href="/guide"
        className="inline-block px-4 py-2.5 bg-primary text-white text-[13px] font-bold rounded-lg no-underline hover:bg-primary-d transition-colors"
      >
        가이드 19편 보기 →
      </Link>
      <p className="text-[11px] text-muted mt-3 mb-1">
        빠르게 알고 싶으신 제도가 있다면{' '}
        <Link href="/contact" className="text-primary font-semibold">
          문의하기
        </Link>
        로 알려주세요.
      </p>
    </Card>
  );
}
