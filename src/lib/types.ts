export interface Policy {
  id: string;
  api_id: string;
  name: string;
  summary: string;
  category: string;
  subcategory: string | null;
  min_age: number | null;
  max_age: number | null;
  regions: string[] | null;
  income_pct: number | null;
  employment: string[] | null;
  housing_req: string | null;
  education: string | null;
  marriage: string | null;
  benefit: string;
  benefit_monthly?: number | null;
  benefit_total?: number | null;
  benefit_duration?: number | null;
  benefit_type?: string | null;
  benefit_unknown?: boolean;
  how_to_apply: string | null;
  apply_start: string | null;
  apply_end: string | null;
  apply_url: string | null;
  org_name: string | null;
  status: 'active' | 'closed';
  needs_review: boolean;
  raw_eligibility: string | null;
  source_url: string | null;
  fetched_at: string;
  created_at: string;
  updated_at: string;
}

/**
 * 화면에 그릴 때 필요한 필드만 남긴 경량 정책.
 *
 * 정책이 2,300건이 넘어서 전체 레코드를 클라이언트로 내려보내면
 * 초기 HTML(직렬화 데이터 포함)이 3MB를 넘었다. 목록 카드·스와이프·비교·
 * 매칭 결과가 실제로 읽는 값만 담아 내려보낸다.
 */
export type PolicyLight = Pick<
  Policy,
  | 'id'
  | 'name'
  | 'summary'
  | 'category'
  | 'regions'
  | 'min_age'
  | 'max_age'
  | 'income_pct'
  | 'employment'
  | 'education'
  | 'marriage'
  | 'housing_req'
  | 'benefit'
  | 'benefit_type'
  | 'benefit_monthly'
  | 'benefit_total'
  | 'benefit_duration'
  | 'raw_eligibility'
  | 'how_to_apply'
  | 'apply_start'
  | 'apply_end'
  | 'apply_url'
  | 'org_name'
  | 'status'
>;

export interface UserCondition {
  birthYear: number;
  sido: string;
  sigungu: string;
  employment: string;
  incomePct: number;
  education?: string;
  married?: boolean;
  homeless?: boolean;
  category?: string;
  interests?: string[];
}

/** 매칭 결과 요약 카드에 쓰는 값. */
export interface MatchSummary {
  topCats: [string, number][];
  deadlineSoonCount: number;
}
