import type { PolicyLight } from './types';
import { daysUntil } from './time';

/**
 * 정책 목록(/policies)의 필터 로직.
 * 서버 API 라우트와 목록 컴포넌트가 같은 규칙을 쓰도록 여기 한 곳에 둔다.
 */

export const LIST_PAGE_SIZE = 30;

export const LIST_CATEGORIES = ['전체', '주거', '취업', '금융·자산', '교육', '복지·문화', '기타'];

export const LIST_REGIONS = [
  '전체', '서울특별시', '경기도', '인천광역시', '부산광역시', '대구광역시',
  '대전광역시', '울산광역시', '세종특별자치시',
  '강원특별자치도', '충청북도', '충청남도', '전북특별자치도',
  '전남광주통합특별시', '경상북도', '경상남도', '제주특별자치도',
];

export const REGION_SHORT: Record<string, string> = {
  '서울특별시': '서울', '경기도': '경기', '인천광역시': '인천',
  '부산광역시': '부산', '대구광역시': '대구',
  '대전광역시': '대전', '울산광역시': '울산', '세종특별자치시': '세종',
  '강원특별자치도': '강원', '충청북도': '충북', '충청남도': '충남',
  '전북특별자치도': '전북', '전남광주통합특별시': '전남광주', '경상북도': '경북',
  '경상남도': '경남', '제주특별자치도': '제주',
};

const CENTRAL_ORGS = [
  '고용노동부', '중소벤처기업부', '교육부', '외교부', '보건복지부', '국토교통부',
  '여성가족부', '농림축산식품부', '과학기술정보통신부', '국가보훈부', '문화체육관광부',
  '산업통상자원부', '행정안전부', '환경부', '법무부', '국방부', '통일부',
  '정부산하기관및위원회', '해양수산부', '산림청', '병무청', '특허청', '지식재산처',
  '국가유산청', '식품의약품안전처', '재외동포청', '기상청', '농촌진흥청',
  '방위사업청', '통계청', '조달청', '해양경찰청', '공정거래위원회',
  '새만금개발청', '행정중심복합도시건설청',
];

/** 오늘 날짜(KST, YYYY-MM-DD). 서버·브라우저가 같은 기준을 쓰도록 직접 계산한다. */
export function kstToday(): string {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** 지금 신청할 수 있는 정책인지 (마감일이 지난 건 목록에서 뺀다). */
export function isOpenPolicy(p: PolicyLight, today: string = kstToday()): boolean {
  if (p.status !== 'active') return false;
  if (p.apply_end && p.apply_end.slice(0, 10) < today) return false;
  return true;
}

export function isNationalPolicy(regions: string[]): boolean {
  return regions.some((r) => r === '전국' || CENTRAL_ORGS.includes(r));
}

export function matchesRegion(p: Pick<PolicyLight, 'regions'>, region: string): boolean {
  if (region === '전체') return true;
  const pRegions = p.regions || [];
  if (isNationalPolicy(pRegions)) return true;
  const short = REGION_SHORT[region] ?? region;
  return pRegions.some((r) => r === region || (REGION_SHORT[r] ?? r).includes(short));
}

export interface ListFilter {
  cat?: string;
  region?: string;
  q?: string;
  /** 마감 필터: '7' = 7일 내, '30' = 30일 내, 'none' = 마감일 없는 상시·수시 모집 */
  deadline?: string;
}

/** 목록에 보일 정책만 골라낸다: 신청 가능 + 카테고리 + 지역 + 마감 + 검색어. */
export function filterListPolicies(items: PolicyLight[], filter: ListFilter): PolicyLight[] {
  const cat = filter.cat ?? '전체';
  const region = filter.region ?? '전체';
  const q = (filter.q ?? '').trim().toLowerCase();
  const deadline = filter.deadline ?? '';
  const today = kstToday();
  const now = Date.now();

  let result = items.filter((p) => isOpenPolicy(p, today));
  if (cat !== '전체') result = result.filter((p) => p.category === cat);
  if (region !== '전체') result = result.filter((p) => matchesRegion(p, region));
  if (deadline === 'none') {
    result = result.filter((p) => !p.apply_end);
  } else if (deadline === '7' || deadline === '30') {
    const limit = deadline === '7' ? 7 : 30;
    result = result.filter((p) => {
      const days = daysUntil(p.apply_end, now);
      return days !== null && days >= 0 && days <= limit;
    });
  }
  if (q) {
    result = result.filter(
      (p) =>
        (p.name ?? '').toLowerCase().includes(q) ||
        (p.summary ?? '').toLowerCase().includes(q) ||
        (p.benefit ?? '').toLowerCase().includes(q) ||
        (p.org_name ?? '').toLowerCase().includes(q)
    );
  }
  return result;
}

/** 카테고리 칩에 표시할 건수 (전체 목록 기준). */
export function countByCategory(items: PolicyLight[]): Record<string, number> {
  const today = kstToday();
  const counts: Record<string, number> = { '전체': 0 };
  for (const p of items) {
    if (!isOpenPolicy(p, today)) continue;
    counts['전체'] += 1;
    counts[p.category] = (counts[p.category] || 0) + 1;
  }
  return counts;
}
