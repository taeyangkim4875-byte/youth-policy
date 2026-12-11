import type { MatchSummary, PolicyLight, UserCondition } from './types';
import type { SmartResult } from './recommend';

/** 쿼리 문자열에 담긴 조건(저장한 조건으로 조회할 때)을 같은 규칙으로 검사한다. */
export function parseConditionFromSearchParams(sp: URLSearchParams): UserCondition | null {
  const bool = (value: string | null): boolean | undefined =>
    value === '1' ? true : value === '0' ? false : undefined;

  return parseUserCondition({
    birthYear: sp.get('birthYear'),
    sido: sp.get('sido') ?? '',
    sigungu: sp.get('sigungu') ?? '',
    employment: sp.get('employment') ?? '',
    incomePct: sp.get('incomePct'),
    education: sp.get('education') ?? '',
    married: bool(sp.get('married')),
    homeless: bool(sp.get('homeless')),
  });
}

/** POST /api/match 응답. 클라이언트는 이 모양만 받아서 그린다. */
export interface MatchResponse {
  total: number;
  items: PolicyLight[];
  summary: MatchSummary;
  recommend: SmartResult;
}

/** 클라이언트가 보내는 조건을 검사해 안전한 값만 남긴다. */
export function parseUserCondition(input: unknown): UserCondition | null {
  if (!input || typeof input !== 'object') return null;
  const raw = input as Record<string, unknown>;

  const birthYear = Number(raw.birthYear);
  const currentYear = new Date().getFullYear();
  if (!Number.isInteger(birthYear) || birthYear < 1900 || birthYear > currentYear) return null;

  const sido = typeof raw.sido === 'string' ? raw.sido.slice(0, 30) : '';
  if (!sido) return null;

  const employment = typeof raw.employment === 'string' ? raw.employment.slice(0, 10) : '';
  const incomePct = Number(raw.incomePct);
  if (!Number.isFinite(incomePct) || incomePct < 0 || incomePct > 1000) return null;

  const bool = (v: unknown): boolean | undefined =>
    v === true ? true : v === false ? false : undefined;

  const interests = Array.isArray(raw.interests)
    ? raw.interests.filter((x): x is string => typeof x === 'string').slice(0, 5)
    : undefined;

  return {
    birthYear,
    sido,
    sigungu: typeof raw.sigungu === 'string' ? raw.sigungu.slice(0, 30) : '',
    employment,
    incomePct,
    education: typeof raw.education === 'string' ? raw.education.slice(0, 20) : undefined,
    married: bool(raw.married),
    homeless: bool(raw.homeless),
    interests: interests && interests.length > 0 ? interests : undefined,
  };
}
