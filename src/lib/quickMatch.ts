import type { PolicyLight } from './types';

/**
 * 홈의 "지금 어떤 상황이신가요?" 퀵매치 로직.
 * 예전에는 전체 정책 목록을 클라이언트로 내려보내 브라우저에서 걸렀는데,
 * 그 목록이 초기 HTML 을 3MB 넘게 만들었다. 지금은 서버가 같은 규칙으로
 * 걸러서 화면에 필요한 만큼만 돌려준다.
 */

export interface Situation {
  id: string;
  label: string;
  sub: string;
  keywords: string[];
  categories: string[];
}

export const SITUATIONS: Situation[] = [
  {
    id: 'moving',
    label: '이사 예정이세요',
    sub: '월세·전세·이사비 지원',
    keywords: ['월세', '전세', '이사', '임대', '주거', '보증금'],
    categories: ['주거'],
  },
  {
    id: 'job-seeking',
    label: '취업 준비 중이세요',
    sub: '구직활동·훈련·수당',
    keywords: ['구직', '취업', '훈련', '인턴', '채용', '일경험', '직업'],
    categories: ['취업'],
  },
  {
    id: 'saving',
    label: '돈을 모으고 싶으세요',
    sub: '적금·기여금·자산형성',
    keywords: ['적금', '저축', '자산', '기여금', '도약', '미래', '금융'],
    categories: ['금융·자산'],
  },
  {
    id: 'first-job',
    label: '첫 직장에 다니는 중이세요',
    sub: '사회초년생 지원',
    keywords: ['초년', '재직', '근로', '고용', '복지', '건강'],
    categories: ['복지·문화', '금융·자산'],
  },
  {
    id: 'studying',
    label: '공부하고 계세요',
    sub: '학자금·교육·훈련',
    keywords: ['학자금', '교육', '훈련', '장학', '학비', '등록금'],
    categories: ['교육'],
  },
  {
    id: 'marriage',
    label: '결혼을 준비하세요',
    sub: '신혼부부·주택·출산',
    keywords: ['신혼', '결혼', '혼인', '출산', '육아', '부부'],
    categories: ['주거', '복지·문화'],
  },
];

const SIDO_NAMES = [
  '서울', '부산', '대구', '인천', '대전', '울산', '세종',
  '경기', '강원', '충북', '충남', '전북', '전남광주', '경북', '경남', '제주',
];

/** 퀵매치 결과로 내려보내는 최대 건수 */
export const QUICK_MATCH_LIMIT = 30;

function sidoShort(sido: string): string {
  if (sido.includes('전남광주')) return '전남광주';
  return sido.replace(/특별시|광역시|특별자치시|특별자치도|도$/g, '').slice(0, 2);
}

/** 정책이 사용자 지역과 관련 있는지 확인 */
function isRegionMatch(p: PolicyLight, sido: string): boolean {
  if (!sido) return true; // 지역 미선택이면 전부 보여줌
  const regions = p.regions || [];
  if (regions.includes('전국')) return true;

  const myShort = sidoShort(sido);
  const combined = `${p.org_name || ''} ${p.name}`;

  // 내 지역 매칭
  if (combined.includes(myShort)) return true;
  if (regions.some((r) => r.includes(myShort))) return true;

  // 다른 지역이 명시된 경우 제외
  for (const name of SIDO_NAMES) {
    if (name === myShort) continue;
    if (combined.includes(name)) return false;
  }

  // 지역 특정 안 된 전국 정책
  return true;
}

export function findSituation(id: string): Situation | undefined {
  return SITUATIONS.find((s) => s.id === id);
}

/** 고른 상황 + 지역에 맞는 정책을 점수순으로 고른다. */
export function filterBySituation(
  policies: PolicyLight[],
  sit: Situation,
  sido: string,
  today: string = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)
): PolicyLight[] {
  const myShort = sidoShort(sido);

  return policies
    .filter((p) => {
      if (p.status !== 'active') return false;
      if (p.apply_end && p.apply_end.slice(0, 10) < today) return false;
      if (!isRegionMatch(p, sido)) return false;
      return true;
    })
    .map((p) => {
      let score = 0;
      const text = `${p.name} ${p.summary} ${p.benefit} ${p.raw_eligibility || ''}`.toLowerCase();

      // 카테고리 매칭
      if (sit.categories.includes(p.category)) score += 10;

      // 키워드 매칭
      for (const kw of sit.keywords) {
        if (text.includes(kw)) score += 3;
      }

      // 내 지역 정책이면 가산점
      const combined = `${p.org_name || ''} ${p.name}`;
      if (sido && combined.includes(myShort)) score += 5;

      return { policy: p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.policy);
}
