// Lightweight inline SVG illustrations for the homepage service cards.
// Drawn in the site palette (purple #9C27B0, pink #E91E63, navy #0A0E45),
// so they need no image downloads and stay sharp at any size.

import type { ReactNode } from "react";

const P = "#9C27B0";
const K = "#E91E63";
const L = "#C77DFF";

export function Frame({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 200"
      className="w-full h-full"
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B0F5C" />
          <stop offset="55%" stopColor="#120B4A" />
          <stop offset="100%" stopColor="#2A0B4F" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.7" cy="0.35" r="0.6">
          <stop offset="0%" stopColor={K} stopOpacity="0.45" />
          <stop offset="100%" stopColor={K} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-glow2`} cx="0.2" cy="0.9" r="0.6">
          <stop offset="0%" stopColor={P} stopOpacity="0.5" />
          <stop offset="100%" stopColor={P} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-pk`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={P} />
          <stop offset="100%" stopColor={K} />
        </linearGradient>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="200" fill={`url(#${id}-bg)`} />
      <rect width="400" height="200" fill={`url(#${id}-grid)`} />
      <rect width="400" height="200" fill={`url(#${id}-glow)`} />
      <rect width="400" height="200" fill={`url(#${id}-glow2)`} />
      {children}
    </svg>
  );
}

export function ComplianceVisual() {
  const id = "v-comp";
  return (
    <Frame id={id}>
      {/* document */}
      <g transform="translate(110 30)">
        <rect width="120" height="150" rx="10" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.2" />
        {[24, 42, 60, 78, 96].map((y, i) => (
          <g key={y}>
            <circle cx="20" cy={y} r="5" fill={i < 4 ? K : "none"} stroke={K} strokeOpacity="0.8" />
            <rect x="34" y={y - 3} width={i % 2 ? 60 : 72} height="6" rx="3" fill="#ffffff" fillOpacity="0.25" />
          </g>
        ))}
        <rect x="14" y="118" width="92" height="18" rx="9" fill={`url(#${id}-pk)`} opacity="0.9" />
        <text x="60" y="131" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" fontFamily="sans-serif">APPROVED</text>
      </g>
      {/* shield */}
      <g transform="translate(230 50)">
        <path d="M45 0 L90 16 V52 C90 82 68 100 45 110 C22 100 0 82 0 52 V16 Z" fill={`url(#${id}-pk)`} opacity="0.95" />
        <path d="M45 10 L80 23 V52 C80 76 63 91 45 99 C27 91 10 76 10 52 V23 Z" fill="#0A0E45" fillOpacity="0.35" />
        <path d="M28 55 L41 68 L64 42" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}

export function PaidMediaVisual() {
  const id = "v-paid";
  const bars = [40, 58, 52, 78, 96, 120];
  return (
    <Frame id={id}>
      <g transform="translate(60 30)">
        {bars.map((h, i) => (
          <rect key={i} x={i * 46} y={140 - h} width="28" height={h} rx="6" fill={`url(#${id}-pk)`} opacity={0.35 + i * 0.11} />
        ))}
        <polyline
          points="14,104 60,86 106,92 152,64 198,44 244,18"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[[14, 104], [60, 86], [106, 92], [152, 64], [198, 44], [244, 18]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4.5" fill="#fff" stroke={K} strokeWidth="2" />
        ))}
        <line x1="0" y1="140" x2="280" y2="140" stroke="#ffffff" strokeOpacity="0.25" />
      </g>
      {/* revenue chip */}
      <g transform="translate(236 18)">
        <rect width="120" height="34" rx="17" fill="#0A0E45" fillOpacity="0.7" stroke={K} strokeOpacity="0.7" />
        <text x="60" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="sans-serif">▲ Revenue</text>
      </g>
    </Frame>
  );
}

export function AiSearchVisual() {
  const id = "v-ai";
  return (
    <Frame id={id}>
      {/* question bubble */}
      <g transform="translate(40 34)">
        <rect width="200" height="40" rx="20" fill="#ffffff" fillOpacity="0.1" stroke="#ffffff" strokeOpacity="0.25" />
        <circle cx="22" cy="20" r="8" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2.5" />
        <line x1="28" y1="26" x2="34" y2="32" stroke="#fff" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="44" y="16" width="130" height="8" rx="4" fill="#ffffff" fillOpacity="0.35" />
      </g>
      {/* answer card */}
      <g transform="translate(130 88)">
        <rect width="230" height="88" rx="14" fill="#0A0E45" fillOpacity="0.65" stroke={`url(#${id}-pk)`} strokeWidth="2" />
        <circle cx="26" cy="28" r="13" fill={`url(#${id}-pk)`} />
        <path d="M26 19 L28.5 25.5 L35 28 L28.5 30.5 L26 37 L23.5 30.5 L17 28 L23.5 25.5 Z" fill="#fff" />
        <rect x="48" y="20" width="110" height="8" rx="4" fill="#fff" fillOpacity="0.8" />
        <rect x="48" y="34" width="70" height="6" rx="3" fill={K} fillOpacity="0.9" />
        <rect x="18" y="56" width="194" height="6" rx="3" fill="#fff" fillOpacity="0.2" />
        <rect x="18" y="68" width="150" height="6" rx="3" fill="#fff" fillOpacity="0.2" />
      </g>
      {/* sparkles */}
      {[[330, 44, 10], [80, 140, 7], [360, 72, 5]].map(([x, y, s]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - s} L${x + s * 0.3} ${y - s * 0.3} L${x + s} ${y} L${x + s * 0.3} ${y + s * 0.3} L${x} ${y + s} L${x - s * 0.3} ${y + s * 0.3} L${x - s} ${y} L${x - s * 0.3} ${y - s * 0.3} Z`}
          fill={L}
        />
      ))}
    </Frame>
  );
}

export function DashboardVisual() {
  const id = "v-dash";
  return (
    <Frame id={id}>
      <g transform="translate(40 24)">
        <rect width="320" height="152" rx="14" fill="#0A0E45" fillOpacity="0.55" stroke="#ffffff" strokeOpacity="0.18" />
        {/* KPI tiles */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${14 + i * 100} 14)`}>
            <rect width="90" height="40" rx="8" fill="#ffffff" fillOpacity="0.07" />
            <rect x="10" y="9" width="40" height="5" rx="2.5" fill="#fff" fillOpacity="0.35" />
            <rect x="10" y="21" width={i === 1 ? 52 : 62} height="10" rx="4" fill={i === 1 ? K : "#fff"} fillOpacity={i === 1 ? 0.95 : 0.8} />
          </g>
        ))}
        {/* area chart */}
        <path d="M14 140 L14 110 L60 98 L106 104 L152 80 L198 86 L200 140 Z" fill={`url(#${id}-pk)`} opacity="0.35" />
        <polyline points="14,110 60,98 106,104 152,80 198,86" fill="none" stroke={K} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {/* donut */}
        <g transform="translate(262 106)">
          <circle r="30" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="12" />
          <circle r="30" fill="none" stroke={`url(#${id}-pk)`} strokeWidth="12" strokeDasharray="130 189" transform="rotate(-90)" strokeLinecap="round" />
          <circle r="30" fill="none" stroke={L} strokeWidth="12" strokeDasharray="34 189" strokeDashoffset="-136" transform="rotate(-90)" strokeLinecap="round" />
        </g>
      </g>
    </Frame>
  );
}

export function WebsiteVisual() {
  const id = "v-web";
  return (
    <Frame id={id}>
      <g transform="translate(50 22)">
        <rect width="250" height="160" rx="12" fill="#0A0E45" fillOpacity="0.6" stroke="#ffffff" strokeOpacity="0.2" />
        <rect width="250" height="24" rx="12" fill="#ffffff" fillOpacity="0.08" />
        {[14, 28, 42].map((x, i) => (
          <circle key={x} cx={x} cy="12" r="4" fill={[K, L, "#ffffff"][i]} fillOpacity="0.8" />
        ))}
        <rect x="60" y="7" width="140" height="10" rx="5" fill="#ffffff" fillOpacity="0.12" />
        <rect x="18" y="40" width="130" height="14" rx="5" fill="#fff" fillOpacity="0.85" />
        <rect x="18" y="62" width="100" height="8" rx="4" fill="#fff" fillOpacity="0.3" />
        <rect x="18" y="80" width="64" height="20" rx="10" fill={`url(#${id}-pk)`} />
        <rect x="164" y="40" width="68" height="60" rx="8" fill={`url(#${id}-pk)`} opacity="0.45" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={18 + i * 74} y="114" width="66" height="32" rx="6" fill="#ffffff" fillOpacity="0.08" />
        ))}
      </g>
      {/* speed gauge */}
      <g transform="translate(318 132)">
        <circle r="38" fill="#0A0E45" fillOpacity="0.85" stroke="#ffffff" strokeOpacity="0.2" />
        <path d="M-26 10 A28 28 0 1 1 26 10" fill="none" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="7" strokeLinecap="round" />
        <path d="M-26 10 A28 28 0 1 1 26 10" fill="none" stroke={`url(#${id}-pk)`} strokeWidth="7" strokeLinecap="round" strokeDasharray="120 200" />
        <text y="8" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" fontFamily="sans-serif">99</text>
      </g>
    </Frame>
  );
}

export function AppsVisual() {
  const id = "v-apps";
  const nodes: [number, number][] = [[300, 46], [340, 110], [290, 160], [220, 34]];
  return (
    <Frame id={id}>
      {/* connections */}
      {nodes.map(([x, y]) => (
        <line key={`${x}-${y}`} x1="170" y1="100" x2={x} y2={y} stroke={L} strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 5" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={`n-${x}`} transform={`translate(${x} ${y})`}>
          <rect x="-20" y="-14" width="40" height="28" rx="8" fill="#0A0E45" fillOpacity="0.85" stroke={i % 2 ? K : L} strokeOpacity="0.8" />
          <rect x="-11" y="-3" width="22" height="6" rx="3" fill="#fff" fillOpacity="0.55" />
        </g>
      ))}
      {/* phone */}
      <g transform="translate(110 18)">
        <rect width="92" height="166" rx="16" fill="#0A0E45" fillOpacity="0.9" stroke={`url(#${id}-pk)`} strokeWidth="3" />
        <rect x="34" y="8" width="24" height="5" rx="2.5" fill="#fff" fillOpacity="0.3" />
        <rect x="12" y="24" width="68" height="34" rx="8" fill={`url(#${id}-pk)`} opacity="0.85" />
        {[68, 92, 116].map((y) => (
          <g key={y}>
            <rect x="12" y={y} width="16" height="16" rx="5" fill="#ffffff" fillOpacity="0.15" />
            <rect x="34" y={y + 3} width="44" height="5" rx="2.5" fill="#fff" fillOpacity="0.4" />
            <rect x="34" y={y + 11} width="28" height="4" rx="2" fill="#fff" fillOpacity="0.2" />
          </g>
        ))}
        <rect x="12" y="142" width="68" height="14" rx="7" fill={K} fillOpacity="0.9" />
      </g>
    </Frame>
  );
}
