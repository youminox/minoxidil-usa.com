'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const MinoxidilUsaChatWidget = dynamic(
  () => import('@/components/MinoxidilUsaChatWidget'),
  { ssr: false }
);

const OPEN_EVENT = 'minoxidil-usa:open-chat';

export default function LazyChatWidget() {
  const [shouldMount, setShouldMount] = useState(false);
  const pendingEventRef = useRef<CustomEvent | null>(null);

  useEffect(() => {
    if (shouldMount) {
      if (pendingEventRef.current) {
        const ev = pendingEventRef.current;
        pendingEventRef.current = null;
        const timer = setTimeout(() => {
          window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: ev.detail }));
        }, 250);
        return () => clearTimeout(timer);
      }
      return;
    }

    const mountNow = () => setShouldMount(true);

    const handleOpenRequest = (ev: Event) => {
      pendingEventRef.current = ev as CustomEvent;
      setShouldMount(true);
    };

    const events: Array<keyof WindowEventMap> = [
      'scroll',
      'pointerdown',
      'keydown',
      'touchstart',
    ];

    events.forEach((name) => {
      window.addEventListener(name, mountNow, { once: true, passive: true });
    });
    window.addEventListener(OPEN_EVENT, handleOpenRequest);

    const idleTimer = setTimeout(mountNow, 4500);

    return () => {
      clearTimeout(idleTimer);
      events.forEach((name) => {
        window.removeEventListener(name, mountNow);
      });
      window.removeEventListener(OPEN_EVENT, handleOpenRequest);
    };
  }, [shouldMount]);

  if (!shouldMount) return null;
  return <MinoxidilUsaChatWidget />;
}
