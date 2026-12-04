/**
 * '1분 청년 지원금 조합 스텝 진단' 데이터·판정 로직.
 *
 * 설계 원칙
 * 1) DB(정책 목록)와 무관하게 동작한다. Supabase 키가 없어 정책 목록이 비어 있어도
 *    이 파일의 카탈로그만으로 홈에서 진단이 끝까지 돌아간다.
 * 2) 여기 적힌 제도·금액은 모두 이 사이트 가이드(/guide/...)에 정리해 둔 2026년 기준
 *    내용만 옮겨 적었다. 근거가 없는 금액은 넣지 않고 '공고별 상이'로 표기한다.
 * 3) 금액은 '공고 기준 최대치'이며, 현금성(cash)만 연간 합계에 더한다. 대출·세금 감면·
 *    목돈(자산)은 합계에서 빼고 따로 보여 준다. 합계를 부풀리지 않기 위한 장치다.
 */

import type { NextStep as SeriesNextStep } from './nextSteps';

export type AgeBand = 'a19_24' | 'a25_29' | 'a30_34' | 'a35_39' | 'out';
export type Region = 'seoul' | 'gyeonggi' | 'incheon' | 'busan' | 'other';
export type Status = 'jobseeker' | 'employee' | 'founder' | 'student';
export type Housing = 'monthly' | 'jeonse' | 'parents' | 'dorm';
export type Income = 'p60' | 'p100' | 'p150' | 'p180' | 'over' | 'unknown';

export type StepKey = 'age' | 'region' | 'status' | 'housing' | 'income';

export interface DiagnosisAnswers {
  age: AgeBand;
  region: Region;
  status: Status;
  housing: Housing;
  income: Income;
}

export interface Option<T extends string> {
  value: T;
  label: string;
  sub?: string;
}

/* ── 질문 정의 ─────────────────────────────────────────────── */

export const AGE_OPTIONS: Option<AgeBand>[] = [
  { value: 'a19_24', label: '만 19~24세', sub: '대학생·사회초년생' },
  { value: 'a25_29', label: '만 25~29세', sub: '취업 준비·재직' },
  { value: 'a30_34', label: '만 30~34세', sub: '재직·이직 준비' },
  { value: 'a35_39', label: '만 35~39세', sub: '일부 지자체 사업만 대상' },
  { value: 'out', label: '만 19세 미만 · 만 40세 이상', sub: '청년 제도 대상이 아닙니다' },
];

export const REGION_OPTIONS: Option<Region>[] = [
  { value: 'seoul', label: '서울', sub: '서울시 사업' },
  { value: 'gyeonggi', label: '경기', sub: '경기도 사업' },
  { value: 'incheon', label: '인천', sub: '인천시 사업' },
  { value: 'busan', label: '부산·울산·경남', sub: '부산시 사업' },
  { value: 'other', label: '그 외 지역', sub: '대전·대구·광주·강원·충청·전라·경북·제주' },
];

export const STATUS_OPTIONS: Option<Status>[] = [
  { value: 'jobseeker', label: '취업 준비 중', sub: '구직·이직 준비' },
  { value: 'employee', label: '재직 중', sub: '근로소득이 있음' },
  { value: 'founder', label: '창업 준비·운영', sub: '사업소득이 있음' },
  { value: 'student', label: '학생', sub: '재학·휴학' },
];

export const HOUSING_OPTIONS: Option<Housing>[] = [
  { value: 'monthly', label: '월세·반전세', sub: '보증금 + 매달 월세' },
  { value: 'jeonse', label: '전세', sub: '보증금만 있는 집' },
  { value: 'parents', label: '부모님·친척 집', sub: '주거비 부담 없음' },
  { value: 'dorm', label: '기숙사·셰어하우스 등', sub: '그 외 형태' },
];

export const INCOME_OPTIONS: Option<Income>[] = [
  { value: 'p60', label: '154만 원 이하', sub: '중위소득 60% 이하' },
  { value: 'p100', label: '154~256만 원', sub: '중위소득 60~100%' },
  { value: 'p150', label: '256~385만 원', sub: '중위소득 100~150%' },
  { value: 'p180', label: '385~462만 원', sub: '중위소득 150~180%' },
  { value: 'over', label: '462만 원 초과', sub: '중위소득 180% 초과' },
  { value: 'unknown', label: '잘 모르겠어요', sub: '대략이어도 괜찮습니다' },
];

export interface StepDef {
  key: StepKey;
  title: string;
  hint: string;
  options: Option<string>[];
}

export const STEPS: StepDef[] = [
  {
    key: 'age',
    title: '나이가 어떻게 되세요?',
    hint: '만 나이 기준입니다. 군 복무 기간은 일부 제도에서 나이 계산에서 빼 줍니다.',
    options: AGE_OPTIONS,
  },
  {
    key: 'region',
    title: '어디에 살고 계세요?',
    hint: '주민등록상 주소 기준입니다. 지자체 사업은 전입신고가 되어 있어야 신청할 수 있습니다.',
    options: REGION_OPTIONS,
  },
  {
    key: 'status',
    title: '지금 무엇을 하고 계세요?',
    hint: '겸하는 일이 있다면 소득이 큰 쪽을 골라 주세요.',
    options: STATUS_OPTIONS,
  },
  {
    key: 'housing',
    title: '어떤 집에 살고 계세요?',
    hint: '월세·전세 지원과 전세대출은 주거 형태에 따라 대상이 갈립니다.',
    options: HOUSING_OPTIONS,
  },
  {
    key: 'income',
    title: '가구 소득은 어느 정도인가요?',
    hint: '2026년 기준 중위소득(1인 가구 월 256만 4,238원) 대비 비율입니다. 세전·가구 합산 소득으로 보시면 됩니다.',
    options: INCOME_OPTIONS,
  },
];

/* ── 제도 카탈로그 ─────────────────────────────────────────── */

/** cash: 매년 받는 현금성 지원 / asset: 목돈·주거 지원 / tax: 세금 감면 / loan: 대출 */
export type MoneyKind = 'cash' | 'asset' | 'tax' | 'loan';

export interface SupportItem {
  id: string;
  name: string;
  org: string;
  category: string;
  kind: MoneyKind;
  /** 화면에 보여 줄 금액 문구 (가이드에 적힌 표현 그대로) */
  amount: string;
  /** 1년 현금성 최대 금액(원). 합계에 더한다. null이면 합계 제외. */
  annual: number | null;
  summary: string;
  tip: string;
  guide: { href: string; label: string };
  official: { label: string; url: string } | null;
}

interface CatalogEntry extends SupportItem {
  fits: (a: DiagnosisAnswers) => boolean;
  reason: (a: DiagnosisAnswers) => string;
  /** 소득 구간을 '잘 모르겠어요'로 답했을 때 '확인 필요' 배지를 붙일지 */
  incomeDependent: boolean;
}

const ok = (actual: Income, limit: number): boolean => {
  if (actual === 'unknown') return true;
  if (actual === 'over') return false;
  const pct: Record<Exclude<Income, 'unknown' | 'over'>, number> = {
    p60: 60,
    p100: 100,
    p150: 150,
    p180: 180,
  };
  return pct[actual] <= limit;
};

const inAge = (band: AgeBand, min: number, max: number): boolean => {
  const top: Record<AgeBand, number> = { a19_24: 24, a25_29: 29, a30_34: 34, a35_39: 39, out: 99 };
  const bottom: Record<AgeBand, number> = { a19_24: 19, a25_29: 25, a30_34: 30, a35_39: 35, out: 40 };
  if (band === 'out') return min <= 15; // 나이 제한이 사실상 없는 제도만 통과
  return top[band] >= min && bottom[band] <= max;
};

const regionLabel: Record<Region, string> = {
  seoul: '서울',
  gyeonggi: '경기',
  incheon: '인천',
  busan: '부산·울산·경남',
  other: '거주 지역',
};

const CATALOG: CatalogEntry[] = [
  /* ── 주거 ─────────────────────────────────────────────── */
  {
    id: 'wolse-seoul',
    name: '서울시 청년월세 특별지원',
    org: '서울시',
    category: '주거',
    kind: 'cash',
    amount: '월 20만 원 × 최대 12개월',
    annual: 2_400_000,
    summary:
      '무주택 청년이 실제로 내는 월세를 매달 현금으로 지원합니다. 만 19~39세, 가구 중위소득 150% 이하가 대표적인 기준입니다.',
    tip: '모집 회차가 짧고 예산이 소진되면 조기 마감됩니다. 서울주거포털 공고를 확인해 두세요.',
    guide: { href: '/guide/housing', label: '청년 주거정책 후기와 신청 팁' },
    official: { label: '서울주거포털', url: 'https://housing.seoul.go.kr' },
    fits: (a) =>
      a.region === 'seoul' && a.housing === 'monthly' && ok(a.income, 150) && inAge(a.age, 19, 39),
    reason: () => '서울에서 월세로 살고 있어요',
    incomeDependent: true,
  },
  {
    id: 'wolse-gyeonggi',
    name: '경기도 무주택 청년 월세 지원',
    org: '경기도',
    category: '주거',
    kind: 'cash',
    amount: '월 20만 원 × 최대 10개월',
    annual: 2_000_000,
    summary:
      '경기도에 사는 무주택 청년에게 월 20만 원을 최대 10개월(총 200만 원) 지원합니다. 경기도 기본소득과 함께 받을 수 있습니다.',
    tip: '지원 기간이 서울(12개월)보다 짧으니 모집 기간을 먼저 확인하세요.',
    guide: { href: '/guide/gyeonggi', label: '경기도 청년 정책 조합' },
    official: { label: '경기도', url: 'https://www.gg.go.kr' },
    fits: (a) =>
      a.region === 'gyeonggi' && a.housing === 'monthly' && ok(a.income, 150) && inAge(a.age, 19, 39),
    reason: () => '경기에서 월세로 살고 있어요',
    incomeDependent: true,
  },
  {
    id: 'wolse-busan',
    name: '부산 청년 월세 지원',
    org: '부산시',
    category: '주거',
    kind: 'cash',
    amount: '월 10만 원 × 12개월',
    annual: 1_200_000,
    summary:
      '부산에 사는 만 19~39세 무주택 청년에게 월 10만 원씩 1년(총 120만 원)을 지원합니다. 보증금 5천만 원 이하 월세 거주자가 대상입니다.',
    tip: '부산은 구·군 전체가 대상이지만 회차별 예산이 정해져 있어 공고를 확인해야 합니다.',
    guide: { href: '/guide/busan', label: '부산 청년 정책 조합' },
    official: { label: '부산광역시', url: 'https://www.busan.go.kr' },
    fits: (a) =>
      a.region === 'busan' && a.housing === 'monthly' && ok(a.income, 150) && inAge(a.age, 19, 39),
    reason: () => '부산에서 월세로 살고 있어요',
    incomeDependent: true,
  },
  {
    id: 'wolse-local',
    name: '거주 지자체 청년 월세 지원',
    org: '기초·광역 지자체',
    category: '주거',
    kind: 'cash',
    amount: '지자체별 월 10~20만 원 수준',
    annual: null,
    summary:
      '인천과 그 외 지역도 시·군·구마다 청년 월세 지원 사업을 따로 운영합니다. 금액과 기간이 지역마다 달라 온통청년에서 거주지 공고를 확인해야 합니다.',
    tip: '온통청년(youthcenter.go.kr)에서 시·군·구를 선택하면 우리 지역 사업만 모아 볼 수 있습니다.',
    guide: { href: '/guide/housing', label: '청년 주거정책 후기와 신청 팁' },
    official: { label: '온통청년', url: 'https://www.youthcenter.go.kr' },
    fits: (a) =>
      (a.region === 'incheon' || a.region === 'other') &&
      a.housing === 'monthly' &&
      ok(a.income, 150) &&
      inAge(a.age, 19, 39),
    reason: (a) => `${regionLabel[a.region]}에서 월세로 살고 있어요`,
    incomeDependent: true,
  },
  {
    id: 'moving-seoul',
    name: '서울시 이사비 지원',
    org: '서울시',
    category: '주거',
    kind: 'cash',
    amount: '1회 20~40만 원',
    annual: 400_000,
    summary:
      '이사할 때 드는 이삿짐·중개 비용을 1회 20~40만 원 지원합니다. 월세 지원과 별개 사업이라 함께 받을 수 있습니다.',
    tip: '선착순이라 접수 시작일에 바로 신청해야 합니다. 이사 계획이 있을 때만 해당됩니다.',
    guide: { href: '/guide/seoul', label: '서울 청년 정책 조합' },
    official: { label: '서울주거포털', url: 'https://housing.seoul.go.kr' },
    fits: (a) =>
      a.region === 'seoul' &&
      (a.housing === 'monthly' || a.housing === 'jeonse') &&
      ok(a.income, 150) &&
      inAge(a.age, 19, 39),
    reason: () => '서울에서 이사할 수 있는 주거 형태예요',
    incomeDependent: true,
  },
  {
    id: 'jeonse-burteumok',
    name: '청년전용 버팀목 전세대출',
    org: '주택도시기금',
    category: '대출',
    kind: 'loan',
    amount: '연 1.8~2.7% · 수도권 최대 1억 5천만 원',
    annual: null,
    summary:
      '전세 보증금을 낮은 금리로 빌리는 상품입니다. 만 19~34세 무주택, 부부합산 소득 중위 150% 이하가 기준이고 보증금은 수도권 3억 원 이하입니다.',
    tip: '소득이 낮을수록 금리가 낮아집니다. 계약 전에 주택도시기금에서 한도를 먼저 조회해 보세요.',
    guide: { href: '/guide/housing-loan', label: '청년 전세대출 3종 비교' },
    official: { label: '주택도시기금', url: 'https://nhuf.molit.go.kr' },
    fits: (a) => a.housing === 'jeonse' && ok(a.income, 150) && inAge(a.age, 19, 34),
    reason: () => '전세로 살고 있어요',
    incomeDependent: true,
  },
  {
    id: 'jeonse-sme',
    name: '중소기업 취업청년 전세대출',
    org: '주택도시기금',
    category: '대출',
    kind: 'loan',
    amount: '연 1.0% · 최대 1억 원',
    annual: null,
    summary:
      '중소기업에 다니는 청년은 연 1.0%로 최대 1억 원까지 전세대출을 받을 수 있습니다. 시중은행 금리(연 3~4%대)와 차이가 큽니다.',
    tip: '재직 증명이 필요하고 전세보증금이 1억 원 이하여야 합니다. 입사 직후 바로 확인해 보세요.',
    guide: { href: '/guide/housing-loan', label: '청년 전세대출 3종 비교' },
    official: { label: '주택도시기금', url: 'https://nhuf.molit.go.kr' },
    fits: (a) => a.housing === 'jeonse' && a.status === 'employee' && inAge(a.age, 19, 34),
    reason: () => '전세로 살면서 재직 중이에요',
    incomeDependent: false,
  },
  {
    id: 'public-rental',
    name: '청년 전세임대·행복주택',
    org: 'LH',
    category: '주거',
    kind: 'asset',
    amount: '시세 60~80% 수준 임대료',
    annual: null,
    summary:
      '보증금을 지원받거나 시세보다 싼 임대료로 2년 이상 살 수 있는 공공임대입니다. 독립을 준비 중이라면 모집 공고를 확인해 볼 만합니다.',
    tip: '전세임대는 집주인의 임대차 동의가 필요합니다. 계약 전에 대상 주택인지 먼저 확인하세요.',
    guide: { href: '/guide/housing', label: '청년 주거정책 후기와 신청 팁' },
    official: { label: 'LH 마이홈', url: 'https://www.myhome.go.kr' },
    fits: (a) =>
      (a.housing === 'parents' || a.housing === 'dorm' || a.housing === 'jeonse') &&
      inAge(a.age, 19, 34),
    reason: (a) =>
      a.housing === 'parents' || a.housing === 'dorm'
        ? '지금은 주거비 부담이 없지만 독립할 때 쓸 수 있어요'
        : '전세에서 공공임대로 옮길 수 있어요',
    incomeDependent: false,
  },

  /* ── 취업 ─────────────────────────────────────────────── */
  {
    id: 'kukmin-1',
    name: '국민취업지원제도 1유형',
    org: '고용노동부',
    category: '취업',
    kind: 'cash',
    amount: '월 50만 원 × 최대 6개월 (총 300만 원)',
    annual: 3_000_000,
    summary:
      '구직 중인 저소득 청년에게 구직촉진수당 월 50만 원을 최대 6개월 지급합니다. 만 15~69세, 가구 중위소득 60% 이하·재산 4억 원 이하가 기준입니다.',
    tip: '고용24에서 신청하고 취업활동계획을 이행해야 수당이 계속 나옵니다. 중도 취업하면 수당은 중단됩니다.',
    guide: { href: '/guide/job-seeker', label: '취준생이 받을 수 있는 지원금' },
    official: { label: '고용24', url: 'https://www.work24.go.kr' },
    fits: (a) => a.status === 'jobseeker' && ok(a.income, 60),
    reason: () => '취업 준비 중이고 가구 소득이 중위 60% 이하예요',
    incomeDependent: true,
  },
  {
    id: 'kukmin-2',
    name: '국민취업지원제도 2유형',
    org: '고용노동부',
    category: '취업',
    kind: 'cash',
    amount: '취업활동비 최대 195만 원',
    annual: 1_950_000,
    summary:
      '1유형 소득 기준을 넘으면 2유형으로 취업활동비를 받을 수 있습니다. 훈련참여지원금(월 최대 28.4만 원)과 구직활동지원금 등으로 구성됩니다.',
    tip: '1유형과 2유형은 동시에 신청할 수 없습니다. 본인에게 맞는 유형을 골라야 합니다.',
    guide: { href: '/guide/job-seeker', label: '취준생이 받을 수 있는 지원금' },
    official: { label: '고용24', url: 'https://www.work24.go.kr' },
    fits: (a) => a.status === 'jobseeker' && a.income === 'p100',
    reason: () => '취업 준비 중이고 1유형 소득 기준을 조금 넘어요',
    incomeDependent: false,
  },
  {
    id: 'youth-job-fund',
    name: '청년구직활동지원금',
    org: '지자체·청년센터',
    category: '취업',
    kind: 'cash',
    amount: '월 50만 원 × 최대 6개월',
    annual: null,
    summary:
      '졸업(예정) 후 2년 이내인 만 18~34세 미취업 청년에게 구직활동비를 지원합니다. 국민취업지원제도와 비슷하지만 별개 제도입니다.',
    tip: '국민취업지원제도와 동시에 받을 수 있는지는 공고마다 다릅니다. 신청 전에 확인하세요.',
    guide: { href: '/guide/job-seeker', label: '취준생이 받을 수 있는 지원금' },
    official: { label: '온통청년', url: 'https://www.youthcenter.go.kr' },
    fits: (a) => a.status === 'jobseeker' && ok(a.income, 120) && inAge(a.age, 19, 34),
    reason: () => '취업 준비 중인 만 34세 이하예요',
    incomeDependent: true,
  },
  {
    id: 'gyeonggi-interview',
    name: '경기도 청년 면접수당',
    org: '경기도',
    category: '취업',
    kind: 'cash',
    amount: '면접 1회 5만 원 × 최대 10회 (50만 원)',
    annual: 500_000,
    summary:
      '면접을 볼 때마다 5만 원씩, 최대 10회까지 지역화폐로 지급합니다. 합격·불합격과 상관없이 면접 확인서만 있으면 됩니다.',
    tip: '면접 확인서를 그때그때 받아 두세요. 경기도 일자리 포털에서 온라인 신청합니다.',
    guide: { href: '/guide/gyeonggi', label: '경기도 청년 정책 조합' },
    official: { label: '경기도', url: 'https://www.gg.go.kr' },
    fits: (a) => a.region === 'gyeonggi' && a.status === 'jobseeker' && inAge(a.age, 19, 34),
    reason: () => '경기에서 취업 준비 중이에요',
    incomeDependent: false,
  },
  {
    id: 'busan-interview',
    name: '부산 청년 면접교통비',
    org: '부산시',
    category: '취업',
    kind: 'cash',
    amount: '1인 최대 30만 원',
    annual: 300_000,
    summary:
      '미취업 청년이 면접을 보러 갈 때 쓴 교통비를 1인 최대 30만 원까지 지원합니다. 면접 참여 증빙이 필요합니다.',
    tip: '교통카드 내역과 면접 확인서를 모아 두셔야 합니다. 증빙이 부족하면 금액이 깎입니다.',
    guide: { href: '/guide/busan', label: '부산 청년 정책 조합' },
    official: { label: '부산광역시', url: 'https://www.busan.go.kr' },
    fits: (a) => a.region === 'busan' && a.status === 'jobseeker',
    reason: () => '부산에서 구직 활동 중이에요',
    incomeDependent: false,
  },
  {
    id: 'busan-skill',
    name: '부산 청년 역량강화 지원',
    org: '부산시',
    category: '취업',
    kind: 'cash',
    amount: '자격증·훈련비 일부 지원',
    annual: null,
    summary:
      '자격증 응시료, 직업훈련비, 온라인 강의비를 사후 정산 방식으로 지원합니다. 만 19~34세 미취업 청년이 대상입니다.',
    tip: '국민내일배움카드와 중복 여부를 확인하세요. 두 개를 같이 쓰면 교육비 부담이 거의 없어집니다.',
    guide: { href: '/guide/busan', label: '부산 청년 정책 조합' },
    official: { label: '부산광역시', url: 'https://www.busan.go.kr' },
    fits: (a) =>
      a.region === 'busan' &&
      (a.status === 'student' || a.status === 'jobseeker') &&
      inAge(a.age, 19, 34),
    reason: () => '부산에서 배우거나 구직 중이에요',
    incomeDependent: false,
  },

  /* ── 금융·세금 ────────────────────────────────────────── */
  {
    id: 'future-savings',
    name: '청년미래적금 (정부기여금)',
    org: '서민금융진흥원·은행',
    category: '금융',
    kind: 'cash',
    amount: '정부기여금 납입액의 6~12% (월 최대 3만~6만 원, 3년 108만~216만 원)',
    annual: null,
    summary:
      '월 50만 원까지 넣으면 정부가 납입액의 6%(일반형)·2%(우대형)를 기여금으로 더해 주는 3년 만기 자유적립식 상품입니다. 만 19~34세, 총급여 7,500만 원(종합소득 6,300만 원) 이하·가구 중위 200% 이하가 가입 기준입니다.',
    tip: '2026년에는 1·2차 모집이 끝났고, 3차 모집이 2027년 1분기로 예고되어 있습니다(날짜 미정). 청년도약계좌(기여금 월 최대 3.3만 원)와는 하나만 가질 수 있고, 도약계좌를 만기까지 유지하면 가입할 수 없습니다.',
    guide: { href: '/guide/finance', label: '청년도약계좌 vs 청년미래적금' },
    official: { label: '서민금융진흥원', url: 'https://www.kinfa.or.kr' },
    fits: (a) =>
      (a.status === 'employee' || a.status === 'founder') &&
      inAge(a.age, 19, 34) &&
      ok(a.income, 200),
    reason: () => '근로·사업소득이 있어 가입할 수 있어요',
    incomeDependent: true,
  },
  {
    id: 'tax-sme',
    name: '중소기업 청년 소득세 감면',
    org: '국세청',
    category: '세금',
    kind: 'tax',
    amount: '소득세 90% 감면 · 5년',
    annual: null,
    summary:
      '중소기업에 다니는 만 15~34세 청년은 5년간 소득세의 90%를 감면받습니다. 연봉 3,000만 원 기준으로 연 100만 원 이상 차이가 납니다.',
    tip: '회사 인사담당자에게 감면 신청서를 내면 됩니다. 군 복무 기간은 최대 6년까지 나이에서 빼 줍니다.',
    guide: { href: '/guide/first-job', label: '사회초년생 정책 체크리스트' },
    official: { label: '국세청 홈택스', url: 'https://www.hometax.go.kr' },
    fits: (a) => a.status === 'employee' && inAge(a.age, 19, 34),
    reason: () => '재직 중인 만 34세 이하예요 (중소기업 재직자)',
    incomeDependent: false,
  },
  {
    id: 'naeil-chaewum',
    name: '청년내일채움공제',
    org: '고용노동부',
    category: '자산',
    kind: 'asset',
    amount: '2년 근속 시 1,200만 원 목돈',
    annual: null,
    summary:
      '중소기업에 취업한 청년이 2년을 채우면 본인 납입(월 12.5만 원)에 회사·정부 지원이 더해져 1,200만 원 목돈이 됩니다.',
    tip: '입사 후 신청 기한이 정해져 있습니다. 채용 후 가능한 빨리 신청할수록 유리합니다.',
    guide: { href: '/guide/first-job', label: '사회초년생 정책 체크리스트' },
    official: { label: '고용24', url: 'https://www.work24.go.kr' },
    fits: (a) => a.status === 'employee' && inAge(a.age, 19, 34),
    reason: () => '재직 중인 만 34세 이하예요 (중소기업 재직자)',
    incomeDependent: false,
  },
  {
    id: 'gyeonggi-basic',
    name: '경기도 청년 기본소득',
    org: '경기도',
    category: '지역',
    kind: 'cash',
    amount: '연 100만 원 (분기 25만 원 지역화폐)',
    annual: 1_000_000,
    summary:
      '만 24세 경기도 청년에게 분기마다 25만 원씩 지역화폐로 지급합니다. 경기도 3년 이상 거주 또는 합산 10년 이상이 조건이고 소득 기준은 없습니다.',
    tip: '소득·재산 기준이 없어 취업자·학생·구직자 모두 신청할 수 있습니다. 분기마다 직접 신청해야 합니다.',
    guide: { href: '/guide/gyeonggi', label: '경기도 청년 정책 조합' },
    official: { label: '경기도', url: 'https://www.gg.go.kr' },
    fits: (a) => a.region === 'gyeonggi' && a.age === 'a19_24',
    reason: () => '경기 거주 만 24세(19~24세 구간)예요',
    incomeDependent: false,
  },
  {
    id: 'gyeonggi-transit',
    name: '경기도 청년 교통비 지원',
    org: '경기도',
    category: '교통',
    kind: 'cash',
    amount: '연 12만 원 교통카드 포인트',
    annual: 120_000,
    summary:
      '경기도에 사는 만 19~39세 청년에게 연 12만 원을 교통카드 포인트로 지급합니다. 대중교통 이용 여부와 상관없이 지급됩니다.',
    tip: 'K-패스와 별개로 신청할 수 있습니다. 신청 후 교통카드에 포인트로 충전됩니다.',
    guide: { href: '/guide/gyeonggi', label: '경기도 청년 정책 조합' },
    official: { label: '경기도', url: 'https://www.gg.go.kr' },
    fits: (a) => a.region === 'gyeonggi' && inAge(a.age, 19, 39),
    reason: () => '경기 거주 만 39세 이하예요',
    incomeDependent: false,
  },
  {
    id: 'kpass',
    name: 'K-패스 (청년 대중교통 환급)',
    org: '국토교통부',
    category: '교통',
    kind: 'cash',
    amount: '교통비의 30% 환급 (월 6만 원 이용 시 연 약 22만 원)',
    annual: 216_000,
    summary:
      '대중교통을 월 15회 이상 이용하면 결제액의 일부를 돌려받습니다. 청년 구간은 환급률이 더 높아 월 6만 원을 쓰면 한 달에 1만 8천 원 정도 돌려받습니다.',
    tip: '한 달 교통비가 6만 원이면 연 20만 원 넘게 아낄 수 있습니다. 카드사 앱에서 가입합니다.',
    guide: { href: '/guide/first-job', label: '사회초년생 정책 체크리스트' },
    official: { label: 'K-패스', url: 'https://www.k-pass.kr' },
    fits: (a) => inAge(a.age, 19, 39),
    reason: () => '만 19세 이상이면 가입할 수 있어요',
    incomeDependent: false,
  },
  {
    id: 'local-generic',
    name: '거주 지자체 청년 정책',
    org: '기초·광역 지자체',
    category: '지역',
    kind: 'cash',
    amount: '공고별 상이',
    annual: null,
    summary:
      '인천과 그 외 지역도 시·도와 시·군·구가 자체 청년 사업을 운영합니다. 면접비·교통비·문화비처럼 금액은 작지만 받기 쉬운 사업이 많습니다.',
    tip: '온통청년에서 거주 시·군·구를 선택하면 우리 지역 사업만 추려 볼 수 있습니다.',
    guide: { href: '/guide/seoul', label: '지역별 청년 정책 구성 예시' },
    official: { label: '온통청년', url: 'https://www.youthcenter.go.kr' },
    fits: (a) => (a.region === 'incheon' || a.region === 'other') && inAge(a.age, 19, 39),
    reason: (a) => `${regionLabel[a.region]} 거주 청년이에요`,
    incomeDependent: false,
  },
];

/* ── 진단 실행 ─────────────────────────────────────────────── */

export interface MatchedSupport {
  item: SupportItem;
  reason: string;
  incomeUnconfirmed: boolean;
}

/** 결과 카드의 다음 단계는 자매 사이트 카드(SeriesNextSteps)와 같은 모양을 쓴다. */
export type NextStep = SeriesNextStep;

export interface DiagnosisResult {
  answers: DiagnosisAnswers;
  profile: { key: StepKey; label: string }[];
  items: MatchedSupport[];
  cashItems: MatchedSupport[];
  assetItems: MatchedSupport[];
  taxItems: MatchedSupport[];
  loanItems: MatchedSupport[];
  cashTotal: number;
  nextSteps: NextStep[];
  ageOutOfRange: boolean;
  incomeUnconfirmed: boolean;
}

const KIND_ORDER: Record<MoneyKind, number> = { cash: 1, asset: 2, tax: 3, loan: 4 };

function labelOf(key: StepKey, value: string): string {
  const list: Record<StepKey, Option<string>[]> = {
    age: AGE_OPTIONS,
    region: REGION_OPTIONS,
    status: STATUS_OPTIONS,
    housing: HOUSING_OPTIONS,
    income: INCOME_OPTIONS,
  };
  return list[key].find((o) => o.value === value)?.label ?? value;
}

function buildNextSteps(a: DiagnosisAnswers): NextStep[] {
  const steps: NextStep[] = [];

  if (a.housing === 'jeonse') {
    steps.push({
      site: '모든 체크',
      title: '전세 계약 전 안전 점검',
      desc: '등기부등본·보증보험·확정일자까지 11개 항목으로 계약 전에 확인하세요.',
      href: 'https://check.moduncalc.com/jeonse-safety',
    });
    steps.push({
      site: '모든 계산기',
      title: '전월세 전환 계산기',
      desc: '보증금과 월세를 같은 기준으로 환산해 유리한 쪽을 계산합니다.',
      href: 'https://moduncalc.com/realestate/convert',
    });
  } else if (a.housing === 'monthly') {
    steps.push({
      site: '모든 계산기',
      title: '전월세 전환 계산기',
      desc: '월세를 계속 낼지, 전세로 옮길지 같은 기준으로 비교해 보세요.',
      href: 'https://moduncalc.com/realestate/convert',
    });
    steps.push({
      site: '모든 체크',
      title: '1인 가구 지출 점검',
      desc: '월세·관리비·통신비를 포함해 매달 새는 돈을 12개 항목으로 확인합니다.',
      href: 'https://check.moduncalc.com/single-household',
    });
  } else {
    steps.push({
      site: '모든 체크',
      title: '1인 가구 지출 점검',
      desc: '독립을 준비 중이라면 첫 달에 들어갈 고정 지출을 먼저 확인하세요.',
      href: 'https://check.moduncalc.com/single-household',
    });
  }

  if (a.status === 'jobseeker') {
    steps.push({
      site: '모든 체크',
      title: '실업급여 수급 자격 점검',
      desc: '퇴사 사유·가입 기간·이직확인서까지 10개 항목으로 확인합니다.',
      href: 'https://check.moduncalc.com/jobless-benefit',
    });
    steps.push({
      site: '모든 계산기',
      title: '실업급여 계산기',
      desc: '내 평균임금과 가입 기간으로 받을 수 있는 금액과 기간을 계산합니다.',
      href: 'https://moduncalc.com/pension/jobless',
    });
  } else if (a.status === 'employee') {
    steps.push({
      site: '모든 계산기',
      title: '연봉 실수령액 계산기',
      desc: '세전 연봉에서 4대보험·세금을 뺀 실제 입금액을 확인하세요.',
      href: 'https://moduncalc.com/salary',
    });
    steps.push({
      site: '모든 서식',
      title: '근로계약서 작성',
      desc: '근로시간·임금·휴게 조건을 빠뜨리지 않고 작성하는 서식입니다.',
      href: 'https://form.moduncalc.com/geunro-gyeyakseo',
    });
  } else if (a.status === 'student') {
    steps.push({
      site: '모든 체크',
      title: '알바 권리 점검',
      desc: '최저임금·주휴수당·근로계약서까지 아르바이트생이 확인할 항목입니다.',
      href: 'https://check.moduncalc.com/part-time-rights',
    });
    steps.push({
      site: '모든 서식',
      title: '근로계약서 작성',
      desc: '단기 아르바이트도 서면 계약이 원칙입니다. 표준 서식으로 작성하세요.',
      href: 'https://form.moduncalc.com/geunro-gyeyakseo',
    });
  } else {
    steps.push({
      site: '모든 체크',
      title: '프리랜서·1인 사업자 세금 점검',
      desc: '원천징수·부가세·종합소득세 신고 시기를 10개 항목으로 확인합니다.',
      href: 'https://check.moduncalc.com/freelancer-tax',
    });
    steps.push({
      site: '모든 계산기',
      title: '부가세 계산기',
      desc: '공급가액과 부가세를 역산해 청구 금액을 정확히 만드세요.',
      href: 'https://moduncalc.com/tax/vat',
    });
  }

  return steps.slice(0, 3);
}

export function diagnose(a: DiagnosisAnswers): DiagnosisResult {
  const matched: MatchedSupport[] = [];

  for (const entry of CATALOG) {
    if (!entry.fits(a)) continue;
    const incomeUnconfirmed = entry.incomeDependent && a.income === 'unknown';
    matched.push({ item: entry, reason: entry.reason(a), incomeUnconfirmed });
  }

  matched.sort((x, y) => {
    const kindDiff = KIND_ORDER[x.item.kind] - KIND_ORDER[y.item.kind];
    if (kindDiff !== 0) return kindDiff;
    return (y.item.annual ?? -1) - (x.item.annual ?? -1);
  });

  const cashItems = matched.filter((m) => m.item.kind === 'cash');
  const cashTotal = cashItems.reduce((sum, m) => sum + (m.item.annual ?? 0), 0);

  return {
    answers: a,
    profile: (['age', 'region', 'status', 'housing', 'income'] as StepKey[]).map((key) => ({
      key,
      label: labelOf(key, a[key]),
    })),
    items: matched,
    cashItems,
    assetItems: matched.filter((m) => m.item.kind === 'asset'),
    taxItems: matched.filter((m) => m.item.kind === 'tax'),
    loanItems: matched.filter((m) => m.item.kind === 'loan'),
    cashTotal,
    nextSteps: buildNextSteps(a),
    ageOutOfRange: a.age === 'out',
    incomeUnconfirmed: a.income === 'unknown',
  };
}

/* ── 표시 도우미 ───────────────────────────────────────────── */

/** 2,400,000 → '240만 원' */
export function manwon(value: number): string {
  if (value <= 0) return '0원';
  if (value >= 100_000_000) {
    const eok = value / 100_000_000;
    return `${Number.isInteger(eok) ? eok : eok.toFixed(1)}억 원`;
  }
  const man = value / 10_000;
  return `${Number.isInteger(man) ? man.toLocaleString('ko-KR') : Math.round(man).toLocaleString('ko-KR')}만 원`;
}

/** 결과를 문자·메모로 옮길 수 있는 평문으로 만든다. */
export function buildShareText(result: DiagnosisResult): string {
  const lines: string[] = [];
  lines.push('[모든 지원금] 1분 청년 지원금 조합 진단');
  lines.push(`내 조건: ${result.profile.map((p) => p.label).join(' · ')}`);
  lines.push('');

  if (result.ageOutOfRange) {
    lines.push('만 39세를 넘으면 청년 제도 대부분이 대상이 아닙니다. 나이 제한이 없는 제도만 추렸습니다.');
    lines.push('');
  }

  if (result.cashItems.length > 0) {
    lines.push(`■ 1년 기준 현금성 지원 최대 약 ${manwon(result.cashTotal)}`);
    for (const { item } of result.cashItems) {
      lines.push(`- ${item.name}: ${item.amount}`);
    }
    lines.push('');
  }

  const extra = [...result.assetItems, ...result.taxItems, ...result.loanItems];
  if (extra.length > 0) {
    lines.push('■ 함께 챙길 수 있는 제도');
    for (const { item } of extra) {
      lines.push(`- ${item.name}: ${item.amount}`);
    }
    lines.push('');
  }

  lines.push('※ 공고 기준 최대 금액이며 실제 수령은 심사에 따라 달라집니다.');
  lines.push('※ 자세한 자격·신청 방법: https://youth.moduncalc.com/guide');
  return lines.join('\n');
}
