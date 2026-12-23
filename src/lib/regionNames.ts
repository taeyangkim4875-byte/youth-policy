/**
 * 시도 이름 매칭 도우미.
 *
 * 예전에는 '충청북도' → 앞 두 글자 '충청' 처럼 잘라 비교해서, 충청북도 정책이
 * 충청남도 이용자에게도 맞는 것처럼 보였다(경상북/남, 전북/남도 같음).
 * 정식 이름·약칭을 하나의 키로 묶고, 글자에 시도가 언급됐는지 볼 때는
 * 그 키에 속한 모든 이름(예: 충북 = 충북, 충청북도)을 함께 확인한다.
 */

export type SidoKey =
  | '서울' | '부산' | '대구' | '인천' | '전남광주' | '대전' | '울산' | '세종'
  | '경기' | '강원' | '충북' | '충남' | '전북' | '경북' | '경남' | '제주';

/** 시도 키 → 글자에서 찾을 이름들 (긴 이름부터) */
const ALIASES: Record<SidoKey, string[]> = {
  서울: ['서울특별시', '서울시', '서울'],
  부산: ['부산광역시', '부산시', '부산'],
  대구: ['대구광역시', '대구시', '대구'],
  인천: ['인천광역시', '인천시', '인천'],
  전남광주: ['전남광주통합특별시', '전라남도', '광주광역시', '전남광주', '전남', '광주'],
  대전: ['대전광역시', '대전시', '대전'],
  울산: ['울산광역시', '울산시', '울산'],
  세종: ['세종특별자치시', '세종시', '세종'],
  경기: ['경기도', '경기'],
  강원: ['강원특별자치도', '강원도', '강원'],
  충북: ['충청북도', '충북'],
  충남: ['충청남도', '충남'],
  전북: ['전북특별자치도', '전라북도', '전북'],
  경북: ['경상북도', '경북'],
  경남: ['경상남도', '경남'],
  제주: ['제주특별자치도', '제주도', '제주'],
};

export const SIDO_KEYS = Object.keys(ALIASES) as SidoKey[];

/** 정식 이름·약칭 어느 쪽이 들어와도 같은 키로 바꾼다. 모르는 값은 정리한 원문을 돌려준다. */
export function sidoKey(name: string): string {
  const value = (name ?? '').trim();
  if (!value) return '';
  for (const key of SIDO_KEYS) {
    if (ALIASES[key].includes(value)) return key;
  }
  return value.replace(/특별시|광역시|특별자치시|특별자치도|도$/g, '');
}

/** 정책 지역명이 이용자 시도와 같은 시도인가. */
export function regionMatchesSido(regionName: string, userSido: string): boolean {
  const userKey = sidoKey(userSido);
  if (!userKey) return false;
  if (regionName === '전국' || userSido === '전국') return true;
  const policyKey = sidoKey(regionName);
  if (policyKey === userKey) return true;
  // '경기도 군포시'처럼 시도 이름이 앞에 붙은 값도 잡는다.
  return ALIASES[userKey as SidoKey]?.some((alias) => regionName.startsWith(alias)) ?? false;
}

/** 글자(기관명·정책명 등)에 이 시도가 언급됐는가. */
export function textMentionsSido(text: string, userSido: string): boolean {
  const key = sidoKey(userSido);
  if (!key) return false;
  const aliases = ALIASES[key as SidoKey] ?? [userSido];
  return aliases.some((alias) => text.includes(alias));
}

/** 글자에 언급된, 이용자 지역이 아닌 다른 시도 키 (없으면 null). */
export function otherSidoMentioned(text: string, userSido: string): string | null {
  const mine = sidoKey(userSido);
  for (const key of SIDO_KEYS) {
    if (key === mine) continue;
    // 다른 시도의 약칭이 짧은 글자(예: '부산')로 우연히 겹치지 않도록 긴 이름 위주로 본다.
    if (ALIASES[key].some((alias) => alias.length >= 2 && text.includes(alias))) return key;
  }
  return null;
}

/** 짧은 이름: '서울특별시' → '서울', '충청북도' → '충북'. */
export function shortSidoName(sido: string): string {
  return sidoKey(sido);
}
