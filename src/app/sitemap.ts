import type { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';
import { policyQuality, sitemapPriority, type QualityInput } from '@/lib/editorial';

// 정책 URL 목록도 배치 갱신을 따라가도록 1시간마다 다시 만든다.
export const revalidate = 3600;

const PAGE_SIZE = 1000;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://youth.moduncalc.com';
  const now = new Date().toISOString();

  // 정적 페이지
  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${base}/policies`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/guide`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/guide/housing`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/guide/seoul`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/guide/finance`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/guide/overlap`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/guide/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/guide/first-independence`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/job-seeker`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/first-job`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/newlywed`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/gyeonggi`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/busan`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/housing-loan`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/savings-compare`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/checklist`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/guide/timeline`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/guide/income-check`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/guide/common-mistakes`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/guide/rejection-reasons`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/guide/apply-experience`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/guide/housing-compare-2026`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/guide/median-income-2026`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/guide/youth-startup-support`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/guide/after-receipt`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/deadline`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${base}/disclaimer`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];

  // 동적: 정책별 페이지
  const policyPages: MetadataRoute.Sitemap = [];

  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      // Supabase 는 기본 1,000행까지만 돌려주므로 끝까지 페이징한다.
      // (예전에는 이 기본값 때문에 정책 2,000여 건 중 1,000건만 사이트맵에 들어갔다.)
      type Row = QualityInput & { id: string; updated_at: string | null };
      const rows: Row[] = [];
      for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await supabase
          .from('policies')
          .select('id, updated_at, summary, benefit, how_to_apply, raw_eligibility, min_age, max_age, apply_url, apply_end')
          .eq('status', 'active')
          // updated_at 이 같은 정책이 수백 건이라 정렬 기준을 id 로 고정해야
          // 페이지 사이에 같은 정책이 두 번 나오거나 빠지지 않는다.
          .order('updated_at', { ascending: false })
          .order('id', { ascending: true })
          .range(from, from + PAGE_SIZE - 1);

        if (error || !data || data.length === 0) break;
        rows.push(...(data as unknown as Row[]));
        if (data.length < PAGE_SIZE) break;
      }

      for (const row of rows) {
        // 원문이 지나치게 빈약한 페이지는 색인 대상에서 뺀다(페이지 자체는 noindex, follow).
        if (policyQuality(row).thin) continue;
        policyPages.push({
          url: `${base}/policy/${row.id}`,
          lastModified: row.updated_at ?? now,
          changeFrequency: 'weekly',
          priority: sitemapPriority(row),
        });
      }
    }
  } catch {
    // Supabase 미연결·오류 시에는 정책 URL 을 넣지 않습니다.
    // 실제로 열리지 않는 주소를 사이트맵에 넣으면 검토·색인에 불리합니다.
  }

  return [...staticPages, ...policyPages];
}
