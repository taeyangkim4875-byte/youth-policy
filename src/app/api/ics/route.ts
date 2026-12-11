import { NextResponse, type NextRequest } from 'next/server';
import { getSupabase } from '@/lib/supabase';

/**
 * GET /api/ics?id=<정책 id>
 * 정책 마감일을 캘린더 일정(.ics)으로 내려준다. 하루 전 오전 9시에 알림이 울린다.
 */

interface IcsPolicy {
  id: string;
  name: string;
  apply_end: string | null;
  org_name: string | null;
  benefit: string | null;
  apply_url: string | null;
}

/** iCalendar 텍스트 값 이스케이프 (RFC 5545 3.3.11). */
function escapeText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/** 75옥타브(바이트) 넘는 줄은 다음 줄 앞에 공백을 붙여 접는다 (RFC 5545 3.1). */
function foldLine(line: string): string {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;

  const out: string[] = [];
  let current = '';
  let currentBytes = 0;
  let limit = 75;

  for (const char of line) {
    const charBytes = new TextEncoder().encode(char).length;
    if (currentBytes + charBytes > limit) {
      out.push(current);
      current = '';
      currentBytes = 0;
      limit = 74; // 이어지는 줄은 앞의 공백 1바이트를 포함해 75바이트
    }
    current += char;
    currentBytes += charBytes;
  }
  if (current) out.push(current);

  return out.join('\r\n ');
}

function compactDate(iso: string): string {
  return iso.replace(/-/g, '').slice(0, 8);
}

function nextDate(yyyyMmDd: string): string {
  const date = new Date(`${yyyyMmDd.slice(0, 4)}-${yyyyMmDd.slice(4, 6)}-${yyyyMmDd.slice(6, 8)}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10).replace(/-/g, '');
}

function utcStamp(): string {
  return new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

/** 파일명에 쓸 수 없는 글자를 걷어 낸다. */
function safeFileName(name: string): string {
  return name.replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || '지원금';
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id') ?? '';
  if (!id) {
    return NextResponse.json({ error: '정책 id가 필요합니다.' }, { status: 400 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: '정책 데이터를 불러올 수 없습니다.' }, { status: 503 });
  }

  const { data, error } = await supabase
    .from('policies')
    .select('id, name, apply_end, org_name, benefit, apply_url')
    .eq('id', id)
    .single<IcsPolicy>();

  if (error || !data) {
    return NextResponse.json({ error: '정책을 찾을 수 없습니다.' }, { status: 404 });
  }

  const end = data.apply_end?.slice(0, 10);
  if (!end) {
    return NextResponse.json({ error: '마감일이 정해지지 않은 정책입니다.' }, { status: 404 });
  }

  const start = compactDate(end);
  const finish = nextDate(start);
  const pageUrl = `https://youth.moduncalc.com/policy/${data.id}`;
  const [year, month, day] = end.split('-');

  const description = [
    `마감일: ${year}.${month}.${day}`,
    data.org_name ? `운영 기관: ${data.org_name}` : '',
    data.benefit ? `지원 내용: ${data.benefit.slice(0, 300)}` : '',
    `정책 안내: ${pageUrl}`,
    '모든 지원금(youth.moduncalc.com)에서 내려받은 일정입니다.',
  ]
    .filter(Boolean)
    .join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//moduncalc//youth-policy//KO',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${data.id}@youth.moduncalc.com`,
    `DTSTAMP:${utcStamp()}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${finish}`,
    `SUMMARY:${escapeText(`[모든 지원금] ${data.name} 신청 마감`)}`,
    `DESCRIPTION:${escapeText(description)}`,
    data.org_name ? `LOCATION:${escapeText(data.org_name)}` : '',
    `URL:${data.apply_url || pageUrl}`,
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeText(`${data.name} 마감일이 내일입니다.`)}`,
    'TRIGGER:-PT15H',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean);

  const body = lines.map(foldLine).join('\r\n') + '\r\n';
  const fileName = `${safeFileName(data.name)}-마감일.ics`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="deadline.ics"; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
