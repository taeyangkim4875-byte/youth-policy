/**
 * 온통청년 API 원문에서 '지역'과 '운영 기관명'을 표준화하는 모듈.
 *
 * 왜 필요한가
 * - 이전 배치 코드는 기관명에 '광주'가 들어 있으면 무조건 광주광역시로,
 *   '충북' 같은 약칭이 없으면 전국으로 떨어뜨렸다. 그래서
 *   · 전남광주통합특별시 산하 보성군 정책이 '광주광역시'로,
 *   · 충청북도·충청남도·경상북도·경상남도·전라남도 정책이 '전국'으로 들어갔다.
 * - 운영 기관명도 `operInstCdNm`을 그대로 써서 "시·군", "청년정책과"처럼
 *   지역을 알 수 없는 부서명만 남는 경우가 있었다(상세 메타 설명에 그대로 노출).
 *
 * 원칙
 * 1) 2026년 7월 1일 출범한 전남광주통합특별시를 표준 행정구역명으로 쓴다.
 *    (전라남도·광주광역시는 폐지. 주소 표기는 '전남광주통합특별시 여수시')
 * 2) 기관명에 적힌 시도·시군구를 먼저 본다. 기관명이 부서명뿐이면
 *    API가 함께 주는 zipCd(법정동 코드 5자리)로 시도를 보정한다.
 * 3) 확실하지 않으면 만들지 않는다. 시군구 이름이 여러 시도에 겹치고
 *    zipCd도 단서가 없으면 시도 단위로만 남긴다.
 */

/** 2026-07-01 출범한 통합 광역자치단체. 전라남도·광주광역시를 대체한다. */
export const JEONNAM_GWANGJU = '전남광주통합특별시';

/** 광역자치단체 17곳(2026년 12월 기준). */
export const SIDO = [
  '서울특별시', '부산광역시', '대구광역시', '인천광역시',
  JEONNAM_GWANGJU, '대전광역시', '울산광역시', '세종특별자치시',
  '경기도', '강원특별자치도', '충청북도', '충청남도',
  '전북특별자치도', '경상북도', '경상남도', '제주특별자치도',
] as const;

/** 시도별 기초자치단체. 전남광주통합특별시는 전남 22개 시군 + 광주 5개 구다. */
export const SIGUNGU: Record<string, string[]> = {
  서울특별시: [
    '강남구', '강동구', '강북구', '강서구', '관악구', '광진구', '구로구', '금천구',
    '노원구', '도봉구', '동대문구', '동작구', '마포구', '서대문구', '서초구',
    '성동구', '성북구', '송파구', '양천구', '영등포구', '용산구', '은평구',
    '종로구', '중구', '중랑구',
  ],
  부산광역시: [
    '강서구', '금정구', '기장군', '남구', '동구', '동래구', '부산진구', '북구',
    '사상구', '사하구', '서구', '수영구', '연제구', '영도구', '중구', '해운대구',
  ],
  대구광역시: [
    '남구', '달서구', '달성군', '동구', '북구', '서구', '수성구', '중구', '군위군',
  ],
  인천광역시: [
    '강화군', '계양구', '남동구', '동구', '미추홀구', '부평구', '서구', '연수구',
    '옹진군', '중구', '제물포구', '영종구', '서해구',
  ],
  [JEONNAM_GWANGJU]: [
    '목포시', '여수시', '순천시', '나주시', '광양시',
    '동구', '서구', '남구', '북구', '광산구',
    '담양군', '곡성군', '구례군', '고흥군', '보성군', '화순군', '장흥군',
    '강진군', '해남군', '영암군', '무안군', '함평군', '영광군', '장성군',
    '완도군', '진도군', '신안군',
  ],
  대전광역시: ['대덕구', '동구', '서구', '유성구', '중구'],
  울산광역시: ['남구', '동구', '북구', '울주군', '중구'],
  세종특별자치시: ['세종시'],
  경기도: [
    '가평군', '고양시', '과천시', '광명시', '광주시', '구리시', '군포시', '김포시',
    '남양주시', '동두천시', '부천시', '성남시', '수원시', '시흥시', '안산시',
    '안성시', '안양시', '양주시', '양평군', '여주시', '연천군', '오산시',
    '용인시', '의왕시', '의정부시', '이천시', '파주시', '평택시', '포천시',
    '하남시', '화성시',
  ],
  강원특별자치도: [
    '강릉시', '고성군', '동해시', '삼척시', '속초시', '양구군', '양양군', '영월군',
    '원주시', '인제군', '정선군', '철원군', '춘천시', '태백시', '평창군',
    '홍천군', '화천군', '횡성군',
  ],
  충청북도: [
    '괴산군', '단양군', '보은군', '영동군', '옥천군', '음성군', '제천시',
    '증평군', '진천군', '청주시', '충주시',
  ],
  충청남도: [
    '계룡시', '공주시', '금산군', '논산시', '당진시', '보령시', '부여군',
    '서산시', '서천군', '아산시', '예산군', '천안시', '청양군', '태안군', '홍성군',
  ],
  전북특별자치도: [
    '고창군', '군산시', '김제시', '남원시', '무주군', '부안군', '순창군',
    '완주군', '익산시', '임실군', '장수군', '전주시', '정읍시', '진안군',
  ],
  경상북도: [
    '경산시', '경주시', '고령군', '구미시', '김천시', '문경시', '봉화군',
    '상주시', '성주군', '안동시', '영덕군', '영양군', '영주시', '영천시',
    '예천군', '울릉군', '울진군', '의성군', '청도군', '청송군', '칠곡군',
    '포항시',
  ],
  경상남도: [
    '거제시', '거창군', '고성군', '김해시', '남해군', '밀양시', '사천시',
    '산청군', '양산시', '의령군', '진주시', '창녕군', '창원시', '통영시',
    '하동군', '함안군', '함양군', '합천군',
  ],
  제주특별자치도: ['제주시', '서귀포시'],
};

/* ── 기관명·코드 해석에 쓰는 표 ─────────────────────────── */

/** 시도 이름의 여러 표기. 폐지된 이름(전라남도·광주광역시)은 통합특별시로 모은다. */
const SIDO_ALIAS_ENTRIES: [string, string][] = [
  ['서울특별시', '서울특별시'], ['서울시', '서울특별시'],
  ['부산광역시', '부산광역시'], ['부산시', '부산광역시'],
  ['대구광역시', '대구광역시'], ['대구시', '대구광역시'],
  ['인천광역시', '인천광역시'], ['인천시', '인천광역시'],
  ['전남광주통합특별시', JEONNAM_GWANGJU], ['광주특별시', JEONNAM_GWANGJU], ['광주시청', JEONNAM_GWANGJU],
  ['전라남도', JEONNAM_GWANGJU], ['전남도', JEONNAM_GWANGJU],
  ['광주광역시', JEONNAM_GWANGJU],
  ['대전광역시', '대전광역시'], ['대전시', '대전광역시'],
  ['울산광역시', '울산광역시'], ['울산시', '울산광역시'],
  ['세종특별자치시', '세종특별자치시'], ['세종시', '세종특별자치시'],
  ['경기도', '경기도'],
  ['강원특별자치도', '강원특별자치도'], ['강원도', '강원특별자치도'],
  ['충청북도', '충청북도'], ['충북도', '충청북도'], ['충북', '충청북도'],
  ['충청남도', '충청남도'], ['충남도', '충청남도'], ['충남', '충청남도'],
  ['전북특별자치도', '전북특별자치도'], ['전라북도', '전북특별자치도'], ['전북도', '전북특별자치도'], ['전북', '전북특별자치도'],
  ['경상북도', '경상북도'], ['경북도', '경상북도'], ['경북', '경상북도'],
  ['경상남도', '경상남도'], ['경남도', '경상남도'], ['경남', '경상남도'],
  ['제주특별자치도', '제주특별자치도'], ['제주도', '제주특별자치도'],
  // 약칭. 기관명에 시도 이름 없이 '경기아트센터'처럼만 적힌 경우를 줍는다.
  ['서울', '서울특별시'], ['부산', '부산광역시'], ['대구', '대구광역시'],
  ['인천', '인천광역시'], ['대전', '대전광역시'], ['울산', '울산광역시'],
  ['세종', '세종특별자치시'], ['경기', '경기도'],
  ['강원', '강원특별자치도'], ['충북', '충청북도'], ['충남', '충청남도'],
  ['전북', '전북특별자치도'], ['전남', JEONNAM_GWANGJU],
  ['경북', '경상북도'], ['경남', '경상남도'], ['제주', '제주특별자치도'],
];

/** 긴 표기를 먼저 보도록 정렬한다. ('광주광역시'가 '광주'보다 앞) */
const SIDO_ALIASES = [...SIDO_ALIAS_ENTRIES].sort((a, b) => b[0].length - a[0].length);

/** zipCd(법정동 코드 5자리) 앞 두 자리 → 시도. */
const ZIP_PREFIX_SIDO: Record<string, string> = {
  '11': '서울특별시',
  '12': JEONNAM_GWANGJU,
  '26': '부산광역시',
  '27': '대구광역시',
  '28': '인천광역시',
  '29': JEONNAM_GWANGJU, // 폐지 전 광주광역시 코드
  '30': '대전광역시',
  '31': '울산광역시',
  '36': '세종특별자치시',
  '41': '경기도',
  '43': '충청북도',
  '44': '충청남도',
  '45': '전북특별자치도', // 폐지 전 전라북도 코드
  '46': JEONNAM_GWANGJU, // 폐지 전 전라남도 코드
  '47': '경상북도',
  '48': '경상남도',
  '50': '제주특별자치도',
  '51': '강원특별자치도',
  '52': '전북특별자치도',
};

/** 통합특별시 안의 시군구 코드. 기관명에 시군구가 없을 때만 쓴다. */
const JEONNAM_GWANGJU_UNIT_BY_ZIP: Record<string, string> = {
  '12110': '목포시', '12130': '여수시', '12150': '순천시', '12170': '나주시', '12190': '광양시',
  '12210': '동구', '12240': '서구', '12270': '남구', '12300': '북구', '12330': '광산구',
  '12710': '담양군', '12720': '곡성군', '12730': '구례군', '12740': '고흥군',
  '12750': '보성군', '12760': '화순군', '12770': '장흥군', '12780': '강진군',
  '12790': '해남군', '12800': '영암군', '12810': '무안군', '12820': '함평군',
  '12830': '영광군', '12840': '장성군', '12850': '완도군', '12860': '진도군',
  '12870': '신안군',
};

/** 시군구 이름 → 시도. 같은 이름이 여러 시도에 있으면 후보를 모두 남긴다. */
const SIGUNGU_TO_SIDO = new Map<string, string[]>();
for (const [sido, units] of Object.entries(SIGUNGU)) {
  for (const unit of units) {
    const list = SIGUNGU_TO_SIDO.get(unit) ?? [];
    list.push(sido);
    SIGUNGU_TO_SIDO.set(unit, list);
  }
}
const SIGUNGU_NAMES = [...SIGUNGU_TO_SIDO.keys()].sort((a, b) => b.length - a.length);

/** 중앙부처·전국 단위 기관. 기관명에 이 이름이 있으면 전국 정책으로 본다. */
const NATIONAL_ORG_KEYWORDS = [
  '고용노동부', '중소벤처기업부', '교육부', '외교부', '보건복지부', '국토교통부',
  '여성가족부', '농림축산식품부', '과학기술정보통신부', '국가보훈부', '문화체육관광부',
  '산업통상자원부', '행정안전부', '환경부', '법무부', '국방부', '통일부',
  '해양수산부', '산림청', '병무청', '특허청', '지식재산처', '국가유산청',
  '식품의약품안전처', '재외동포청', '기상청', '농촌진흥청', '방위사업청',
  '통계청', '조달청', '해양경찰청', '공정거래위원회', '새만금개발청',
  '행정중심복합도시건설청', '국무조정실', '인사혁신처', '법제처', '권익위원회',
  '한국장학재단', '서민금융진흥원', '근로복지공단', '한국고용정보원',
  '중소벤처기업진흥공단', '한국산업인력공단', '소상공인시장진흥공단',
  '창업진흥원', '한국콘텐츠진흥원', '한국관광공사', '한국문화예술위원회',
  '정부산하기관및위원회', '국가평생교육진흥원', '한국청소년정책연구원',
];

/** 기관명인지 판단하는 데 쓰는 조직 형태 어미. */
const ORG_SUFFIX = /(부|처|청|위원회|원|재단|공단|공사|센터|협회|은행|대학|학교|병원|연구원|진흥원|진흥재단|재단법인|법인|조합|기금|재단)$/;

/** "시·군", "15개 시·군", "및 시군"처럼 기관명이 아닌 꼬리. */
const GENERIC_TAIL = /(?:,?\s*(?:및|과|와)?\s*(?:\d{1,2}개\s*)?)시\s*[·ㆍ・\/]?\s*군(?:\([^)]*\))?\s*$/;

export interface OrgSource {
  sprvsnInstCdNm?: string | null;
  operInstCdNm?: string | null;
  rgtrInstCdNm?: string | null;
  rgtrUpInstCdNm?: string | null;
  rgtrHghrkInstCdNm?: string | null;
  zipCd?: string | null;
}

/** 전각 공백·탭·연속 공백 정리. */
export function cleanOrgText(value: string | null | undefined): string {
  return (value ?? '')
    .replace(/[\u00a0\u3000\t\r\n]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** 기관명 후보에서 '시·군' 같은 꼬리를 떼고, 남은 게 없으면 빈 문자열. */
function stripGenericTail(text: string): string {
  let s = cleanOrgText(text);
  // '정부산하기관및위원회'는 기관이 아니라 분류명이다.
  if (/^정부\s*산하\s*기관/.test(s)) return '';
  for (;;) {
    const next = s.replace(GENERIC_TAIL, '');
    if (next === s) break;
    s = next
      .replace(/[,\s]+$/, '')
      .replace(/\s*(?:및|과|와)$/, '')
      .replace(/[,\s]+$/, '')
      .trim();
  }
  if (/^(시[·ㆍ・/]?군|시군|각\s*시군|지자체|기초지자체|해당\s*지자체)$/.test(s)) return '';
  // 폐지된 행정구역명은 2026년 기준 표기로 바꾼다. (주소형 접두어만)
  s = s.replace(/^(전라남도|광주광역시)\s+/, `${JEONNAM_GWANGJU} `);
  if (s === '전라남도' || s === '광주광역시') s = JEONNAM_GWANGJU;
  return s;
}

/** 짧은 약칭이 다른 낱말 안에 들어 있어 생기는 오해를 걷어낸다. */
const SHORT_ALIAS_GUARD: Record<string, RegExp> = {
  서울: /남서울/g, // 남서울대학교(천안)
  부산: /정부산하/g, // 정부산하기관
};

function findSido(text: string): string | null {
  for (const [alias, sido] of SIDO_ALIASES) {
    const guard = SHORT_ALIAS_GUARD[alias];
    const safe = guard ? text.replace(guard, '') : text;
    if (safe.includes(alias)) return sido;
  }
  return null;
}

/** zipCd를 시도 목록으로 해석한다. */
export function zipSidos(zipCd: string | null | undefined): { sidos: string[]; units: string[] } {
  const codes = (zipCd ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^\d{5}$/.test(s));
  const sidos: string[] = [];
  const units: string[] = [];
  for (const code of codes) {
    const sido = ZIP_PREFIX_SIDO[code.slice(0, 2)];
    if (sido && !sidos.includes(sido)) sidos.push(sido);
    const unit = JEONNAM_GWANGJU_UNIT_BY_ZIP[code];
    if (unit && !units.includes(unit)) units.push(unit);
  }
  return { sidos, units };
}

/** 시도 이름의 짧은 표기. '전남광주통합특별시'는 두 글자로 줄이면 뜻이 흐려져 그대로 쓴다. */
export function sidoShort(sido: string): string {
  if (!sido) return '';
  if (sido.includes('전남광주')) return '전남광주';
  return sido.replace(/특별시|광역시|특별자치시|특별자치도|도$/g, '').slice(0, 2);
}

/** 정책의 지역(시도)을 정한다.
 * 기관명에 적힌 시도·시군구 → zipCd 순서로 보고, 판단이 서지 않으면 전국.
 */
export function deriveRegions(raw: OrgSource): string[] {
  const fields = [
    cleanOrgText(raw.sprvsnInstCdNm),
    cleanOrgText(raw.rgtrInstCdNm),
    cleanOrgText(raw.rgtrHghrkInstCdNm),
    cleanOrgText(raw.rgtrUpInstCdNm),
    cleanOrgText(raw.operInstCdNm),
  ].filter(Boolean);
  const zip = zipSidos(raw.zipCd);

  // 1) 기관명에 시도가 그대로 적힌 경우
  for (const text of fields) {
    const sido = findSido(text);
    if (sido) return [sido];
  }

  // 2) 기관명에 시군구만 적힌 경우 (zipCd로 겹치는 이름을 가른다)
  const zipHint = zip.sidos.length === 1 ? zip.sidos[0] : null;
  for (const text of fields) {
    for (const name of SIGUNGU_NAMES) {
      if (!text.includes(name)) continue;
      const candidates = SIGUNGU_TO_SIDO.get(name) ?? [];
      if (zipHint) {
        // zipCd가 한 시도를 가리키면 그쪽을 믿는다. (예: '광주시청' + 12xxxx = 통합특별시)
        return [zipHint];
      }
      if (candidates.length === 1) return [candidates[0]];
      break; // 겹치는 이름인데 단서가 없으면 다음 필드로
    }
  }

  // 3) 중앙부처 이름이 있으면 전국
  if (fields.some((t) => NATIONAL_ORG_KEYWORDS.some((k) => t.includes(k)))) return ['전국'];

  // 4) zipCd가 한 시도로만 모이면 그 시도
  if (zip.sidos.length === 1) return [zip.sidos[0]];
  if (zip.sidos.length > 1) return ['전국'];

  return ['전국'];
}

function orgScore(text: string): number {
  if (!text) return 0;
  if (findSido(text)) return 3;
  for (const name of SIGUNGU_NAMES) if (text.includes(name)) return 3;
  if (NATIONAL_ORG_KEYWORDS.some((k) => text.includes(k))) return 3;
  if (ORG_SUFFIX.test(text)) return 2;
  return 1;
}

/** 기관명이 정해진 지역과 같은 시도에 속하는지. */
function orgInRegion(text: string, sido: string): boolean {
  if (findSido(text) === sido) return true;
  const units = SIGUNGU[sido] ?? [];
  return units.some((unit) => text.includes(unit));
}

/**
 * 운영 기관명을 정한다. 기관명이 부서명뿐이면 지역(시도)으로 대신한다.
 * 원문에 없는 이름을 지어내지 않기 위해, 확정할 수 없으면 null.
 */
export function deriveOrgName(raw: OrgSource, regions: string[]): string | null {
  const zip = zipSidos(raw.zipCd);
  const candidates = [raw.operInstCdNm, raw.sprvsnInstCdNm, raw.rgtrInstCdNm, raw.rgtrHghrkInstCdNm, raw.rgtrUpInstCdNm]
    .map((v) => stripGenericTail(v ?? ''))
    .filter(Boolean);

  const sido = regions.find((r) => r !== '전국') ?? null;

  const ranked = candidates.map((text, i) => ({
    text,
    i,
    score: orgScore(text),
    consistent: sido ? orgInRegion(text, sido) : false,
    national: NATIONAL_ORG_KEYWORDS.some((k) => text.includes(k)),
  }));

  // 지역과 어긋나는 기관명(예: 지역은 경북인데 기관은 중앙부처)보다
  // 같은 지역 기관명을 먼저 쓴다.
  let pool = ranked;
  if (sido) {
    const sameRegion = ranked.filter((x) => x.consistent);
    if (sameRegion.length > 0) pool = sameRegion;
  } else {
    const national = ranked.filter((x) => x.national);
    if (national.length > 0) pool = national;
  }
  pool = [...pool].sort((a, b) => b.score - a.score || a.i - b.i);

  const best = pool[0] ?? null;
  if (!best) return sido;
  if (best.score <= 1) return sido;

  let org = best.text;

  // 통합특별시 이름만 있고 시군구가 없으면 zipCd로 아는 시군구를 붙인다.
  if (org === JEONNAM_GWANGJU && zip.units.length === 1) {
    org = `${org} ${zip.units[0]}`;
  }

  return org || null;
}
