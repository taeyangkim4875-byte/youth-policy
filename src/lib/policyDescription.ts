/**
 * 정책 상세 페이지의 meta description 생성기.
 *
 * 왜 필요한가
 * - 지금까지는 DB의 summary를 60자 미만일 때만 기계적으로 이어 붙였고, 그 앞에는
 *   "…의 지원 대상·지원 내용·신청 방법을 2026년 기준으로 정리했습니다"라는 틀이 붙었다.
 *   검색 결과에 늘 같은 문장이 뜨고, summary가 "ㅇ …" 같은 공고 원문 기호로 시작하는
 *   경우도 많아 클릭할 이유가 보이지 않았다.
 * - 정책 페이지는 2,300건이 넘어 한 건씩 손으로 쓸 수 없으므로, DB에 실제로 들어 있는
 *   값(정책명·연령·지역·접수 기간·운영 기관·요약)만으로 사람이 읽는 문장을 만든다.
 *
 * 원칙
 * 1) DB에 없는 값은 쓰지 않는다. 금액은 원문에서 자동 추출하지 않는다
 *    (소득 기준·보증금 같은 숫자를 혜택으로 잘못 읽을 위험이 있다).
 * 2) 설명은 80~130자. 검색 결과에서 잘리지 않는 범위에서 정책명·대상·접수 상황이 먼저 읽힌다.
 * 3) 같은 문장이 2,300번 반복되지 않도록, id로 고른 두 가지 문형을 섞는다.
 */

import type { Policy } from './types';

const KST_OFFSET = 9 * 60 * 60 * 1000;

/** 마지막 글자에 받침이 있는지. 한글 음절이 아니면 false. */
function hasBatchim(word: string): boolean {
  const cleaned = word.trim().replace(/[\s.,!?"'”’)\]}]+$/, '');
  const last = cleaned.slice(-1);
  const code = last.charCodeAt(0);
  if (!last || Number.isNaN(code) || code < 0xac00 || code > 0xd7a3) return false;
  return (code - 0xac00) % 28 !== 0;
}

/** 한글로 끝나는 단어에만 조사를 붙인다. 그 밖의 경우 fallback. */
function josa(word: string, withBatchim: string, withoutBatchim: string, fallback = ''): string {
  const cleaned = word.trim().replace(/[\s.,!?"'”’)\]}]+$/, '');
  const code = cleaned.slice(-1).charCodeAt(0);
  if (!cleaned || Number.isNaN(code) || code < 0xac00 || code > 0xd7a3) return fallback;
  return hasBatchim(cleaned) ? withBatchim : withoutBatchim;
}

/** 정책명에서 따옴표·중복 공백을 걷어낸다. */
export function cleanPolicyName(name: string): string {
  return name
    .replace(/[「」『』“”"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 공고 원문의 기호(ㅇ, ○, -, 1.)를 걷어낸 첫 문장. 짧게 쓸 수 없으면 null. */
function cleanSummary(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let s = raw
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\u00a0/g, ' ');

  // 줄바꿈은 문장 경계로 본다. 공고는 첫 줄이 사업 목적, 다음 줄부터 세부 내용인 경우가 많다.
  s = (s.split(/\n+/)[0] ?? '').trim();

  // 앞머리의 목록 기호와 번호를 반복해서 제거한다.
  let prev = '';
  while (prev !== s) {
    prev = s;
    s = s.replace(/^[\sㅇ○●◯◎•·▪◦▸▶※□■◇◆\-–—*]+/, '');
    s = s.replace(/^\d{1,2}[.)]\s*/, '');
  }

  // "(대상)", "사업대상 :" 처럼 항목 이름만 붙은 머리말을 걷어낸다.
  s = s.replace(/^\(\s*(?:대상|사업\s*대상|지원\s*대상|사업\s*내용|지원\s*내용|내용|모집\s*분야|사업\s*기간)\s*\)\s*/, '');
  s = s.replace(/^(?:사업\s*대상|지원\s*대상|사업\s*내용|지원\s*내용|모집\s*대상)\s*[:：]\s*/, '');

  s = s.replace(/\s+/g, ' ').trim();
  s = s.replace(/^[「」『』“”"'\s]+|[「」『』“”"'\s]+$/g, '');
  s = s.replace(/[,;:·/]$/, '').trim();

  if (s.length < 12) return null;

  // 첫 문장이 60자 안에서 끝나면 그 문장만 쓴다.
  const sentence = s.match(/^(.{10,60}?(?:다|요|음|함|임|죠|까))[.!?]?(?:\s|$)/);
  if (sentence) {
    s = sentence[1];
  } else if (s.length > 55) {
    // 문장이 길면 쉼표까지만 인용한다. 쉼표도 없으면 잘라 쓰지 않는다.
    const head = s.slice(0, 55);
    const cut = head.lastIndexOf(',');
    if (cut < 20) return null;
    s = head.slice(0, cut).trim();
  }

  s = s.replace(/[,;:·]$/, '').trim();
  // 잘린 괄호가 남으면 그 앞까지만 쓴다.
  if ((s.match(/\(/g)?.length ?? 0) !== (s.match(/\)/g)?.length ?? 0)) {
    s = s.replace(/\([^()]*$/, '').replace(/[,;:·]$/, '').trim();
  }

  if (s.length < 10 || s.length > 60) return null;
  // 공고 원문에 섞여 들어온 깨진 엔티티·표 기호, 연도 표기는 버린다.
  if (/[<>{}|\\]|u00|u0026|\('\d|\('\d|’\d{2}\./.test(s)) return null;
  // 조사 없이 끊긴 어미·연결형은 문장으로 만들 수 없다.
  if (/(및|등|위한|통해|대한|관한|따른|의|와|과|로|서)$/.test(s)) return null;
  if (/(하고|되고|이고|돕고|주고|받고|있고|없고|두고|보고|만들고|챙기고|며|여|져|지만|면서|라고|다고)$/.test(s)) return null;
  return s;
}

/** "부산광역시에 사는 만 18~39세" / "전국 청년" 처럼 대상을 한 구절로 만든다. */
function targetPhrase(p: Policy): string {
  const regions = (p.regions ?? []).map((r) => r.trim()).filter(Boolean);
  const local = regions.filter((r) => r !== '전국');

  let where: string;
  if (local.length === 0) where = '전국';
  else if (local.length === 1) where = `${local[0]}에 사는`;
  else if (local.length === 2) where = `${local[0]}·${local[1]}에 사는`;
  else where = '전국 여러 지역에 사는';

  let age: string;
  if (p.min_age != null && p.max_age != null) age = `만 ${p.min_age}~${p.max_age}세`;
  else if (p.min_age != null) age = `만 ${p.min_age}세 이상`;
  else if (p.max_age != null) age = `만 ${p.max_age}세 이하`;
  else age = '청년';

  return `${where} ${age}`;
}

function kstToday(now: Date): string {
  const d = new Date(now.getTime() + KST_OFFSET);
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${d.getUTCFullYear()}-${m}-${day}`;
}

/** 접수 상황 한 문장. 날짜가 없으면 없다고 말한다(사이트 편집 원칙과 같다). */
function timingSentence(p: Policy, now: Date, variant: number): string {
  const end = (p.apply_end ?? '').slice(0, 10);
  const today = kstToday(now);

  if (/^\d{4}-\d{2}-\d{2}$/.test(end)) {
    const [y, m, d] = end.split('-');
    const monthDay = `${Number(m)}월 ${Number(d)}일`;
    if (end < today) return `${monthDay} 접수는 끝났어요.`;
    if (end === today) return `오늘(${monthDay})까지 접수해요.`;
    const yearLabel = y === today.slice(0, 4) ? '' : `${y}년 `;
    return `${yearLabel}${monthDay}까지 접수해요.`;
  }

  const variants = [
    '지금 접수 중이고, 마감일은 공고에 적혀 있지 않아요.',
    '지금 신청할 수 있고, 접수 기간은 기관 공고에서 정해져요.',
    '지금 접수 중이에요. 마감일은 공고문에 따로 적혀 있어요.',
  ];
  return variants[variant % variants.length];
}

/** 운영 기관 문장. 기관명이 없거나 너무 길면 생략한다. */
function orgSentence(p: Policy): string | null {
  const org = (p.org_name ?? '').trim();
  if (!org || org.length > 26) return null;
  return `${org}${josa(org, '이', '가')} 운영해요.`;
}

/** 요약을 "공고에는 …라고 적혀 있어요" 형태로 인용한다. */
function quoteSummary(summary: string): string | null {
  let s = summary.replace(/[.!?]+$/, '').trim();

  // 서술형으로 끝나면 인용 어미를 그에 맞춘다.
  if (/합니다$/.test(s)) s = `${s.slice(0, -2)}한다`;
  else if (/됩니다$/.test(s)) s = `${s.slice(0, -2)}된다`;
  else if (/입니다$/.test(s)) s = `${s.slice(0, -2)}이다`;
  else if (/(니다|어요|아요|해요|예요|이에요)$/.test(s)) return null;

  if (s.length > 55) return null;
  return `공고에는 ${s}${josa(s, '이라고', '라고')} 적혀 있어요.`;
}

/** 정책명이 '신청'이라는 말과 자연스럽게 붙는 유형인지. */
function takesApplication(name: string): boolean {
  return /(지원|지원금|수당|공제|장학|교육|프로그램|사업|모집|연수|아카데미|인턴|바우처|서비스|운영|참여|활동|훈련|컨설팅|상담)/.test(
    name
  );
}

/**
 * 정책 상세 meta description.
 * 예) "청년 소상공인 창업응원금 지원은 충청북도에 사는 만 19~39세가 대상이에요.
 *      지금 접수 중이고, 마감일은 공고에 적혀 있지 않아요."
 */
export function policyDescription(p: Policy, now: Date = new Date()): string {
  const name = cleanPolicyName(p.name);
  const target = targetPhrase(p);
  const seed = p.id.charCodeAt(p.id.length - 1) + name.length;
  const variant = p.id.charCodeAt(p.id.length - 1) % 2;

  const nameJosa = josa(name, '은', '는');
  const targetJosa = josa(target, '이', '가', '이');
  const targetIf = josa(target, '이면', '면');

  let first: string;
  if (!nameJosa) {
    // 정책명이 한글이 아닌 문자로 끝나면 조사를 붙이지 않고 문장을 나눈다.
    first = `${name}. ${target}${targetIf} 신청할 수 있어요.`;
  } else if (variant === 0 || !takesApplication(name)) {
    first = `${name}${nameJosa} ${target}${targetJosa} 대상이에요.`;
  } else {
    first = `${target}${targetIf} ${name}${josa(name, '을', '를')} 신청할 수 있어요.`;
  }

  const timing = timingSentence(p, now, seed);
  const org = orgSentence(p);

  let text = `${first} ${timing}`;
  if (org && text.length + org.length + 1 <= 118) text = `${first} ${org} ${timing}`;

  // 짧으면 공고 요약을 인용해 무엇을 해 주는 사업인지 보이게 한다.
  const summary = cleanSummary(p.summary);
  if (text.length < 95 && summary && !name.replace(/\s/g, '').includes(summary.replace(/\s/g, ''))) {
    const quoted = quoteSummary(summary);
    if (quoted && text.length + quoted.length + 1 <= 130) {
      text = `${first} ${quoted} ${timing}`;
    }
  }

  if (text.length > 130) text = `${first} ${timing}`;
  if (text.length > 130) {
    const bare = name.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
    const shortName = bare.length > 45 ? `${bare.slice(0, 45).replace(/\s+\S*$/, '')}…` : bare;
    text = `${shortName} ${timing}`;
  }
  if (text.length > 150) text = `${text.slice(0, 149).replace(/[\s,·]+$/, '')}…`;
  return text;
}
