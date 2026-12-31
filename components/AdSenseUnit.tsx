'use client';

import { useEffect, useRef, useState } from 'react';

export const ADSENSE_SLOTS = {
  display: '5366266691',
  inArticle: '5970091293',
} as const;

interface AdSenseUnitProps {
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  layout?: 'in-article';
  placement?: string;
  className?: string;
  minHeight?: string;
  label?: string;
}

export default function AdSenseUnit({
  slot,
  format = 'auto',
  layout,
  placement,
  className = '',
  minHeight = '250px',
  label = 'Advertisement',
}: AdSenseUnitProps) {
  const resolvedSlot =
    slot || (layout === 'in-article' ? ADSENSE_SLOTS.inArticle : ADSENSE_SLOTS.display);
  const containerRef = useRef<HTMLDivElement>(null);
  const insRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);
  const [isUnfilled, setIsUnfilled] = useState(false);

  useEffect(() => {
    const insEl = insRef.current;
    if (!insEl || typeof MutationObserver === 'undefined') return;

    const checkStatus = () => {
      if (insEl.getAttribute('data-ad-status') === 'unfilled') {
        setIsUnfilled(true);
      }
    };

    checkStatus();
    const mo = new MutationObserver(checkStatus);
    mo.observe(insEl, { attributes: true, attributeFilter: ['data-ad-status'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    if (pushedRef.current) return;

    const pushAd = () => {
      if (pushedRef.current) return;
      pushedRef.current = true;
      try {
        // @ts-expect-error adsbygoogle is injected globally by Google AdSense script
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.error('AdSense push error:', err);
      }
    };

    if (typeof window !== 'undefined' && 'IntersectionObserver' in window && containerRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              pushAd();
              observer.disconnect();
            }
          });
        },
        { rootMargin: '650px' }
      );
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    } else {
      pushAd();
    }
  }, []);

  return (
    <div
      ref={containerRef}
      data-ad-placement={placement}
      className={`my-8 flex flex-col items-center justify-center bg-white py-3 px-4 border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm ${className}`}
      style={isUnfilled ? { display: 'none', minHeight: 0 } : { minHeight }}
    >
      <span className="text-[10px] font-semibold text-slate-400 mb-2 uppercase tracking-widest text-center block w-full">
        {label}
      </span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', textAlign: 'center' }}
        data-ad-client="ca-pub-1070738569472471"
        data-ad-slot={resolvedSlot}
        data-ad-format={format}
        {...(layout ? { 'data-ad-layout': layout } : {})}
        data-full-width-responsive="true"
      />
    </div>
  );
}
