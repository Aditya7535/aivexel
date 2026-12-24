import React, { useId } from 'react';

/**
 * Custom geometric AIVEXEL monogram:
 * Precision angular apex ("A") bisected by a directional nexus vector
 * suggesting autonomous orchestration and implied "X" symmetry in negative space.
 */
export function AivexelMark({ size = 30 }) {
  const id = useId();
  const gradId = `aivexel-grad-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      {/* Precision outer chamfered frame */}
      <path
        d="M11 2H29L38 11V29L29 38H11L2 29V11L11 2Z"
        stroke="rgba(148,163,184,0.28)"
        strokeWidth="1.25"
        fill="rgba(7,10,15,0.9)"
      />
      {/* Left primary apex facet */}
      <path d="M20 7.5L10.5 31H15.8L20 20.1L20 7.5Z" fill="#F4F7FB" />
      {/* Right apex facet with electric-cyan vector accent */}
      <path d="M20 7.5L29.5 31H24.2L20 20.1L20 7.5Z" fill={`url(#${gradId})`} />
      {/* Intersecting precision datum crossbar */}
      <path d="M13 25.4H27" stroke="#05070A" strokeWidth="2.8" />
      <path d="M15.6 25.4H24.4" stroke="#22D3EE" strokeWidth="1.4" />
      {/* Apex core node */}
      <rect x="18.6" y="13.2" width="2.8" height="2.8" transform="rotate(45 20 14.6)" fill="#05070A" />
    </svg>
  );
}

export default function AivexelLogo({ size = 30, showWordmark = true }) {
  return (
    <span className="brand-link" aria-label="AIVEXEL">
      <AivexelMark size={size} />
      {showWordmark && <span className="brand-wordmark">AIVEXEL</span>}
    </span>
  );
}
