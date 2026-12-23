/**
 * 정책 상세 페이지의 '해석·가이드' 콘텐츠를 만드는 모듈.
 *
 * 왜 필요한가
 * - 정책 데이터는 온통청년 공공 API 원문을 정리한 것이라, 요약·지원내용·신청방법만
 *   그대로 보여 주면 다른 사이트와 같은 문장이 대부분이 된다(중복·저가치 콘텐츠).
 * - 그래서 원문 필드에서 뽑아낼 수 있는 사실(연령·지역·소득·기한·기관·신청 창구)을
 *   근거로 '이 정책을 어떻게 읽어야 하는지'를 서버에서 계산해 붙인다.
 *
 * 원칙
 * 1) 확인한 값만 쓴다. DB 필드에 없는 자격·금액·기한은 만들어 넣지 않고
 *    "공고에 표시되지 않았습니다. 원문에서 확인하세요"로 남긴다.
 * 2) 카테고리별 일반 절차(서류 발급처, 중복 수혜 원칙)는 이 사이트 가이드에 정리해 둔
 *    2026년 기준 내용만 옮겨 적는다. 근거가 약한 조합은 '공고 확인'으로 표기한다.
 * 3) 품질 점수(policyQuality)로 원문이 지나치게 빈약한 페이지를 가려내
 *    검색 노출(noindex)과 사이트맵 우선순위에서 제외한다.
 */

import type { Policy } from './types';
import { daysUntil } from './time';

/* ── 기준값 ─────────────────────────────────────────────── */

/** 2026년 기준 중위소득(1인 가구, 월). 가이드·홈에서 쓰는 값과 같은 출처. */
const MEDIAN_1P = 2_564_238;

const THIS_YEAR = 2026;

/* ── 품질 판정 ──────────────────────────────────────────── */

export interface QualityResult {
  /** 원문 필드(요약+지원내용+신청방법+자격원문) 글자 수 합 */
  rawTextLength: number;
  /** 0~6. 원문 충실도 + 구조화 필드 유무 */
  score: number;
  /** 검색에 내보내지 않을 만큼 빈약한가 */
  thin: boolean;
  reasons: string[];
}

/** 품질 판정에 쓰는 필드만 받는다(사이트맵처럼 일부 컬럼만 조회할 때도 사용). */
export type QualityInput = Pick<
  Policy,
  'summary' | 'benefit' | 'how_to_apply' | 'raw_eligibility' | 'min_age' | 'max_age' | 'apply_url' | 'apply_end'
>;

export function rawTextLength(p: QualityInput): number {
  return [p.summary, p.benefit, p.how_to_apply, p.raw_eligibility]
    .map((v) => (v ?? '').trim().length)
    .reduce((a, b) => a + b, 0);
}

export function policyQuality(p: QualityInput): QualityResult {
  const len = rawTextLength(p);
  const hasHowTo = Boolean(p.how_to_apply?.trim());
  const hasAge = p.min_age != null || p.max_age != null;
  const hasUrl = Boolean(p.apply_url);
  const hasDeadline = Boolean(p.apply_end);

  let score = 0;
  if (len >= 500) score += 2;
  else if (len >= 300) score += 1;
  if (hasHowTo) score += 1;
  if (hasAge) score += 1;
  if (hasUrl) score += 1;
  if (hasDeadline) score += 1;

  const reasons: string[] = [];
  if (len < 150) reasons.push('원문 150자 미만');
  else if (len < 300) reasons.push('원문 300자 미만');
  if (!hasHowTo) reasons.push('신청 방법 없음');
  if (!hasAge) reasons.push('연령 기준 없음');

  // 극단적으로 얇거나, 얇은데 신청 방법까지 없으면 검색 노출 대상에서 뺀다.
  const thin = len < 150 || (len < 300 && !hasHowTo);

  return { rawTextLength: len, score, thin, reasons };
}

/** 사이트맵 우선순위: 내용이 충실한 페이지만 높게 준다. */
export function sitemapPriority(p: QualityInput): number {
  const { score } = policyQuality(p);
  if (score >= 5) return 0.8;
  if (score >= 3) return 0.6;
  return 0.4;
}

/* ── 표시 도우미 ────────────────────────────────────────── */

function clean(text: string | null | undefined): string {
  return (text ?? '').replace(/\s+/g, ' ').trim();
}

/** 받침 유무로 조사를 고른다. (은/는, 이/가, 을/를) */
function hasBatchim(word: string): boolean | null {
  const last = word.trim().slice(-1);
  const code = last.charCodeAt(0);
  if (Number.isNaN(code) || code < 0xac00 || code > 0xd7a3) return null;
  return (code - 0xac00) % 28 !== 0;
}

function withParticle(word: string, withBatchim: string, withoutBatchim: string): string {
  const has = hasBatchim(word);
  if (has == null) return word;
  return `${word}${has ? withBatchim : withoutBatchim}`;
}

/** 공공데이터 원문에 붙은 기호(ㅇ, ○, →, -)를 걷어내 읽히는 문장으로 만든다. */
function readable(text: string | null | undefined): string {
  return clean(text)
    .replace(/(^|\s)[ㅇ○◦●▪]\s*/g, ' ')
    .replace(/\s*→\s*/g, ' · ')
    .replace(/\s*(\*\*|__)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** 첫 문장만 잘라 낸다. 원문이 긴 공고문을 그대로 인용하면 읽기 어려워진다. */
function firstSentence(text: string | null | undefined, max = 180): string {
  const value = readable(text);
  if (!value) return '';
  // "1992. 1. 1." 같은 날짜 표기에서 끊기지 않도록, 문장부호 뒤에 숫자가 아닌 글자가 올 때만 자른다.
  const cut = value.split(/(?<=[.!?。])\s+(?=[^0-9\s])/)[0] ?? value;
  const sentence = cut.length > max ? `${cut.slice(0, max).trim()}…` : cut;
  return sentence;
}

function dotDate(value: string | null): string | null {
  if (!value) return null;
  return value.slice(0, 10).replace(/-/g, '.');
}

/** 2026-12-04 → 12월 4일 */
function koreanDate(value: string | null): string | null {
  if (!value) return null;
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  return `${Number(m[2])}월 ${Number(m[3])}일`;
}

function regionText(p: Policy): string {
  const regions = (p.regions ?? []).filter(Boolean);
  if (regions.length === 0) return '지역 제한 없음';
  if (regions.includes('전국')) return '전국';
  return regions.join('·');
}

function ageRange(p: Policy): { text: string; birth: string | null } {
  const { min_age: min, max_age: max } = p;
  if (min != null && max != null) {
    return {
      text: `만 ${min}세 ~ 만 ${max}세`,
      birth: `${THIS_YEAR - max}년 ~ ${THIS_YEAR - min}년생`,
    };
  }
  if (min != null) return { text: `만 ${min}세 이상`, birth: null };
  if (max != null) return { text: `만 ${max}세 이하`, birth: null };
  return { text: '공고에 연령 기준이 표시되지 않음', birth: null };
}

function incomeText(p: Policy): string | null {
  if (p.income_pct == null) return null;
  const monthly = Math.round((MEDIAN_1P * p.income_pct) / 100 / 10_000);
  return `가구 기준 중위소득 ${p.income_pct}% 이하 (2026년 1인 가구 기준 월 약 ${monthly.toLocaleString('ko-KR')}만 원)`;
}

function employmentText(p: Policy): string | null {
  const list = (p.employment ?? []).filter(Boolean);
  return list.length > 0 ? list.join('·') : null;
}

/** 마감까지 남은 일수 (KST 달력 날짜 기준). 서버에서만 호출한다. */
export function daysLeft(end: string | null, now: number): number | null {
  return daysUntil(end, now);
}

/* ── 기준 시각 ─────────────────────────────────────────── */

/**
 * 페이지를 그리는 시점의 현재 시각(ms).
 * 컴포넌트 본문에서 Date.now() 를 직접 부르지 않도록 서버 쪽 계산을 이 함수로 모은다.
 */
export function serverNow(): number {
  return Date.now();
}

/* ── 카테고리 지식 ─────────────────────────────────────── */

interface CategoryKnowledge {
  /** 이 분야 사업이 보통 어떤 구조로 돌아가는지 (2~3문장) */
  overview: string;
  /** 이 분야에서 자주 확인하는 서류 */
  documents: { label: string; desc: string; where: string }[];
  /** 이 분야에서 흔히 걸리는 지점. when 이 있으면 사업 문구가 맞을 때만 보여 준다. */
  cautions: { text: string; when?: RegExp }[];
  /** 중복 수혜 원칙 */
  overlap: string;
  /** 이 분야를 더 깊게 설명한 사이트 내부 가이드 */
  guide: { href: string; label: string };
}

const KNOWLEDGE: Record<Domain, CategoryKnowledge> = {
  주거: {
    overview:
      '주거 분야 지원은 크게 세 갈래입니다. 월세·이사비처럼 현금을 주는 사업, 전세임대·행복주택처럼 임대료 자체를 낮춰 주는 사업, 버팀목 전세대출처럼 보증금을 빌려 주는 상품입니다. 세 갈래는 신청 창구도 심사 기준도 달라서, 하나가 안 된다고 다른 하나까지 안 되는 경우는 드뭅니다. 다만 현금 지원은 대부분 무주택이면서 가구 소득이 중위소득 150% 이하일 때 신청할 수 있습니다.',
    documents: [
      { label: '임대차계약서 사본', desc: '임대인·임차인 서명과 계약 기간이 보이는 면', where: '보관 중인 계약서' },
      { label: '주민등록등본', desc: '전입일과 세대 구성 확인', where: '정부24' },
      { label: '건강보험료 납부확인서', desc: '가구 소득 확인용(공고에 따라 소득금액증명원)', where: '국민건강보험공단' },
    ],
    cautions: [
      {
        text: '무주택 요건은 본인만이 아니라 세대 전체 주택 소유 여부로 보는 경우가 많습니다. 부모님 집에 주소가 올라가 있으면 세대 분리 여부부터 확인하세요.',
        when: /무주택|주택 소유/,
      },
      {
        text: '전입신고일이 기준일보다 늦으면 신청이 막힙니다. 이사 예정이라면 계약 전에 기준일을 먼저 확인하는 편이 안전합니다.',
        when: /전입|거주|주민등록/,
      },
    ],
    overlap:
      '월세 지원과 전세임대·행복주택은 주거 형태가 달라 같은 기간에 함께 받기 어렵습니다. 국토교통부 청년월세지원과 지자체 월세 사업은 중복이 제한되는 경우가 있으니, 두 곳에 모두 신청하기 전에 관할 기관에 확인하세요.',
    guide: { href: '/guide/housing', label: '청년 주거정책 신청 팁' },
  },
  취업: {
    overview:
      '취업 분야는 고용노동부 사업(국민취업지원제도, 고용24)과 지자체 사업(면접수당, 구직활동비)이 겹쳐 있습니다. 중앙정부 사업은 소득·재산 기준으로, 지자체 사업은 거주지와 나이로 대상을 가르는 경우가 많습니다. 그래서 같은 사람이 두 곳에서 각각 다른 지원을 받는 조합이 자주 나옵니다.',
    documents: [
      { label: '구직등록확인서', desc: '워크넷 구직 등록 사실 확인', where: '워크넷(work.go.kr)' },
      { label: '고용보험 자격 이력 내역서', desc: '재직·이직 이력 확인(실업급여 관련 사업)', where: '고용24' },
      { label: '최종학력 졸업증명서', desc: '졸업·중퇴 여부 확인', where: '정부24' },
    ],
    cautions: [
      {
        text: '재학생·휴학생은 제외하는 사업이 많습니다. 졸업유예나 수료 상태라면 지원 가능 여부가 갈리므로 공고의 "신청 제외 대상"을 먼저 읽어 보세요.',
        when: /재학|휴학|대학생|졸업/,
      },
      {
        text: '구직활동 이행(면접 응시, 교육 수강)을 조건으로 다음 회차 지급이 결정되는 사업이 많습니다. 신청만 하고 활동을 기록하지 않으면 중간에 지급이 끊깁니다.',
        when: /구직|취업|수당|활동/,
      },
      {
        text: '면접수당·교통비처럼 실비를 정산하는 사업은 면접 확인서와 카드·교통 내역이 없으면 금액이 깎이거나 지급되지 않습니다. 면접 직후에 증빙을 받아 두세요.',
        when: /면접|교통비|실비|정산/,
      },
    ],
    overlap:
      '국민취업지원제도 1유형(구직촉진수당)과 2유형(취업활동비)은 동시에 신청할 수 없습니다. 실업급여를 받는 기간에는 1유형 구직촉진수당이 중복 지급되지 않으므로, 실업급여가 끝난 뒤 신청 일정을 잡는 편이 좋습니다. 지자체 구직활동지원금과의 중복 여부는 공고마다 다릅니다.',
    guide: { href: '/guide/job-seeker', label: '취준생이 받을 수 있는 지원금' },
  },
  금융: {
    overview:
      '금융·자산 분야는 목돈을 만들어 주는 상품(청년도약계좌, 청년미래적금, 청년내일채움공제)과 이자·보증료를 깎아 주는 사업(전세보증금반환보증 보증료 지원 등)으로 나뉩니다. 상품형은 가입 시점의 소득·나이 기준을 충족해야 하고, 만기까지 유지해야 정부기여금과 비과세 혜택이 남는 구조가 많습니다.',
    documents: [
      { label: '소득금액증명원', desc: '최근 1년 소득 확인', where: '국세청 홈택스' },
      { label: '건강보험 자격득실확인서', desc: '직장·지역가입 이력 확인', where: '국민건강보험공단' },
      { label: '통장사본', desc: '지급·납입 계좌 확인(예금주 본인)', where: '거래 은행' },
    ],
    cautions: [
      {
        text: '만기·유지 조건이 붙은 상품은 중도 해지하면 정부기여금과 비과세 혜택이 모두 사라집니다. 목돈이 묶여도 생활이 가능한지 먼저 계산해 보세요.',
        when: /적금|도약|공제|납입|만기|기여금/,
      },
      {
        text: '가입 시점의 소득 기준을 충족해도, 다음 연도 소득이 기준을 넘으면 추가 납입이 제한되는 상품이 있습니다.',
        when: /적금|도약|납입/,
      },
    ],
    overlap:
      '청년도약계좌와 청년미래적금은 한 사람이 동시에 가질 수 없습니다. 청년도약계좌 신규가입은 2025년 12월 31일 끝났고, 청년미래적금은 반기 기준으로 모집 기간을 엽니다(2026년 1·2차 종료, 3차는 2027년 1분기 예정). 기존 도약계좌 가입자는 모집 기간에 맞춰 특별중도해지로 갈아탈 수 있고, 갈아탈 때 기존 기여금과 비과세는 그대로 인정되지만 계좌 개설 순서를 틀리면 납입할 수 없습니다. 청년내일채움공제는 성격이 달라 별도 가입이 가능한 경우가 많으나 근속 요건이 겹치므로 공고를 확인하세요.',
    guide: { href: '/guide/finance', label: '청년도약계좌 vs 청년미래적금' },
  },
  교육: {
    overview:
      '교육 분야는 학자금·등록금 지원, 자격증·어학시험 응시료 지원, 직업훈련비 지원으로 나뉩니다. 학자금 지원은 한국장학재단의 소득구간과 연동되는 경우가 많고, 응시료·훈련비는 일단 본인이 결제한 뒤 영수증으로 돌려받는 사후 정산 방식이 흔합니다.',
    documents: [
      { label: '재학증명서 또는 휴학증명서', desc: '현재 학적 상태 확인', where: '학교 포털' },
      { label: '성적증명서', desc: '직전 학기 이수 학점 확인(성적 기준이 있는 사업)', where: '학교 포털' },
      { label: '학자금 지원구간 확인서', desc: '한국장학재단 소득구간 확인', where: '한국장학재단' },
    ],
    cautions: [
      {
        text: '성적 기준(직전 학기 몇 점 이상)이 붙은 사업이 많습니다. 신청 직전 학기 성적을 미리 확인하세요.',
        when: /성적|학점|장학/,
      },
      {
        text: '응시료·훈련비 지원은 결제일이 접수 기간 안에 있어야 인정되는 경우가 많습니다. 먼저 결제하고 나중에 신청하면 반려될 수 있습니다.',
        when: /응시료|훈련비|수강료|교육비/,
      },
    ],
    overlap:
      '학자금 지원은 한국장학재단 지원구간과 연동되어 교내·교외 장학금과 중복 수혜가 제한될 수 있습니다. 같은 시험 응시료를 두 사업에서 각각 받는 것은 대체로 불가하니, 한 곳을 골라 신청하세요.',
    guide: { href: '/guide/checklist', label: '정책 신청 서류 준비 가이드' },
  },
  복지: {
    overview:
      '복지·문화·건강 분야는 대상이 좁은 대신 경쟁이 덜한 사업이 많습니다. 자립준비청년, 한부모가정, 장애인, 북한이탈주민처럼 특정 조건이 있는 사람만 신청할 수 있어서, 조건에 해당한다면 다른 지원금과 함께 챙길 여지가 큽니다. 신청 창구는 주민센터(행정복지센터)나 복지로가 중심입니다.',
    documents: [
      { label: '주민등록등본', desc: '세대 구성과 거주지 확인', where: '정부24' },
      { label: '복지대상자 확인서', desc: '수급자·차상위 등 자격 확인(해당 시)', where: '주민센터' },
      { label: '통장사본', desc: '지원금 입금 계좌 확인', where: '거래 은행' },
    ],
    cautions: [
      {
        text: '대상이 특정 조건(보호종료, 장애 등록 등)에 한정된 사업은 증빙 서류가 자격의 핵심입니다. 해당 확인서를 먼저 발급받아 두세요.',
        when: /자립|보호종료|장애|한부모|북한이탈/,
      },
      {
        text: '문화비 지원은 카드·포인트로 지급되어 사용처가 정해져 있는 경우가 많습니다. 현금처럼 쓸 수 있다고 생각하면 안 됩니다.',
        when: /문화|예술|공연|관람|체육|도서/,
      },
      {
        text: '건강·치료비 지원은 진단서나 의료기관 확인서가 있어야 접수되는 경우가 많습니다. 치료 전에 담당 기관에 필요한 서류를 먼저 물어보세요.',
        when: /치료|의료|건강|상담|심리/,
      },
    ],
    overlap:
      '같은 목적의 지자체 사업과는 중복 지급이 제한될 수 있습니다. 다만 중앙정부 사업과 지자체 사업은 근거 법령이 달라 함께 받는 경우도 있으니, 신청 전에 관할 주민센터에 한 번 확인하는 편이 확실합니다.',
    guide: { href: '/guide/terms', label: '청년정책 용어 사전' },
  },
  기타: {
    overview:
      '분류가 따로 없는 사업은 참여·활동 지원, 지역 행사, 시설 운영처럼 현금보다는 경험·서비스를 제공하는 경우가 많습니다. 금액이 작아 보여도 신청 조건이 단순한 편이라, 다른 지원금을 준비하는 동안 함께 신청해 둘 만한 사업이 많습니다.',
    documents: [
      { label: '주민등록등본', desc: '거주지·연령 확인', where: '정부24' },
      { label: '신청서', desc: '공고에 첨부된 서식을 내려받아 작성', where: '공고문 첨부파일' },
    ],
    cautions: [
      {
        text: '활동·참여형 사업은 모집 인원이 적어 조기 마감되는 경우가 많습니다. 공고가 뜨면 일정부터 확인하세요.',
      },
    ],
    overlap:
      '현금성 지원이 아니라면 다른 지원금과 중복 제한이 없는 경우가 대부분입니다. 다만 같은 기관의 유사 사업끼리는 하나만 고르게 하는 경우가 있으니 공고를 확인하세요.',
    guide: { href: '/guide', label: '청년정책 가이드 모음' },
  },
};

export type Domain = '주거' | '취업' | '금융' | '교육' | '복지' | '기타';

const DOMAIN_LABEL: Record<Domain, string> = {
  주거: '주거',
  취업: '취업',
  금융: '금융·자산',
  교육: '교육',
  복지: '복지·문화',
  기타: '기타',
};

/**
 * 데이터의 대분류가 실제 사업 성격과 어긋나는 경우가 있어(예: 건강·치료비 사업이
 * 금융·자산으로 분류됨), 사업명·소분류·요약의 낱말로 한 번 더 판별한다.
 * 대분류는 이름이 비슷한 낱말이 하나도 없을 때만 쓰는 기본값이다.
 */
const DOMAIN_KEYWORDS: { domain: Domain; pattern: RegExp }[] = [
  { domain: '주거', pattern: /월세|전세|임대|주택|보증금|이사비|기숙사|주거|입주/ },
  { domain: '취업', pattern: /취업|구직|면접|일자리|인턴|채용|고용|직업훈련|창업|자격증|아르바이트/ },
  { domain: '금융', pattern: /적금|도약계좌|대출|보증료|자산형성|신용|이자|금융|저축/ },
  { domain: '교육', pattern: /학자금|등록금|장학|교육비|학습|진로|대학|학점|어학|응시료/ },
  { domain: '복지', pattern: /건강|치료|의료|상담|심리|자살|문화|예술|체육|봉사|복지|장애|돌봄|아동|청소년|한부모|자립|정서|마음/ },
];

export function domainOf(p: Pick<Policy, 'category' | 'subcategory' | 'name' | 'summary'>): Domain {
  const name = p.name ?? '';
  const sub = p.subcategory ?? '';
  const summary = p.summary ?? '';
  let best: { domain: Domain; score: number } = { domain: '기타', score: 0 };

  for (const rule of DOMAIN_KEYWORDS) {
    let score = 0;
    if (rule.pattern.test(name)) score += 3;
    if (rule.pattern.test(sub)) score += 2;
    if (rule.pattern.test(summary)) score += 1;
    if (score > best.score) best = { domain: rule.domain, score };
  }

  if (best.score > 0) return best.domain;

  const byCategory: Record<string, Domain> = {
    '주거': '주거',
    '취업': '취업',
    '금융·자산': '금융',
    '교육': '교육',
    '복지·문화': '복지',
  };
  return byCategory[p.category ?? ''] ?? '기타';
}

export function knowledgeFor(p: Pick<Policy, 'category' | 'subcategory' | 'name' | 'summary'>): CategoryKnowledge {
  return KNOWLEDGE[domainOf(p)];
}

export function domainLabel(p: Pick<Policy, 'category' | 'subcategory' | 'name' | 'summary'>): string {
  return DOMAIN_LABEL[domainOf(p)];
}

/* ── 자격 요약 ─────────────────────────────────────────── */

export interface FitRow {
  label: string;
  value: string;
  note?: string;
}

export interface CheckPoint {
  title: string;
  body: string;
}

export function fitRows(p: Policy): FitRow[] {
  const rows: FitRow[] = [];
  const age = ageRange(p);

  rows.push({
    label: '나이',
    value: age.text,
    note: age.birth ? `${age.birth} 출생` : undefined,
  });

  const regions = (p.regions ?? []).filter(Boolean);
  rows.push({
    label: '지역',
    value: regionText(p),
    note: regions.includes('전국') || regions.length === 0 ? undefined : '주민등록상 주소 기준',
  });

  const income = incomeText(p);
  rows.push({ label: '소득', value: income ?? '공고에 소득 기준 없음' });

  const employment = employmentText(p);
  if (employment) rows.push({ label: '취업 상태', value: employment });
  if (p.housing_req) rows.push({ label: '주거 요건', value: p.housing_req });
  if (p.education) rows.push({ label: '학력', value: p.education });
  if (p.marriage) rows.push({ label: '혼인', value: p.marriage });
  if (p.org_name) rows.push({ label: '운영 기관', value: p.org_name });

  return rows;
}

export function fitChecks(p: Policy): CheckPoint[] {
  const checks: CheckPoint[] = [];
  const age = ageRange(p);
  const regions = (p.regions ?? []).filter(Boolean);

  if (p.min_age != null || p.max_age != null) {
    checks.push({
      title: '나이부터 맞춰 보세요',
      body: `2026년 기준 ${age.text}${age.birth ? `, ${age.birth}` : ''}이 대상입니다. 만 나이는 생일이 지나야 한 살이 오르므로, 기준일이 정해진 사업은 생일 전후로 자격이 갈릴 수 있습니다. 군 복무 기간을 나이에서 빼 주는 사업도 있으니 복무 이력이 있다면 공고를 확인하세요.`,
    });
  } else {
    checks.push({
      title: '연령 기준은 공고 원문에서 확인하세요',
      body: '이 사업은 연령 조건이 데이터에 표시되지 않았습니다. 청년 대상으로 소개되었더라도 실제 공고에는 "만 19~34세" 같은 기준이 붙어 있는 경우가 많으니, 신청 전에 공고문의 신청 자격 항목을 먼저 읽어 보세요.',
    });
  }

  if (regions.length > 0 && !regions.includes('전국')) {
    checks.push({
      title: '거주지 요건이 가장 먼저 걸립니다',
      body: `${regionText(p)} 사업입니다. 주민등록상 주소가 기준이며, 전입신고일이 모집 공고일보다 늦으면 신청이 막히는 경우가 많습니다. 이사 계획이 있다면 전입 순서를 먼저 정하세요.`,
    });
  } else if (regions.includes('전국')) {
    checks.push({
      title: '전국 사업이지만 창구는 따로입니다',
      body: '전국 단위로 모집하지만 실제 접수는 온라인 시스템이나 지역 센터에서 받습니다. 거주지와 관계없이 신청할 수 있는지, 방문 접수만 가능한지는 공고의 신청 방법 항목에서 확인하세요.',
    });
  }

  if (p.income_pct != null) {
    checks.push({
      title: '소득은 "가구 합산"으로 봅니다',
      body: `기준은 ${incomeText(p)}입니다. 본인 소득이 아니라 함께 사는 가구원 소득을 합쳐서 판단하고, 건강보험료나 소득금액증명원으로 확인합니다. 내 소득이 몇 %인지 계산하는 방법은 소득 확인 가이드에 정리해 두었습니다.`,
    });
  } else {
    checks.push({
      title: '소득 기준이 없어도 방심은 금물입니다',
      body: '이 사업은 공고에 소득 기준이 표시되지 않았습니다. 소득 기준이 없더라도 예산이 정해져 있어 접수 순서나 심사 점수로 걸러지는 경우가 많으니, 늦게 신청하면 자격이 있어도 받지 못할 수 있습니다.',
    });
  }

  if (p.housing_req) {
    checks.push({
      title: `주거 요건: ${p.housing_req}`,
      body: '주거 요건은 본인뿐 아니라 세대 전체 기준으로 확인하는 경우가 많습니다. 부모님 집에 주소가 올라가 있거나 가족 명의 주택이 있으면 세대 분리 여부부터 확인해 보세요.',
    });
  }

  if (p.marriage) {
    checks.push({
      title: `혼인 요건: ${p.marriage}`,
      body: '혼인 요건은 혼인관계증명서로 확인합니다. 신혼부부 기준은 혼인신고일부터 계산하므로, 결혼식 날짜가 아니라 신고일을 기준으로 판단하세요.',
    });
  }

  return checks.slice(0, 4);
}

export function cautions(p: Policy, now: number): string[] {
  const list: string[] = [];
  const left = daysLeft(p.apply_end, now);

  if (p.apply_end == null) {
    list.push(
      '공고에 접수 마감일이 표시되어 있지 않습니다. 상시·수시 모집이거나 기관이 따로 공고하는 사업일 수 있으니, 신청 전에 운영 기관에 일정을 확인하세요.'
    );
  } else if (left != null && left < 0) {
    list.push(
      `${dotDate(p.apply_end)}로 접수가 끝난 회차입니다. 다음 모집이 열리는지 운영 기관 공지에서 확인하고, 그동안 비슷한 다른 사업을 함께 살펴보세요.`
    );
  } else if (left != null && left <= 7) {
    list.push(
      `마감이 ${left === 0 ? '오늘' : `${left}일 남았습니다`}. 접수 마지막 날에는 신청이 몰려 사이트가 느려지거나 서류 확인이 밀릴 수 있으니, 하루 이틀 앞당겨 접수하세요.`
    );
  }

  if (!p.how_to_apply?.trim()) {
    list.push(
      '데이터에 신청 방법이 정리되어 있지 않습니다. 아래 운영 기관이나 공고 원문에서 접수 창구를 먼저 확인한 뒤 서류를 준비하세요.'
    );
  }
  if (!p.apply_url) {
    list.push(
      '온라인 신청 링크가 확인되지 않았습니다. 방문·우편 접수만 받는 사업일 수 있으니 운영 기관에 접수 방법을 문의하세요.'
    );
  }

  const regions = (p.regions ?? []).filter(Boolean);
  if (
    p.org_name &&
    regions.length > 0 &&
    !regions.includes('전국') &&
    /(특별시|광역시|특별자치시|도)$/.test(p.org_name) &&
    !regions.some((r) => p.org_name!.includes(r.replace(/(특별시|광역시|특별자치시|도)$/, '').slice(0, 2)))
  ) {
    list.push(
      `운영 기관은 ${p.org_name}인데 표시된 지역은 ${regionText(p)}입니다. 관할 지역이 바뀌었거나 데이터가 원문과 다를 수 있으니 공고에서 확인하세요.`
    );
  }

  const text = [p.name, p.summary, p.benefit, p.raw_eligibility, p.how_to_apply]
    .map((v) => clean(v))
    .join(' ');
  for (const caution of knowledgeFor(p).cautions) {
    if (!caution.when || caution.when.test(text)) list.push(caution.text);
  }

  return list;
}

/* ── 서류·절차 ─────────────────────────────────────────── */

export interface GuideItem {
  label: string;
  desc: string;
  where?: string;
}

const KEYWORD_DOCS: { pattern: RegExp; items: GuideItem[] }[] = [
  {
    pattern: /자립준비청년|보호종료|보호아동/,
    items: [{ label: '보호종료확인서', desc: '자립준비청년 해당 여부 확인', where: '아동권리보장원·자립지원전담기관' }],
  },
  {
    pattern: /장애/,
    items: [{ label: '장애인등록증(복지카드)', desc: '장애 정도 확인', where: '주민센터' }],
  },
  {
    pattern: /창업|사업자등록|자영업|소상공인/,
    items: [
      { label: '사업자등록증명', desc: '사업 개시일과 업종 확인', where: '국세청 홈택스' },
      { label: '사업계획서', desc: '공고 양식에 맞춰 작성(지원 사업 심사용)', where: '공고문 첨부파일' },
    ],
  },
  {
    pattern: /신혼|결혼|부부|혼인/,
    items: [{ label: '혼인관계증명서', desc: '혼인신고일 확인(신혼 기준)', where: '정부24' }],
  },
  {
    pattern: /자녀|출산|양육|보육|육아/,
    items: [{ label: '가족관계증명서(상세)', desc: '자녀 수와 관계 확인', where: '정부24' }],
  },
  {
    pattern: /전세|보증금/,
    items: [
      { label: '확정일자가 찍힌 임대차계약서', desc: '보증금과 계약 기간 확인', where: '보관 중인 계약서' },
    ],
  },
  {
    pattern: /월세 지원|월세를|월세 납입|월세보조/,
    items: [{ label: '월세 납입 내역', desc: '최근 3~6개월 계좌 이체 내역', where: '거래 은행' }],
  },
  {
    pattern: /학자금|등록금|장학|학비/,
    items: [
      { label: '등록금 납부확인서', desc: '실제 납부액 확인', where: '학교 포털' },
      { label: '학자금 지원구간 확인서', desc: '소득구간 확인', where: '한국장학재단' },
    ],
  },
  {
    pattern: /북한이탈/,
    items: [{ label: '북한이탈주민등록확인서', desc: '대상자 확인', where: '주민센터' }],
  },
  {
    pattern: /국가유공|보훈/,
    items: [{ label: '국가유공자 확인원', desc: '대상자 확인', where: '국가보훈부' }],
  },
  {
    pattern: /농업|농촌|귀농/,
    items: [{ label: '농업경영체 등록확인서', desc: '농업 종사 확인', where: '농림사업정보시스템' }],
  },
  {
    pattern: /직업훈련|교육비|수강료|수강 신청|온라인 강의|아카데미/,
    items: [{ label: '수료증 또는 교육 이수 확인서', desc: '사후 정산 시 필요', where: '교육 기관' }],
  },
];

export function documents(p: Policy): GuideItem[] {
  const docs: GuideItem[] = [];
  const add = (item: GuideItem) => {
    if (!docs.some((d) => d.label === item.label)) docs.push(item);
  };

  add({ label: '신분증', desc: '주민등록증 또는 운전면허증', where: '본인 보관' });

  const regions = (p.regions ?? []).filter(Boolean);
  if (regions.length > 0 && !regions.includes('전국')) {
    add({ label: '주민등록등본', desc: '거주지와 전입일 확인', where: '정부24' });
  }
  if (p.income_pct != null) {
    add({
      label: '소득 확인 서류',
      desc: '건강보험료 납부확인서 또는 소득금액증명원',
      where: '국민건강보험공단 · 홈택스',
    });
  }
  if (p.housing_req === '무주택') {
    add({ label: '무주택 확인서', desc: '세대 전체 주택 소유 여부 확인', where: '정부24' });
  }
  if (p.employment?.includes('재직')) {
    add({ label: '재직증명서', desc: '재직 중임을 확인', where: '회사 인사팀' });
  }
  if (p.employment?.includes('미취업')) {
    add({ label: '구직등록확인서', desc: '구직 등록 사실 확인', where: '워크넷' });
  }
  if (p.employment?.includes('재학')) {
    add({ label: '재학증명서', desc: '학적 상태 확인', where: '학교 포털' });
  }
  if (p.marriage) {
    add({ label: '가족관계증명서', desc: '혼인·가족 관계 확인', where: '정부24' });
  }
  if (p.education) {
    add({ label: '졸업증명서 또는 재학증명서', desc: '학력 확인', where: '정부24 · 학교 포털' });
  }

  for (const base of knowledgeFor(p).documents) add(base);

  const haystack = [p.name, p.summary, p.benefit, p.raw_eligibility, p.how_to_apply]
    .map((v) => clean(v))
    .join(' ');
  for (const rule of KEYWORD_DOCS) {
    if (rule.pattern.test(haystack)) rule.items.forEach(add);
  }

  return docs;
}

export interface Procedure {
  steps: GuideItem[];
  channel: string;
  schedule: string;
  notes: string[];
}

export function procedure(p: Policy, now: number): Procedure {
  const raw = p.how_to_apply ?? '';
  const notes: string[] = [];

  // 원문의 *, -, ※ 안내문은 절차에서 빼고 따로 모은다.
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const stepLines: string[] = [];
  for (const line of lines) {
    if (/^[*※-]/.test(line) && stepLines.length > 0) {
      notes.push(line.replace(/^[*※-]\s*/, ''));
    } else {
      stepLines.push(line);
    }
  }

  const parsed: string[] = [];
  for (const line of stepLines) {
    if (/[①-⑳]/.test(line)) {
      const parts = line.split(/(?=[①-⑳])/).map((s) => s.trim()).filter(Boolean);
      parts.forEach((s) => parsed.push(s.replace(/^[①-⑳]\s*/, '')));
    } else if (/^\d+[).]\s*/.test(line)) {
      parsed.push(line.replace(/^\d+[).]\s*/, ''));
    } else {
      parsed.push(line);
    }
  }

  const steps: GuideItem[] = [];
  steps.push({
    label: '자격 조건 확인',
    desc: `나이·거주지${p.income_pct != null ? '·소득' : ''} 요건이 맞는지 먼저 확인합니다. 하나라도 어긋나면 서류를 준비하기 전에 신청이 반려됩니다.`,
  });
  steps.push({
    label: '서류 발급',
    desc: '정부24·홈택스·건강보험공단에서 미리 발급받아 둡니다. 발급에 하루 이상 걸리는 서류가 있어 마감 직전에 신청하면 시간이 모자랄 수 있습니다.',
  });

  const isHeading = (text: string) =>
    text.length < 12 ||
    /^[ㅇ○◦·-]?\s*(신청|접수|지원|사업)\s*(절차|방법|기간|대상|내용|개요)?$/.test(text) ||
    /[:：]$/.test(text);

  const uniqueParsed = [
    ...new Set(parsed.map((s) => clean(s)).filter((s) => !isHeading(s))),
  ];
  if (uniqueParsed.length > 0) {
    uniqueParsed.slice(0, 4).forEach((text, idx) => {
      steps.push({
        label: `접수 ${idx + 1}단계`,
        desc: text.length > 180 ? `${text.slice(0, 177)}…` : text,
      });
    });
  } else {
    steps.push({
      label: '접수',
      desc: p.apply_url
        ? '아래 공식 사이트에서 온라인으로 신청합니다. 공고에 방문·우편 접수만 적혀 있다면 해당 창구로 제출하세요.'
        : '온라인 신청 링크가 확인되지 않았습니다. 운영 기관에 접수 창구(방문·우편·온라인)를 먼저 문의하세요.',
    });
  }

  steps.push({
    label: '심사·결과 확인',
    desc: '접수 후 자격 심사를 거쳐 문자나 홈페이지로 결과를 알려 줍니다. 보통 2~4주가 걸리지만 기관과 회차에 따라 달라집니다.',
  });
  steps.push({
    label: '지급·사후 관리',
    desc: '현금은 지정 계좌로, 바우처·포인트는 별도 앱이나 카드로 지급되는 경우가 많습니다. 지급 후 활동 보고나 사용 내역 제출이 필요한 사업도 있습니다.',
  });

  const channelBits: string[] = [];
  if (p.apply_url) {
    try {
      const host = new URL(p.apply_url).hostname.replace(/^www\./, '');
      channelBits.push(`공식 신청 페이지(${host})`);
    } catch {
      channelBits.push('공식 신청 페이지');
    }
  }
  if (/방문|주민센터|행정복지센터|센터/.test(raw)) channelBits.push('방문 접수(운영 기관·주민센터)');
  if (/우편/.test(raw)) channelBits.push('우편 접수');
  if (/이메일|메일/.test(raw)) channelBits.push('이메일 접수');

  const channel =
    channelBits.length > 0
      ? `${[...new Set(channelBits)].join(' · ')}에서 접수합니다.`
      : '접수 창구가 데이터에 정리되어 있지 않습니다. 운영 기관에 문의해 주세요.';

  const start = koreanDate(p.apply_start);
  const end = koreanDate(p.apply_end);
  const left = daysLeft(p.apply_end, now);

  let schedule: string;
  if (start && end) schedule = `${start}부터 ${end}까지 접수합니다.`;
  else if (end) schedule = `${end}까지 접수합니다.`;
  else if (start) schedule = `${start}부터 접수를 시작하며, 마감일은 공고에서 확인해야 합니다.`;
  else schedule = '접수 기간이 데이터에 표시되지 않았습니다. 상시·수시 모집이거나 기관이 따로 공고하는 사업일 수 있습니다.';

  if (left != null && left >= 0) {
    schedule += left === 0 ? ' 오늘까지 접수합니다.' : ` 접수 마감까지 ${left}일 남았습니다.`;
  }

  return { steps, channel, schedule, notes: notes.slice(0, 4) };
}

/* ── 중복 수혜 ─────────────────────────────────────────── */

export function overlapNote(p: Policy): string {
  return knowledgeFor(p).overlap;
}

/* ── FAQ ───────────────────────────────────────────────── */

export interface EditorialFaq {
  q: string;
  a: string;
}

export function faq(p: Policy, now: number): EditorialFaq[] {
  const age = ageRange(p);
  const regions = (p.regions ?? []).filter(Boolean);
  const docs = documents(p);
  const proc = procedure(p, now);
  const k = knowledgeFor(p);

  const eligibility: string[] = [];
  if (p.min_age != null || p.max_age != null) eligibility.push(`${age.text}${age.birth ? `(${age.birth})` : ''}`);
  if (regions.includes('전국')) eligibility.push('전국 거주');
  else if (regions.length > 0) eligibility.push(`${regionText(p)} 거주`);
  if (p.income_pct != null) eligibility.push(incomeText(p)!);
  if (p.housing_req) eligibility.push(`주거 요건 ${p.housing_req}`);
  if (p.marriage) eligibility.push(`혼인 요건 ${p.marriage}`);
  if (p.employment && p.employment.length > 0) eligibility.push(`취업 상태 ${p.employment.join('·')}`);

  const items: EditorialFaq[] = [];

  items.push({
    q: `${withParticle(p.name, '은', '는')} 누가 신청할 수 있나요?`,
    a:
      eligibility.length > 0
        ? `데이터에 정리된 기준은 ${eligibility.join(', ')}입니다. 다만 이 기준은 공고마다 조금씩 달라지므로, 실제 신청 전에 공고문의 신청 자격 항목을 한 번 더 확인하시길 권합니다.`
        : '이 사업의 자격 기준은 데이터에 자세히 정리되어 있지 않습니다. 운영 기관 공고문에서 신청 자격을 확인하세요.',
  });

  items.push({
    q: `신청은 어디서 하나요?`,
    a: `${proc.channel} ${proc.schedule}`,
  });

  items.push({
    q: '신청할 때 필요한 서류는 무엇인가요?',
    a: `기본적으로 ${docs
      .slice(0, 5)
      .map((d) => d.label)
      .join(', ')} 등이 필요합니다. 공고에 따라 추가 서류가 붙으니, 접수 전에 공고문의 제출 서류 목록을 확인하세요.`,
  });

  items.push({
    q: `${p.category} 분야 지원금과 중복으로 받을 수 있나요?`,
    a: k.overlap,
  });

  items.push({
    q: '소득 기준은 어떻게 확인하나요?',
    a: p.income_pct != null
      ? `건강보험료 납부확인서나 소득금액증명원으로 확인합니다. 기준은 가구 합산 소득이며, 2026년 1인 가구 중위소득 100%는 월 256만 4,238원입니다. 내 소득이 몇 %인지 계산하는 방법은 소득 확인 가이드에 정리해 두었습니다.`
      : `이 사업은 공고에 소득 기준이 없습니다. 다만 다른 지원금과 함께 신청할 때는 가구 소득이 기준이 되는 경우가 많으니, 건강보험료 납부확인서로 본인 소득 구간을 미리 확인해 두면 편합니다. 2026년 1인 가구 중위소득 100%는 월 256만 4,238원입니다.`,
  });

  items.push({
    q: '신청했는데 떨어지면 다른 방법이 있나요?',
    a: `${k.guide.label}에서 같은 분야의 다른 사업을 함께 확인하실 수 있습니다. 아래 '비슷한 지원금' 목록도 같은 분야에서 조건이 가까운 사업만 골라 두었으니, 한 곳이 안 되면 다음 후보로 바로 넘어가시면 됩니다.`,
  });

  if (p.apply_end) {
    const left = daysLeft(p.apply_end, now);
    items.push({
      q: '마감일이 지나면 다음 모집은 언제인가요?',
      a:
        left != null && left >= 0
          ? `이번 회차는 ${dotDate(p.apply_end)}까지 접수합니다. 다음 회차 일정은 운영 기관이 따로 공고하므로, 기관 홈페이지 공지나 온통청년에서 같은 사업을 다시 검색해 확인하세요.`
          : `이번 회차 접수는 ${dotDate(p.apply_end)}에 끝났습니다. 다음 회차 일정은 운영 기관이 따로 공고하므로, 기관 홈페이지 공지나 온통청년에서 같은 사업을 다시 검색해 확인하세요.`,
    });
  }

  return items;
}

/* ── 해석 문단 ─────────────────────────────────────────── */

export function intro(p: Policy): string[] {
  const paragraphs: string[] = [];
  const regions = (p.regions ?? []).filter(Boolean);
  const k = knowledgeFor(p);

  const age = p.min_age != null || p.max_age != null ? ageRange(p).text : null;
  const where = regions.includes('전국') ? '전국' : regions.length > 0 ? regionText(p) : null;

  const target = where && age
    ? `${where}에 거주하는 ${age} 청년`
    : where
      ? `${where}에 거주하는 청년`
      : age
        ? `${age} 청년`
        : '청년';

  const summaryText = clean(p.summary);
  const summaryLine =
    summaryText.length >= 30 && summaryText.length <= 160
      ? summaryText
      : firstSentence(p.summary, 140) || firstSentence(p.benefit);

  paragraphs.push(
    `${withParticle(p.name, '은', '는')} ${p.org_name ? withParticle(p.org_name, '이', '가') : '운영 기관이'} 운영하는 ${domainLabel(p)} 분야 사업입니다. 주 대상은 ${target}이고, 지원 내용은 "${summaryLine}"입니다.${age ? '' : ' 연령 기준은 공고에 표시되어 있지 않아 원문에서 확인해야 합니다.'}`
  );

  paragraphs.push(k.overview);

  const binding: string[] = [];
  if (regions.length > 0 && !regions.includes('전국')) binding.push('거주지');
  if (p.income_pct != null) binding.push('가구 소득');
  if (p.min_age != null || p.max_age != null) binding.push('나이');
  if (p.housing_req) binding.push('주거 형태');

  paragraphs.push(
    binding.length > 0
      ? `이 사업에서 실제로 사람을 가르는 조건은 ${binding.join('·')}입니다. 나머지 조건은 대체로 공고문에 적힌 서류로 확인되니, 위 자격 요약에서 걸리는 항목이 있는지 먼저 보고 서류 준비로 넘어가시면 됩니다.`
      : '이 사업은 자격 조건이 데이터에 자세히 적혀 있지 않습니다. 공고문에서 대상과 제외 대상을 먼저 확인한 뒤 서류를 준비하시는 편이 안전합니다.'
  );

  return paragraphs;
}

/* ── 관련 링크 ────────────────────────────────────────── */

/**
 * 정책 이름·내용에 나오는 낱말로 더 깊이 읽을 심층 가이드를 고른다.
 * 분야가 같아도 '신혼'·'창업'·'전세대출'처럼 준비 내용이 달라지기 때문에,
 * 분야별 기본 가이드 하나에 정책에 맞는 가이드를 2개까지 덧붙인다.
 * 여기의 주소는 모두 사이트에 실제로 있는 가이드입니다.
 */
const GUIDE_RULES: { match: RegExp; href: string; label: string }[] = [
  { match: /신혼|혼인|결혼|출산|육아/, href: '/guide/newlywed', label: '신혼부부 정책 조합 가이드' },
  { match: /창업|사관학교|예비창업|스타트업/, href: '/guide/youth-startup-support', label: '청년 취·창업 지원 비교' },
  { match: /전세대출|버팀목|중기청|전세자금/, href: '/guide/housing-loan', label: '청년 전세대출 3종 비교' },
  { match: /도약|미래적금|적금|자산형성|기여금/, href: '/guide/savings-compare', label: '청년 적금 상품 비교' },
  { match: /도약|미래적금|기여금|비과세|만기/, href: '/guide/finance', label: '청년도약계좌 vs 청년미래적금' },
  { match: /월세|이사비|임대|보증금|전세|행복주택|주거/, href: '/guide/housing-compare-2026', label: '2026~2027 청년 주거지원 비교표' },
  { match: /이사|독립|전입/, href: '/guide/first-independence', label: '처음 독립하는 청년 가이드' },
  { match: /서울/, href: '/guide/seoul', label: '서울 청년 정책 총정리' },
  { match: /경기/, href: '/guide/gyeonggi', label: '경기도 청년 정책 총정리' },
  { match: /부산/, href: '/guide/busan', label: '부산 청년 정책 총정리' },
  { match: /국민취업|구직촉진|구직활동|취업준비|취준|일경험|인턴/, href: '/guide/job-seeker', label: '취준생이 챙겨야 할 정책' },
  { match: /사회초년생|첫 직장|재직|근로자|중소기업|내일채움/, href: '/guide/first-job', label: '사회초년생 정책 체크리스트' },
  { match: /중위소득|소득기준|건강보험료|소득구간/, href: '/guide/median-income-2026', label: '2026·2027 기준 중위소득 표' },
  { match: /환수|변경|신고|중지|전출/, href: '/guide/after-receipt', label: '지원금 받은 뒤 변경 신고·환수 예방' },
  { match: /중복|동시|함께 받/, href: '/guide/overlap', label: '2026 중복 수혜 기준표' },
  { match: /접수|마감|모집|신청 기간|일정/, href: '/guide/timeline', label: '2026년 청년 정책 신청 캘린더' },
];

export function relatedGuides(p: Policy): { href: string; label: string }[] {
  const k = knowledgeFor(p);
  const base = [
    { href: '/guide/checklist', label: '신청 서류 준비 가이드' },
    { href: '/guide/income-check', label: '내 소득 기준 확인하는 법' },
    { href: '/guide/rejection-reasons', label: '탈락 사유와 대처법' },
  ];

  const text = `${p.name ?? ''} ${p.subcategory ?? ''} ${p.summary ?? ''} ${p.benefit ?? ''}`;
  const seen = new Set<string>([k.guide.href]);
  const matched: { href: string; label: string }[] = [];
  for (const rule of GUIDE_RULES) {
    if (matched.length >= 2) break;
    if (seen.has(rule.href) || !rule.match.test(text)) continue;
    seen.add(rule.href);
    matched.push({ href: rule.href, label: rule.label });
  }

  const rest = base.filter((b) => !seen.has(b.href));
  return [k.guide, ...matched, ...rest].slice(0, 4);
}
