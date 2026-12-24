import React, { useEffect, useRef, useState } from 'react';

/**
 * Razor-thin scroll progress indicator pinned below the sticky header.
 * Driven via requestAnimationFrame for silky 60fps updates.
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(next);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div
        className="scroll-progress__bar"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
      />
    </div>
  );
}

/**
 * Cursor-tracking spotlight card with optional subtle 3D perspective tilt.
 * Updates CSS custom properties (--mx, --my) directly on the DOM node
 * for zero React re-renders during hover motion.
 */
export function SpotlightCard({
  as: Tag = 'div',
  className = '',
  tilt = false,
  children,
  ...rest
}) {
  const ref = useRef(null);

  const handlePointerMove = (e) => {
    const el = ref.current;
    if (!el || e.pointerType === 'touch') return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--spotlight-opacity', '1');

    if (tilt) {
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;
      el.style.setProperty('--tilt-x', `${(-py * 4.5).toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${(px * 4.5).toFixed(2)}deg`);
    }
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spotlight-opacity', '0');
    if (tilt) {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    }
  };

  return (
    <Tag
      ref={ref}
      className={`spotlight-card ${tilt ? 'spotlight-card--tilt' : ''} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      <span className="spotlight-card__glow" aria-hidden="true" />
      <span className="spotlight-card__border" aria-hidden="true" />
      <div className="spotlight-card__content">{children}</div>
    </Tag>
  );
}

/**
 * Scroll-linked parallax depth offset wrapper.
 * Automatically disables under prefers-reduced-motion.
 */
export function ParallaxLayer({ speed = 0.08, maxOffset = 42, className = '', children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let rafId = 0;

    const update = () => {
      const scrollY = window.scrollY;
      const raw = scrollY * speed;
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, raw));
      el.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`;
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speed, maxOffset]);

  return (
    <div ref={ref} className={`parallax-layer ${className}`.trim()}>
      {children}
    </div>
  );
}
