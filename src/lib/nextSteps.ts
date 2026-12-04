/**
 * '모든 시리즈' 다음 단계 카드 데이터.
 *
 * 지원금을 찾은 뒤에 실제로 남는 일(계산·점검·서류 작성)은 자매 사이트에서 이어진다.
 * 카드에 넣는 주소는 모두 라이브에서 200 을 확인한 실제 슬러그만 쓴다.
 * - 모든 계산기: moduncalc.com — /salary, /realestate/convert, /savings/doyak, /savings/mirae …
 * - 모든 체크: check.moduncalc.com — /jeonse-safety, /jobless-benefit, /single-household …
 * - 모든 서식: form.moduncalc.com — /geunro-gyeyakseo, /imdaecha-haeji-tongji, /wiimjang …
 * 새 링크를 넣을 때도 먼저 응답을 확인하고, 도착 페이지의 실제 제목과 카드 제목을 맞춘다.
 */

export type SeriesSite = '모든 계산기' | '모든 체크' | '모든 서식';

export interface NextStep {
  site: SeriesSite;
  title: string;
  desc: string;
  href: string;
}

export const SITE_META: Record<SeriesSite, { icon: string; host: string }> = {
  '모든 계산기': { icon: '🧮', host: 'moduncalc.com' },
  '모든 체크': { icon: '✅', host: 'check.moduncalc.com' },
  '모든 서식': { icon: '📝', host: 'form.moduncalc.com' },
};

const CALC = 'https://moduncalc.com';
const CHECK = 'https://check.moduncalc.com';
const FORM = 'https://form.moduncalc.com';

/**
 * 정책 상세의 분류별 다음 단계. 정책 하나를 읽은 직후에 자연스럽게 이어지는
 * 계산기·체크리스트·서식 3개를 고른다.
 */
const BY_CATEGORY: Record<string, NextStep[]> = {
  주거: [
    {
      site: '모든 체크',
      title: '전세 계약 안전 체크리스트',
      desc: '등기부등본·보증보험·확정일자까지 11개 항목으로 계약 전에 확인합니다.',
      href: `${CHECK}/jeonse-safety`,
    },
    {
      site: '모든 계산기',
      title: '전월세 전환 계산기',
      desc: '보증금과 월세를 같은 기준으로 환산해 유리한 쪽을 계산합니다.',
      href: `${CALC}/realestate/convert`,
    },
    {
      site: '모든 서식',
      title: '임대차 계약 해지 통지서',
      desc: '이사·퇴거 일정을 서면으로 통지하고 보증금 반환을 요구할 때 씁니다.',
      href: `${FORM}/imdaecha-haeji-tongji`,
    },
  ],
  취업: [
    {
      site: '모든 체크',
      title: '실업급여(구직급여) 수급 자격·신청 체크리스트',
      desc: '피보험단위기간·이직 사유·신청 기한을 항목별로 점검합니다.',
      href: `${CHECK}/jobless-benefit`,
    },
    {
      site: '모든 계산기',
      title: '연봉 실수령액 계산기',
      desc: '세전 연봉에서 4대보험·세금을 뺀 실제 입금액을 확인합니다.',
      href: `${CALC}/salary`,
    },
    {
      site: '모든 서식',
      title: '표준 근로계약서 무료 작성',
      desc: '임금·근로시간·휴게 조건을 빠뜨리지 않고 서면으로 남깁니다.',
      href: `${FORM}/geunro-gyeyakseo`,
    },
  ],
  '금융·자산': [
    {
      site: '모든 계산기',
      title: '청년도약계좌 수익 계산기',
      desc: '정부기여금과 이자를 더한 만기 수령액을 계산합니다.',
      href: `${CALC}/savings/doyak`,
    },
    {
      site: '모든 계산기',
      title: '청년미래적금 계산기',
      desc: '은행별 우대금리를 비교해 만기 금액을 확인합니다.',
      href: `${CALC}/savings/mirae`,
    },
    {
      site: '모든 체크',
      title: '연말정산 환급·공제 누락 체크리스트',
      desc: '받을 수 있는 공제를 빠뜨리지 않았는지 항목별로 확인합니다.',
      href: `${CHECK}/year-end-tax`,
    },
  ],
  교육: [
    {
      site: '모든 체크',
      title: '알바·단기 근로자 근로 권리 체크리스트',
      desc: '최저임금·주휴수당·근로계약서를 실제로 지키고 있는지 확인합니다.',
      href: `${CHECK}/part-time-rights`,
    },
    {
      site: '모든 계산기',
      title: '연봉 실수령액 계산기',
      desc: '알바·인턴 소득의 세후 실수령액을 확인합니다.',
      href: `${CALC}/salary`,
    },
    {
      site: '모든 서식',
      title: '표준 근로계약서 무료 작성',
      desc: '시급과 근로시간을 계약서에 명시해 분쟁을 예방합니다.',
      href: `${FORM}/geunro-gyeyakseo`,
    },
  ],
  '복지·문화': [
    {
      site: '모든 체크',
      title: '1인 가구 월세·관리비·공과금 절약 체크리스트',
      desc: '매달 새는 고정 지출을 12개 항목으로 확인합니다.',
      href: `${CHECK}/single-household`,
    },
    {
      site: '모든 계산기',
      title: '연봉 실수령액 계산기',
      desc: '지원금을 더한 뒤의 실제 월 소득을 확인합니다.',
      href: `${CALC}/salary`,
    },
    {
      site: '모든 서식',
      title: '위임장 무료 작성',
      desc: '본인이 방문하기 어려울 때 가족·대리인이 신청할 수 있게 씁니다.',
      href: `${FORM}/wiimjang`,
    },
  ],
};

/** 분류를 모르는 정책도 카드가 비지 않게 쓰는 기본값. */
const DEFAULT_STEPS: NextStep[] = BY_CATEGORY['복지·문화'];

export function policyNextSteps(category: string | null | undefined): NextStep[] {
  if (!category) return DEFAULT_STEPS;
  return BY_CATEGORY[category] ?? DEFAULT_STEPS;
}
