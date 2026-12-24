import React, { useEffect, useRef } from 'react';

/**
 * Subtle interactive topological field rendered on a high-DPI canvas.
 * Restrained electric-blue and cyan signal pulses trace orthogonal and
 * diagonal pathways. Honors prefers-reduced-motion cleanly.
 */
export function HeroTopologyCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let pointer = { x: -9999, y: -9999, active: false };

    const gridSpacing = 88;
    let nodes = [];
    let edges = [];
    let pulses = [];

    function buildNetwork() {
      nodes = [];
      edges = [];
      pulses = [];

      const cols = Math.ceil(width / gridSpacing) + 1;
      const rows = Math.ceil(height / gridSpacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          // Slight deterministic offset so it feels engineered, not chaotic
          const jitterX = ((r * 17 + c * 31) % 19) - 9;
          const jitterY = ((r * 29 + c * 13) % 19) - 9;
          nodes.push({
            x: c * gridSpacing + jitterX * 0.55,
            y: r * gridSpacing + jitterY * 0.55,
            col: c,
            row: r,
            active: ((r * 7 + c * 11) % 5) === 0,
          });
        }
      }

      const indexOf = (c, r) => {
        if (c < 0 || r < 0 || c >= cols || r >= rows) return -1;
        return r * cols + c;
      };

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = indexOf(c, r);
          const right = indexOf(c + 1, r);
          const down = indexOf(c, r + 1);
          const diag = indexOf(c + 1, r + 1);

          if (right >= 0 && ((r + c) % 2 === 0 || (r * 3 + c) % 5 === 0)) {
            edges.push([i, right]);
          }
          if (down >= 0 && ((r + c) % 3 !== 0 || c % 2 === 0)) {
            edges.push([i, down]);
          }
          if (diag >= 0 && (r * 5 + c * 3) % 11 === 0) {
            edges.push([i, diag]);
          }
        }
      }

      const pulseCount = Math.min(20, Math.max(8, Math.floor(edges.length / 8)));
      for (let k = 0; k < pulseCount; k++) {
        const edgeIdx = Math.floor((k * 13 + 3) % Math.max(1, edges.length));
        pulses.push({
          edgeIdx,
          t: (k * 0.17) % 1,
          speed: 0.0022 + (k % 5) * 0.00055,
          cyan: k % 2 === 0,
        });
      }
    }

    function resize() {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNetwork();
      draw(true);
    }

    function draw(staticFrame = false) {
      ctx.clearRect(0, 0, width, height);

      // Draw edges
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i];
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        if (!a || !b) continue;

        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;

        // Focus edges subtly toward the right half and pointer
        let alpha = 0.055;
        if (mx > width * 0.38) alpha += 0.025;

        if (pointer.active) {
          const dist = Math.hypot(mx - pointer.x, my - pointer.y);
          if (dist < 220) {
            alpha += (1 - dist / 220) * 0.18;
          }
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw signal pulses traveling along edges
      if (!staticFrame && edges.length > 0) {
        for (let k = 0; k < pulses.length; k++) {
          const p = pulses[k];
          const [aIdx, bIdx] = edges[p.edgeIdx];
          const a = nodes[aIdx];
          const b = nodes[bIdx];
          if (!a || !b) continue;

          const x = a.x + (b.x - a.x) * p.t;
          const y = a.y + (b.y - a.y) * p.t;
          const tailT = Math.max(0, p.t - 0.28);
          const tx = a.x + (b.x - a.x) * tailT;
          const ty = a.y + (b.y - a.y) * tailT;

          const grad = ctx.createLinearGradient(tx, ty, x, y);
          const color = p.cyan ? '34, 211, 238' : '59, 130, 246';
          grad.addColorStop(0, `rgba(${color}, 0)`);
          grad.addColorStop(1, `rgba(${color}, 0.65)`);

          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, 0.9)`;
          ctx.fill();

          p.t += p.speed;
          if (p.t >= 1.08) {
            p.t = 0;
            p.edgeIdx = (p.edgeIdx + 7 + k) % edges.length;
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let alpha = n.active ? 0.34 : 0.14;
        let radius = n.active ? 2 : 1.2;
        let isHighlighted = false;

        if (pointer.active) {
          const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dist < 190) {
            const strength = 1 - dist / 190;
            alpha = Math.min(0.95, alpha + strength * 0.55);
            radius += strength * 1.4;
            isHighlighted = strength > 0.35;
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isHighlighted
          ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
          : `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    function loop() {
      draw(false);
      rafId = window.requestAnimationFrame(loop);
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    function onMotionChange(e) {
      reducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      if (reducedMotion) {
        draw(true);
      } else {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    resize();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    motionQuery.addEventListener?.('change', onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      motionQuery.removeEventListener?.('change', onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}

/**
 * Hero right-column architectural orchestration diagram
 */
export function HeroArchitectureDiagram() {
  return (
    <svg
      className="hero-console__diagram"
      viewBox="0 0 380 250"
      fill="none"
      role="img"
      aria-label="AIVEXEL automation architecture flow: Signals, Reasoning and Rules, Human Gate, Execution"
    >
      <defs>
        <linearGradient id="hc-flow" x1="20" y1="125" x2="360" y2="125" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>

      {/* Background datum lines */}
      <line x1="24" y1="44" x2="356" y2="44" stroke="rgba(148,163,184,0.08)" strokeDasharray="3 5" />
      <line x1="24" y1="125" x2="356" y2="125" stroke="rgba(148,163,184,0.12)" />
      <line x1="24" y1="206" x2="356" y2="206" stroke="rgba(148,163,184,0.08)" strokeDasharray="3 5" />

      {/* Connecting bus paths */}
      <path d="M92 68H124L142 125" stroke="url(#hc-flow)" strokeWidth="1.4" strokeOpacity="0.45" />
      <path d="M92 125H142" stroke="url(#hc-flow)" strokeWidth="1.6" strokeOpacity="0.45" />
      <path d="M92 182H124L142 125" stroke="url(#hc-flow)" strokeWidth="1.4" strokeOpacity="0.45" />
      <path d="M238 125H268" stroke="url(#hc-flow)" strokeWidth="1.6" strokeOpacity="0.45" />
      {/* Animated signal packets traveling along pathways */}
      <path className="svg-flow-line" d="M92 68H124L142 125" stroke="#22D3EE" strokeWidth="1.8" />
      <path className="svg-flow-line svg-flow-line--delay" d="M92 125H142" stroke="#3B82F6" strokeWidth="2" />
      <path className="svg-flow-line svg-flow-line--slow" d="M92 182H124L142 125" stroke="#22D3EE" strokeWidth="1.8" />
      <path className="svg-flow-line" d="M238 125H268" stroke="#22D3EE" strokeWidth="2" />
      <path className="svg-flow-line svg-flow-line--delay" d="M312 100V72" stroke="#22D3EE" strokeWidth="1.4" />
      <path className="svg-flow-line svg-flow-line--slow" d="M312 150V182" stroke="#3B82F6" strokeWidth="1.4" />

      {/* Intake Nodes */}
      {[
        { y: 50, label: 'EMAILS' },
        { y: 107, label: 'CONTACTS' },
        { y: 164, label: 'FORMS' },
      ].map((n) => (
        <g key={n.label}>
          <rect
            x="16"
            y={n.y}
            width="76"
            height="36"
            rx="5"
            fill="#0A0F17"
            stroke="rgba(148,163,184,0.22)"
          />
          <circle cx="29" cy={n.y + 18} r="2.5" fill="#3B82F6" />
          <text
            x="38"
            y={n.y + 21.5}
            fill="#A8B3C4"
            fontSize="8.2"
            fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
            letterSpacing="0.06em"
          >
            {n.label}
          </text>
        </g>
      ))}

      {/* Core Engine Node */}
      <g>
        <rect
          x="142"
          y="78"
          width="96"
          height="94"
          rx="8"
          fill="#0D1420"
          stroke="#22D3EE"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <rect x="150" y="86" width="80" height="78" rx="5" stroke="rgba(59,130,246,0.22)" />
        {/* Inner diamond emblem */}
        <path
          className="svg-core-pulse"
          d="M190 100L206 116L190 132L174 116L190 100Z"
          fill="rgba(34,211,238,0.12)"
          stroke="#22D3EE"
          strokeWidth="1.3"
        />
        <circle className="svg-node-glow" cx="190" cy="116" r="3" fill="#22D3EE" />
        <text
          x="190"
          y="148"
          textAnchor="middle"
          fill="#F4F7FB"
          fontSize="8.5"
          fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
          fontWeight="600"
          letterSpacing="0.08em"
        >
          SMART AI
        </text>
        <text
          x="190"
          y="159"
          textAnchor="middle"
          fill="#7B889D"
          fontSize="7"
          fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
          letterSpacing="0.06em"
        >
          + CLEAR RULES
        </text>
      </g>

      {/* Output / Gate Nodes */}
      <g>
        <rect
          x="268"
          y="100"
          width="94"
          height="50"
          rx="6"
          fill="#0A0F17"
          stroke="rgba(34,211,238,0.48)"
        />
        <text
          x="315"
          y="122"
          textAnchor="middle"
          fill="#67E8F9"
          fontSize="8.5"
          fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
          fontWeight="600"
          letterSpacing="0.08em"
        >
          YOUR TEAM
        </text>
        <text
          x="315"
          y="136"
          textAnchor="middle"
          fill="#7B889D"
          fontSize="7"
          fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
        >
          REVIEW &amp; OK
        </text>
      </g>

      {/* Top/Bottom Auxiliary Pills */}
      <g>
        <rect
          x="274"
          y="38"
          width="82"
          height="30"
          rx="4"
          fill="#070A0F"
          stroke="rgba(148,163,184,0.2)"
        />
        <text
          x="315"
          y="56"
          textAnchor="middle"
          fill="#A8B3C4"
          fontSize="7.6"
          fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
          letterSpacing="0.08em"
        >
          HISTORY
        </text>
      </g>
      <g>
        <rect
          x="274"
          y="182"
          width="82"
          height="30"
          rx="4"
          fill="#070A0F"
          stroke="rgba(148,163,184,0.2)"
        />
        <text
          x="315"
          y="200"
          textAnchor="middle"
          fill="#A8B3C4"
          fontSize="7.6"
          fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
          letterSpacing="0.08em"
        >
          FOLLOW-UP
        </text>
      </g>
    </svg>
  );
}

/**
 * Bespoke minimal geometric schematic diagrams for each of the 4 services.
 */
export function ServiceSchematic({ type }) {
  if (type === 'agents') {
    return (
      <svg viewBox="0 0 360 120" fill="none" aria-hidden="true">
        <rect x="12" y="40" width="70" height="40" rx="5" fill="#0B111A" stroke="rgba(148,163,184,0.24)" />
        <text x="47" y="63" textAnchor="middle" fill="#A8B3C4" fontSize="8" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">MESSAGE</text>

        <path d="M82 60H122" stroke="rgba(59,130,246,0.45)" strokeWidth="1.4" />
        <path className="svg-flow-line" d="M82 60H122" stroke="#22D3EE" strokeWidth="1.8" />
        <polygon points="122,56 129,60 122,64" fill="#22D3EE" />

        <polygon className="svg-core-pulse" points="168,18 206,60 168,102 130,60" fill="rgba(34,211,238,0.08)" stroke="#22D3EE" strokeWidth="1.4" />
        <circle cx="168" cy="60" r="8" fill="#070A0F" stroke="#22D3EE" strokeWidth="1.2" />
        <circle className="svg-node-glow" cx="168" cy="60" r="2.6" fill="#22D3EE" />
        <text x="168" y="39" textAnchor="middle" fill="#67E8F9" fontSize="7" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">HELPER</text>
        <text x="168" y="85" textAnchor="middle" fill="#7B889D" fontSize="6.5" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">RULES</text>

        <path d="M206 60H240L256 36H274" stroke="rgba(34,211,238,0.3)" strokeWidth="1.3" />
        <path d="M206 60H240L256 84H274" stroke="rgba(59,130,246,0.3)" strokeWidth="1.3" />
        <path className="svg-flow-line svg-flow-line--delay" d="M206 60H240L256 36H274" stroke="#22D3EE" strokeWidth="1.6" />
        <path className="svg-flow-line svg-flow-line--slow" d="M206 60H240L256 84H274" stroke="#3B82F6" strokeWidth="1.6" />

        <rect x="274" y="18" width="74" height="34" rx="5" fill="#0B111A" stroke="rgba(34,211,238,0.42)" />
        <text x="311" y="38" textAnchor="middle" fill="#F4F7FB" fontSize="7.4" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">AUTO REPLY</text>

        <rect x="274" y="68" width="74" height="34" rx="5" fill="#0B111A" stroke="rgba(148,163,184,0.28)" />
        <text x="311" y="88" textAnchor="middle" fill="#A8B3C4" fontSize="7.4" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">ASK TEAM</text>
      </svg>
    );
  }

  if (type === 'workflow') {
    return (
      <svg viewBox="0 0 360 120" fill="none" aria-hidden="true">
        <path d="M52 60H110M162 60H202L220 30H264M202 60L220 90H264M304 30H334M304 90H334" stroke="rgba(148,163,184,0.22)" strokeWidth="1.4" />
        <path className="svg-flow-line" d="M52 60H162" stroke="#22D3EE" strokeWidth="1.8" />
        <path className="svg-flow-line svg-flow-line--delay" d="M162 60H202L220 30H334" stroke="#22D3EE" strokeWidth="1.6" />
        <path className="svg-flow-line svg-flow-line--slow" d="M162 60H202L220 90H334" stroke="#3B82F6" strokeWidth="1.6" />
        <rect x="12" y="42" width="40" height="36" rx="18" fill="#0B111A" stroke="#22D3EE" strokeWidth="1.3" />
        <circle className="svg-node-glow" cx="32" cy="60" r="5" fill="#22D3EE" />

        <rect x="108" y="38" width="56" height="44" rx="6" fill="#0B111A" stroke="#3B82F6" strokeWidth="1.3" />
        <text x="136" y="63" textAnchor="middle" fill="#F4F7FB" fontSize="7.4" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">CHECK</text>

        <rect x="226" y="14" width="78" height="32" rx="5" fill="#0B111A" stroke="rgba(34,211,238,0.42)" />
        <text x="265" y="33" textAnchor="middle" fill="#67E8F9" fontSize="7.4" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">DO NEXT STEP</text>

        <rect x="226" y="74" width="78" height="32" rx="5" fill="#0B111A" stroke="rgba(59,130,246,0.42)" />
        <text x="265" y="93" textAnchor="middle" fill="#93C5FD" fontSize="7.4" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">SEND ALERT</text>

        <rect x="334" y="20" width="14" height="20" rx="3" fill="rgba(34,211,238,0.22)" stroke="#22D3EE" />
        <rect x="334" y="80" width="14" height="20" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3B82F6" />
      </svg>
    );
  }

  if (type === 'crm') {
    return (
      <svg viewBox="0 0 360 120" fill="none" aria-hidden="true">
        {/* Funnel / pipeline stages */}
        {[
          { x: 14, w: 72, h: 78, y: 21, label: 'ENQUIRY', sub: 'NEW LEAD', stroke: 'rgba(148,163,184,0.3)' },
          { x: 102, w: 72, h: 64, y: 28, label: 'SCORE', sub: '0—100', stroke: '#3B82F6' },
          { x: 190, w: 72, h: 50, y: 35, label: 'ASSIGN', sub: 'PRIORITY', stroke: '#22D3EE' },
          { x: 278, w: 68, h: 36, y: 42, label: 'FOLLOW', sub: 'ON TIME', stroke: '#67E8F9' },
        ].map((stage, idx) => (
          <g key={stage.label}>
            <rect
              x={stage.x}
              y={stage.y}
              width={stage.w}
              height={stage.h}
              rx="6"
              fill={idx >= 2 ? 'rgba(34,211,238,0.06)' : '#0B111A'}
              stroke={stage.stroke}
              strokeWidth="1.3"
            />
            <text
              x={stage.x + stage.w / 2}
              y="58"
              textAnchor="middle"
              fill="#F4F7FB"
              fontSize="7.6"
              fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
              fontWeight="600"
            >
              {stage.label}
            </text>
            <text
              x={stage.x + stage.w / 2}
              y="70"
              textAnchor="middle"
              fill="#7B889D"
              fontSize="6.5"
              fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
            >
              {stage.sub}
            </text>
            {idx < 3 && (
              <>
                <line
                  x1={stage.x + stage.w}
                  y1="60"
                  x2={stage.x + stage.w + 16}
                  y2="60"
                  stroke="rgba(148,163,184,0.3)"
                  strokeWidth="1.2"
                />
                <line
                  className="svg-flow-line"
                  x1={stage.x + stage.w}
                  y1="60"
                  x2={stage.x + stage.w + 16}
                  y2="60"
                  stroke="#22D3EE"
                  strokeWidth="1.8"
                />
              </>
            )}
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'support') {
    return (
      <svg viewBox="0 0 360 120" fill="none" aria-hidden="true">
        {/* Incoming Channels */}
        <rect x="12" y="18" width="66" height="24" rx="4" fill="#0B111A" stroke="rgba(148,163,184,0.28)" />
        <text x="45" y="33" textAnchor="middle" fill="#A8B3C4" fontSize="7" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">EMAIL</text>
        <rect x="12" y="48" width="66" height="24" rx="4" fill="#0B111A" stroke="rgba(148,163,184,0.28)" />
        <text x="45" y="63" textAnchor="middle" fill="#A8B3C4" fontSize="7" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">CHAT</text>
        <rect x="12" y="78" width="66" height="24" rx="4" fill="#0B111A" stroke="rgba(148,163,184,0.28)" />
        <text x="45" y="93" textAnchor="middle" fill="#A8B3C4" fontSize="7" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">FORMS</text>

        {/* Flow to Triage */}
        <path d="M78 30H104L118 60" stroke="rgba(148,163,184,0.26)" strokeWidth="1.2" />
        <path d="M78 60H118" stroke="rgba(148,163,184,0.26)" strokeWidth="1.2" />
        <path d="M78 90H104L118 60" stroke="rgba(148,163,184,0.26)" strokeWidth="1.2" />
        <path className="svg-flow-line" d="M78 30H104L118 60" stroke="#22D3EE" strokeWidth="1.6" />
        <path className="svg-flow-line svg-flow-line--delay" d="M78 60H118" stroke="#3B82F6" strokeWidth="1.6" />
        <path className="svg-flow-line svg-flow-line--slow" d="M78 90H104L118 60" stroke="#22D3EE" strokeWidth="1.6" />

        {/* Triage Core */}
        <rect x="118" y="34" width="84" height="52" rx="7" fill="rgba(34,211,238,0.08)" stroke="#22D3EE" strokeWidth="1.4" />
        <text x="160" y="56" textAnchor="middle" fill="#F4F7FB" fontSize="7.6" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="600">SORT &amp; TAG</text>
        <text x="160" y="69" textAnchor="middle" fill="#67E8F9" fontSize="6.5" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">URGENCY CHECK</text>

        {/* Outputs */}
        <path d="M202 60H226L242 36H264" stroke="rgba(34,211,238,0.34)" strokeWidth="1.3" />
        <path d="M202 60H226L242 84H264" stroke="rgba(59,130,246,0.34)" strokeWidth="1.3" />
        <path className="svg-flow-line" d="M202 60H226L242 36H264" stroke="#22D3EE" strokeWidth="1.6" />
        <path className="svg-flow-line svg-flow-line--delay" d="M202 60H226L242 84H264" stroke="#3B82F6" strokeWidth="1.6" />

        <rect x="264" y="18" width="84" height="34" rx="5" fill="#0B111A" stroke="rgba(34,211,238,0.48)" />
        <text x="306" y="38" textAnchor="middle" fill="#67E8F9" fontSize="7.2" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">DRAFT REPLY</text>
        <rect x="264" y="68" width="84" height="34" rx="5" fill="#0B111A" stroke="rgba(59,130,246,0.48)" />
        <text x="306" y="88" textAnchor="middle" fill="#93C5FD" fontSize="7.2" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif">SPECIALIST</text>
      </svg>
    );
  }

  // Custom engineering: layered architecture stack
  return (
    <svg viewBox="0 0 360 120" fill="none" aria-hidden="true">
      {[
        { y: 14, label: 'SIMPLE SCREENS FOR YOUR TEAM', stroke: '#22D3EE', fill: 'rgba(34,211,238,0.07)' },
        { y: 48, label: 'YOUR CUSTOM BUSINESS RULES', stroke: '#3B82F6', fill: 'rgba(59,130,246,0.07)' },
        { y: 82, label: 'CONNECTED APPS & CLEAR RECORDS', stroke: 'rgba(148,163,184,0.34)', fill: '#0B111A' },
      ].map((layer) => (
        <g key={layer.label}>
          <rect x="28" y={layer.y} width="304" height="24" rx="4" fill={layer.fill} stroke={layer.stroke} strokeWidth="1.2" />
          <circle cx="44" cy={layer.y + 12} r="2.5" fill={layer.stroke} />
          <text
            x="58"
            y={layer.y + 15}
            fill="#CBD5E1"
            fontSize="7.6"
            fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
            letterSpacing="0.08em"
          >
            {layer.label}
          </text>
        </g>
      ))}
      <line x1="180" y1="38" x2="180" y2="48" stroke="rgba(148,163,184,0.4)" strokeWidth="1.2" />
      <line x1="180" y1="72" x2="180" y2="82" stroke="rgba(148,163,184,0.4)" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Original abstract architectural visual for the About AIVEXEL page.
 * Precision grid, layered orbital geometry, and restrained cyan signal axes.
 */
export function AboutArchitectureVisual() {
  return (
    <svg
      viewBox="0 0 460 320"
      fill="none"
      role="img"
      aria-label="Abstract geometric engineering diagram representing AIVEXEL engineering architecture"
    >
      {/* Subtle orthogonal drafting lines */}
      <g stroke="rgba(148,163,184,0.08)">
        <line x1="0" y1="80" x2="460" y2="80" />
        <line x1="0" y1="160" x2="460" y2="160" strokeDasharray="3 6" />
        <line x1="0" y1="240" x2="460" y2="240" />
        <line x1="115" y1="0" x2="115" y2="320" />
        <line x1="230" y1="0" x2="230" y2="320" strokeDasharray="3 6" />
        <line x1="345" y1="0" x2="345" y2="320" />
      </g>

      {/* Outer concentric precision rings */}
      <circle
        className="svg-reticle-spin"
        cx="230"
        cy="160"
        r="128"
        stroke="rgba(148,163,184,0.2)"
        strokeDasharray="24 12 4 12"
      />
      <circle
        className="svg-reticle-spin-rev"
        cx="230"
        cy="160"
        r="92"
        stroke="rgba(59,130,246,0.42)"
        strokeDasharray="36 16"
      />
      <circle cx="230" cy="160" r="56" stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" />

      {/* Precision diagonal structural axes */}
      <path d="M115 80L230 160L345 80" stroke="rgba(148,163,184,0.22)" strokeWidth="1" />
      <path d="M115 240L230 160L345 240" stroke="rgba(148,163,184,0.22)" strokeWidth="1" />
      <path className="svg-flow-line" d="M115 80L230 160L345 240" stroke="#22D3EE" strokeWidth="1.5" />
      <path className="svg-flow-line svg-flow-line--delay" d="M345 80L230 160L115 240" stroke="#3B82F6" strokeWidth="1.5" />

      {/* Minimal AIVEXEL apex motif at center */}
      <path d="M230 128L252 178H239.5L230 155L220.5 178H208L230 128Z" fill="#F4F7FB" fillOpacity="0.92" />
      <line x1="216" y1="166" x2="244" y2="166" stroke="#22D3EE" strokeWidth="1.8" />
      <circle className="svg-node-glow" cx="230" cy="160" r="2.6" fill="#22D3EE" />

      {/* Cardinal anchor markers */}
      {[
        { cx: 115, cy: 80 },
        { cx: 345, cy: 80 },
        { cx: 115, cy: 240 },
        { cx: 345, cy: 240 },
      ].map((pt) => (
        <g key={`${pt.cx}-${pt.cy}`}>
          <circle cx={pt.cx} cy={pt.cy} r="4.5" fill="#070A0F" stroke="rgba(34,211,238,0.65)" />
          <circle cx={pt.cx} cy={pt.cy} r="1.5" fill="#22D3EE" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Concentric geometric reticle visual for the About / Philosophy section.
 */
export function EngineeringReticleDiagram() {
  return (
    <svg viewBox="0 0 380 220" fill="none" aria-hidden="true">
      <g stroke="rgba(148,163,184,0.14)">
        <line x1="0" y1="110" x2="380" y2="110" strokeDasharray="3 5" />
        <line x1="190" y1="0" x2="190" y2="220" strokeDasharray="3 5" />
        <circle className="svg-reticle-spin" cx="190" cy="110" r="96" strokeDasharray="18 10 4 10" stroke="rgba(148,163,184,0.28)" />
        <circle className="svg-reticle-spin-rev" cx="190" cy="110" r="68" strokeDasharray="28 14" stroke="rgba(59,130,246,0.48)" />
        <circle cx="190" cy="110" r="40" stroke="rgba(34,211,238,0.52)" />
      </g>
      {/* Core */}
      <polygon
        className="svg-core-pulse"
        points="190,94 206,110 190,126 174,110"
        fill="rgba(34,211,238,0.14)"
        stroke="#22D3EE"
        strokeWidth="1.4"
      />
      <circle className="svg-node-glow" cx="190" cy="110" r="3" fill="#22D3EE" />

      {/* Quadrant labels */}
      {[
        { x: 18, y: 26, text: 'Clear' },
        { x: 274, y: 26, text: 'Control' },
        { x: 18, y: 202, text: 'Flexible' },
        { x: 268, y: 202, text: 'Reliable' },
      ].map((q) => (
        <text
          key={q.text}
          x={q.x}
          y={q.y}
          fill="#7B889D"
          fontSize="8.5"
          fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
          letterSpacing="0.1em"
        >
          {q.text}
        </text>
      ))}
    </svg>
  );
}
