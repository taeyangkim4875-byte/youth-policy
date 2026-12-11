'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';

const CONSENT_EVENT = 'cookie-consent-change';

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
}

function getSnapshot(): string {
  try {
    return localStorage.getItem('cookie-consent') ?? '';
  } catch {
    return 'accepted';
  }
}

/** 서버 렌더에서는 배너를 띄우지 않고, 하이드레이션 뒤 저장값을 읽는다. */
function getServerSnapshot(): string {
  return 'accepted';
}

export default function CookieConsent() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [dismissed, setDismissed] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);
  const visible = stored !== 'accepted' && !dismissed;

  // 배너 높이를 CSS 변수로 알려 준다. 비교함 바가 이 높이만큼 위로 올라가고
  // 본문 아래 여백도 그만큼 확보되어 푸터가 가려지지 않는다.
  useEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.style.removeProperty('--cookie-bar-h');
      return;
    }
    const el = barRef.current;
    if (!el) return;
    const apply = () => root.style.setProperty('--cookie-bar-h', `${el.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--cookie-bar-h');
    };
  }, [visible]);

  const accept = () => {
    try {
      localStorage.setItem('cookie-consent', 'accepted');
    } catch {
      // 저장이 막힌 브라우저에서는 이번 방문만 닫는다.
    }
    setDismissed(true);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (!visible) return null;

  return (
    <div
      ref={barRef}
      className="fixed bottom-0 left-0 right-0 z-[300] border-t border-line bg-surface"
    >
      <div className="mx-auto flex max-w-[680px] items-center gap-3 px-4 py-2.5 pb-[max(10px,env(safe-area-inset-bottom))] lg:max-w-[820px]">
        <p className="min-w-0 flex-1 text-[11px] leading-relaxed text-muted">
          이 사이트는 Google 애드센스 등 제3자 쿠키를 사용합니다.{' '}
          <Link href="/privacy" className="text-primary no-underline hover:underline">
            개인정보처리방침
          </Link>
        </p>
        <button
          onClick={accept}
          className="h-9 shrink-0 rounded-lg bg-primary px-3.5 text-[11.5px] font-bold text-white transition-colors hover:bg-primary-d"
        >
          동의
        </button>
      </div>
    </div>
  );
}
