/**
 * Supabase 에서 경량 정책을 고를 때 쓰는 컬럼 목록.
 * 화면·API 로 내려보내는 필드는 types.ts 의 PolicyLight 와 같아야 한다.
 */
export const POLICY_LIGHT_COLUMNS = [
  'id',
  'name',
  'summary',
  'category',
  'regions',
  'min_age',
  'max_age',
  'income_pct',
  'employment',
  'education',
  'marriage',
  'housing_req',
  'benefit',
  'benefit_type',
  'benefit_monthly',
  'benefit_total',
  'benefit_duration',
  'raw_eligibility',
  'how_to_apply',
  'apply_start',
  'apply_end',
  'apply_url',
  'org_name',
  'status',
].join(',');
