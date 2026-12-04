'use client';

import { useState, useSyncExternalStore } from 'react';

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
import Link from 'next/link';

export default function CookieConsent() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [dismissed, setDismissed] = useState(false);

  const accept = () => {
    try {
      localStorage.setItem('cookie-consent', 'accepted');
    } catch {
      // 저장이 막힌 브라우저에서는 이번 방문만 닫는다.
    }
    setDismissed(true);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (stored === 'accepted' || dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[300] bg-surface border-t border-line lg:ml-[var(--sb-w)]">
      <div className="max-w-[680px] lg:max-w-[820px] mx-auto px-5 py-3 flex items-center justify-between gap-3">
        <p className="text-[11px] text-muted flex-1">
          이 사이트는 Google 애드센스 등 제3자 쿠키를 사용합니다.{' '}
          <Link href="/privacy" className="text-primary no-underline hover:underline">
            개인정보처리방침
          </Link>
        </p>
        <button
          onClick={accept}
          className="shrink-0 px-3 py-1.5 bg-primary text-white text-[11px] font-bold rounded-lg hover:bg-primary-d transition-colors"
        >
          동의
        </button>
      </div>
    </div>
  );
}
