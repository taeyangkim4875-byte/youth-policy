# 모든 지원금 (youth.moduncalc.com)

청년 지원금·정책을 조건에 맞춰 매칭해주는 사이트입니다. 형제 서비스: [모든 계산기](https://moduncalc.com), [모든 체크](https://check.moduncalc.com).

- 정책 데이터: 한국고용정보원 온통청년 Open API → `GET /api/batch`로 수집·정규화 후 Supabase `policies` 테이블에 upsert
- 화면: `/`, `/policies`, `/deadline`은 ISR(`revalidate = 3600`)로 1시간마다 갱신
- 크론: Vercel Cron이 매일 UTC 18:00(KST 03:00)에 `/api/batch`를 `Authorization: Bearer $CRON_SECRET`으로 호출

## 환경변수

`.env.example` 참고. Vercel 프로젝트 설정 > Environment Variables에 아래 값을 등록합니다.

| 변수 | 필수 | 설명 |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | O | Supabase 프로젝트 URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | O | 공개 읽기용 anon 키 |
| `SUPABASE_SERVICE_ROLE_KEY` | O | 배치 쓰기용 service role 키 |
| `YOUTH_API_KEY` | O | 온통청년 Open API 키 |
| `CLAUDE_API_KEY` | 선택 | 없으면 AI 정규화 없이 원문 기반으로만 저장 |
| `CRON_SECRET` | O | Vercel Cron 인증(Bearer) |
| `BATCH_SECRET` | 선택 | 수동 실행용 `?secret=` / `x-batch-secret` 인증 |

## 배치 실행

크론은 하루 한 번 전체 수집을 시도하고, 48초 시간 예산 안에서 끝나지 않은 정규화는 다음 실행이 이어서 처리합니다(오래된 `fetched_at` 순). 원문이 그대로인 정책은 Claude를 다시 호출하지 않고 기존 정규화 결과를 재사용합니다.

```bash
# 전체
curl -H "Authorization: Bearer $CRON_SECRET" https://youth.moduncalc.com/api/batch
# 청크(1페이지=100건): 1~5페이지
curl -H "Authorization: Bearer $CRON_SECRET" "https://youth.moduncalc.com/api/batch?page=1&limit=5"
# 강제 재정규화
curl -H "Authorization: Bearer $CRON_SECRET" "https://youth.moduncalc.com/api/batch?force=1"
```

'API에서 사라진 정책 닫기'는 전체 목록을 끝까지 받아온 실행에서만 동작합니다(청크 실행에서 오작동 방지).

## Getting Started

```bash
npm install
npm run dev
```

This is a [Next.js](https://nextjs.org) project.

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying)
