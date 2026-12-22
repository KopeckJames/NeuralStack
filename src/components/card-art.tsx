// Shared card style for the whole site: gradient edge, illustrated header,
// gradient icon badge and a lift on hover. Illustrations are inline SVG in
// the site palette, so they cost no image downloads.

import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import {
  Frame,
  ComplianceVisual,
  PaidMediaVisual,
  AiSearchVisual,
  DashboardVisual,
  WebsiteVisual,
  AppsVisual,
} from "@/components/service-visuals";

const P = "#9C27B0";
const K = "#E91E63";
const L = "#C77DFF";
const N = "#0A0E45";

type MotifProps = { id: string };

/* ---------- motifs ---------- */

function Magnifier({ x, y, r = 30 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={N} fillOpacity="0.55" stroke="#fff" strokeWidth="6" />
      <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 1.45} y2={y + r * 1.45} stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    </g>
  );
}

function Audit({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(110 28)">
        <rect width="130" height="150" rx="10" fill="#fff" fillOpacity="0.07" stroke="#fff" strokeOpacity="0.2" />
        {[26, 50, 74, 98, 122].map((y, i) => (
          <g key={y}>
            <rect x="16" y={y - 7} width="14" height="14" rx="3" fill={i < 3 ? K : "none"} stroke={K} strokeOpacity="0.8" />
            <rect x="40" y={y - 3} width={i % 2 ? 56 : 74} height="6" rx="3" fill="#fff" fillOpacity="0.25" />
          </g>
        ))}
      </g>
      <Magnifier x={262} y={96} r={34} />
      <circle cx={262} cy={96} r={22} fill={`url(#${id}-pk)`} opacity="0.35" />
    </Frame>
  );
}

function Documents({ id }: MotifProps) {
  return (
    <Frame id={id}>
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${120 + i * 22} ${36 - i * 8}) rotate(${i * 4})`}>
          <rect width="110" height="140" rx="10" fill={i === 0 ? "#1d1466" : N} fillOpacity="0.95" stroke="#fff" strokeOpacity={i === 0 ? 0.35 : 0.15} />
          {i === 0 &&
            [24, 40, 56, 72, 88].map((y) => (
              <rect key={y} x="16" y={y} width={y % 32 ? 78 : 58} height="6" rx="3" fill="#fff" fillOpacity="0.3" />
            ))}
          {i === 0 && <rect x="16" y="108" width="78" height="18" rx="9" fill={`url(#${id}-pk)`} />}
        </g>
      ))}
      <g transform="translate(290 60)">
        <circle r="30" fill={`url(#${id}-pk)`} />
        <path d="M0 14 V-12 M-11 -1 L0 -13 L11 -1" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}

function Qa({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(70 36)">
        <rect width="170" height="56" rx="16" fill="#fff" fillOpacity="0.1" stroke="#fff" strokeOpacity="0.25" />
        <path d="M24 56 L18 72 L40 56 Z" fill="#fff" fillOpacity="0.1" />
        <text x="22" y="37" fontSize="22" fontWeight="800" fill={L} fontFamily="sans-serif">?</text>
        <rect x="46" y="20" width="100" height="7" rx="3.5" fill="#fff" fillOpacity="0.4" />
        <rect x="46" y="32" width="70" height="7" rx="3.5" fill="#fff" fillOpacity="0.25" />
      </g>
      <g transform="translate(160 100)">
        <rect width="180" height="60" rx="16" fill={`url(#${id}-pk)`} opacity="0.9" />
        <path d="M156 60 L164 76 L140 60 Z" fill={K} />
        <path d="M18 30 L28 40 L46 20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="60" y="22" width="96" height="7" rx="3.5" fill="#fff" fillOpacity="0.85" />
        <rect x="60" y="34" width="66" height="7" rx="3.5" fill="#fff" fillOpacity="0.55" />
      </g>
    </Frame>
  );
}

function AiAudit({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(70 40)">
        <rect width="190" height="120" rx="14" fill={N} fillOpacity="0.6" stroke="#fff" strokeOpacity="0.2" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(16 ${18 + i * 34})`}>
            <circle cx="10" cy="10" r="10" fill={i === 0 ? K : "#fff"} fillOpacity={i === 0 ? 1 : 0.2} />
            <rect x="30" y="4" width={i === 0 ? 120 : 96} height="7" rx="3.5" fill="#fff" fillOpacity={i === 0 ? 0.8 : 0.3} />
            <rect x="30" y="15" width="60" height="5" rx="2.5" fill="#fff" fillOpacity="0.18" />
          </g>
        ))}
      </g>
      <Magnifier x={285} y={88} r={30} />
      <path d="M285 74 L289 84 L299 88 L289 92 L285 102 L281 92 L271 88 L281 84 Z" fill={L} />
    </Frame>
  );
}

function FaqPage({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(100 24)">
        <rect width="200" height="156" rx="12" fill={N} fillOpacity="0.6" stroke="#fff" strokeOpacity="0.2" />
        <rect x="18" y="18" width="120" height="12" rx="6" fill="#fff" fillOpacity="0.85" />
        {[46, 82, 118].map((y, i) => (
          <g key={y}>
            <rect x="18" y={y} width="164" height="26" rx="8" fill="#fff" fillOpacity={i === 0 ? 0.14 : 0.06} stroke={i === 0 ? K : "none"} strokeOpacity="0.8" />
            <text x="28" y={y + 18} fontSize="13" fontWeight="800" fill={i === 0 ? K : L} fontFamily="sans-serif">Q</text>
            <rect x="46" y={y + 10} width={i ? 90 : 110} height="6" rx="3" fill="#fff" fillOpacity="0.35" />
          </g>
        ))}
      </g>
      <g transform="translate(316 40)" fontFamily="monospace" fontSize="14" fontWeight="700" fill={L}>
        <text>{"{ }"}</text>
      </g>
    </Frame>
  );
}

function Listing({ id }: MotifProps) {
  return (
    <Frame id={id}>
      {/* map grid */}
      <g opacity="0.5">
        <path d="M40 150 Q140 110 200 140 T360 120" fill="none" stroke={L} strokeWidth="3" strokeOpacity="0.5" />
        <path d="M60 60 Q160 90 220 70 T370 80" fill="none" stroke="#fff" strokeWidth="2" strokeOpacity="0.2" />
      </g>
      <g transform="translate(200 40)">
        <path d="M0 110 C-10 90 -44 64 -44 34 A44 44 0 1 1 44 34 C44 64 10 90 0 110 Z" fill={`url(#${id}-pk)`} />
        <circle cx="0" cy="32" r="18" fill={N} fillOpacity="0.6" />
        <path d="M-8 32 L-2 38 L10 25" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <ellipse cx="200" cy="156" rx="40" ry="8" fill={K} opacity="0.3" />
      <g transform="translate(262 46)">
        <rect width="100" height="30" rx="15" fill={N} fillOpacity="0.8" stroke={K} strokeOpacity="0.7" />
        <text x="50" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="sans-serif">★ Verified</text>
      </g>
    </Frame>
  );
}

function Citations({ id }: MotifProps) {
  const pts: [number, number][] = [[200, 100], [100, 56], [96, 150], [300, 50], [312, 146], [200, 30]];
  return (
    <Frame id={id}>
      {pts.slice(1).map(([x, y]) => (
        <line key={`${x}-${y}`} x1="200" y1="100" x2={x} y2={y} stroke={L} strokeOpacity="0.6" strokeWidth="2.5" />
      ))}
      {pts.slice(1).map(([x, y], i) => (
        <g key={`n${x}`} transform={`translate(${x} ${y})`}>
          <rect x="-26" y="-15" width="52" height="30" rx="8" fill={N} fillOpacity="0.85" stroke={i % 2 ? K : L} strokeOpacity="0.8" />
          <rect x="-15" y="-6" width="30" height="5" rx="2.5" fill="#fff" fillOpacity="0.5" />
          <rect x="-15" y="3" width="20" height="4" rx="2" fill="#fff" fillOpacity="0.25" />
        </g>
      ))}
      <circle cx="200" cy="100" r="30" fill={`url(#${id}-pk)`} />
      <path d="M188 104 a8 8 0 0 1 0 -11 l6 -6 a8 8 0 0 1 11 11 M212 96 a8 8 0 0 1 0 11 l-6 6 a8 8 0 0 1 -11 -11" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </Frame>
  );
}

function Pharmacy({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(90 34)">
        <rect x="8" y="0" width="74" height="22" rx="6" fill="#fff" fillOpacity="0.85" />
        <rect x="0" y="24" width="90" height="120" rx="14" fill={`url(#${id}-pk)`} />
        <rect x="14" y="52" width="62" height="56" rx="8" fill="#fff" fillOpacity="0.9" />
        <path d="M45 62 V98 M27 80 H63" stroke={K} strokeWidth="9" strokeLinecap="round" />
      </g>
      <g transform="translate(206 120) rotate(-30)">
        <rect x="-30" y="-13" width="60" height="26" rx="13" fill="#fff" fillOpacity="0.9" />
        <rect x="0" y="-13" width="30" height="26" rx="0" fill={L} />
        <rect x="-30" y="-13" width="60" height="26" rx="13" fill="none" stroke="#fff" strokeWidth="2" />
      </g>
      <g transform="translate(250 50)">
        {[30, 48, 70, 96].map((h, i) => (
          <rect key={i} x={i * 24} y={100 - h} width="16" height={h} rx="4" fill={i === 3 ? K : "#fff"} fillOpacity={i === 3 ? 1 : 0.3} />
        ))}
      </g>
    </Frame>
  );
}

function MedicalGroup({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(150 34)">
        <rect width="100" height="140" rx="8" fill={N} fillOpacity="0.8" stroke="#fff" strokeOpacity="0.25" />
        <rect x="30" y="14" width="40" height="40" rx="8" fill={`url(#${id}-pk)`} />
        <path d="M50 22 V46 M38 34 H62" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        {[70, 96].map((y) =>
          [14, 44, 74].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="14" height="16" rx="3" fill="#fff" fillOpacity="0.25" />)
        )}
        <rect x="38" y="116" width="24" height="24" rx="3" fill={K} fillOpacity="0.8" />
      </g>
      {[[70, 70], [276, 56], [300, 130], [62, 140]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect width="56" height="34" rx="9" fill="#fff" fillOpacity="0.08" stroke={i % 2 ? K : L} strokeOpacity="0.7" />
          <circle cx="14" cy="17" r="6" fill={i % 2 ? K : L} />
          <rect x="26" y="14" width="22" height="6" rx="3" fill="#fff" fillOpacity="0.5" />
        </g>
      ))}
    </Frame>
  );
}

function Telehealth({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(80 28)">
        <rect width="200" height="140" rx="14" fill={N} fillOpacity="0.75" stroke="#fff" strokeOpacity="0.25" />
        <circle cx="100" cy="58" r="24" fill="#fff" fillOpacity="0.25" />
        <path d="M54 120 C58 92 142 92 146 120 Z" fill="#fff" fillOpacity="0.25" />
        <rect x="140" y="12" width="48" height="36" rx="6" fill={`url(#${id}-pk)`} opacity="0.8" />
        {[70, 100, 130].map((x, i) => (
          <circle key={x} cx={x} cy="128" r="8" fill={i === 1 ? K : "#fff"} fillOpacity={i === 1 ? 1 : 0.3} />
        ))}
      </g>
      <g transform="translate(296 60)">
        <path d="M30 0 L60 11 V35 C60 55 45 67 30 74 C15 67 0 55 0 35 V11 Z" fill={`url(#${id}-pk)`} />
        <path d="M18 37 L27 46 L43 28" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}

function Scale({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(130 40)">
        <rect width="140" height="130" rx="22" fill={`url(#${id}-pk)`} />
        <rect x="12" y="12" width="116" height="106" rx="16" fill={N} fillOpacity="0.55" />
        <path d="M34 58 A36 36 0 0 1 106 58" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="8" strokeLinecap="round" />
        <path d="M34 58 A36 36 0 0 1 86 26" fill="none" stroke={L} strokeWidth="8" strokeLinecap="round" />
        <line x1="70" y1="58" x2="88" y2="36" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="70" cy="58" r="5" fill="#fff" />
        <rect x="40" y="80" width="60" height="16" rx="8" fill="#fff" fillOpacity="0.2" />
      </g>
      <path d="M310 60 L310 120 M296 106 L310 120 L324 106" fill="none" stroke={L} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}

function Molecule({ id }: MotifProps) {
  const n: [number, number, number][] = [[200, 100, 22], [140, 60, 14], [140, 146, 14], [262, 58, 16], [272, 144, 12], [96, 102, 10], [326, 96, 10]];
  const e: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 6]];
  return (
    <Frame id={id}>
      {e.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke="#fff" strokeOpacity="0.35" strokeWidth="4" />
      ))}
      {n.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i === 0 ? `url(#${id}-pk)` : i % 2 ? L : K} stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
      ))}
    </Frame>
  );
}

function Droplet({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <path d="M200 26 C200 26 150 90 150 124 A50 50 0 0 0 250 124 C250 90 200 26 200 26 Z" fill={`url(#${id}-pk)`} />
      <path d="M178 120 A24 24 0 0 0 196 146" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="6" strokeLinecap="round" />
      {[[110, 70, 12], [300, 56, 14], [292, 150, 8], [118, 150, 7]].map(([x, y, s]) => (
        <path key={`${x}`} d={`M${x} ${y - s} L${x + s * 0.3} ${y - s * 0.3} L${x + s} ${y} L${x + s * 0.3} ${y + s * 0.3} L${x} ${y + s} L${x - s * 0.3} ${y + s * 0.3} L${x - s} ${y} L${x - s * 0.3} ${y - s * 0.3} Z`} fill={L} />
      ))}
    </Frame>
  );
}

function Spa({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(200 124)">
        {[-60, -30, 0, 30, 60].map((r, i) => (
          <path key={r} d="M0 0 C-22 -30 -18 -70 0 -86 C18 -70 22 -30 0 0 Z" transform={`rotate(${r})`} fill={i === 2 ? `url(#${id}-pk)` : i % 2 ? K : P} fillOpacity={i === 2 ? 1 : 0.6} />
        ))}
        <ellipse cx="0" cy="8" rx="80" ry="10" fill={L} opacity="0.25" />
      </g>
      {[[96, 50, 10], [312, 46, 12], [330, 120, 7]].map(([x, y, s]) => (
        <path key={`${x}`} d={`M${x} ${y - s} L${x + s * 0.3} ${y - s * 0.3} L${x + s} ${y} L${x + s * 0.3} ${y + s * 0.3} L${x} ${y + s} L${x - s * 0.3} ${y + s * 0.3} L${x - s} ${y} L${x - s * 0.3} ${y - s * 0.3} Z`} fill="#fff" fillOpacity="0.85" />
      ))}
    </Frame>
  );
}

function Pulse({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <polyline points="30,110 120,110 140,80 162,150 186,50 206,130 222,110 370,110" fill="none" stroke={`url(#${id}-pk)`} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      <g transform="translate(286 36)">
        <rect width="56" height="56" rx="14" fill={N} fillOpacity="0.8" stroke={K} strokeOpacity="0.8" />
        <path d="M28 14 V42 M14 28 H42" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

function Pen({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(80 40)">
        <rect width="170" height="120" rx="12" fill={N} fillOpacity="0.65" stroke="#fff" strokeOpacity="0.2" />
        <path d="M20 96 C50 40 90 110 120 56 S160 60 156 30" fill="none" stroke={`url(#${id}-pk)`} strokeWidth="6" strokeLinecap="round" />
      </g>
      <g transform="translate(270 40) rotate(35)">
        <rect x="-10" y="0" width="20" height="96" rx="4" fill={`url(#${id}-pk)`} />
        <path d="M-10 96 L0 120 L10 96 Z" fill="#fff" />
      </g>
      {[K, P, L].map((c, i) => (
        <circle key={c} cx={300 + i * 22} cy="164" r="9" fill={c} />
      ))}
    </Frame>
  );
}

function Rocket({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(200 104) rotate(40)">
        <path d="M0 -70 C22 -50 26 -10 18 30 H-18 C-26 -10 -22 -50 0 -70 Z" fill="#fff" fillOpacity="0.9" />
        <circle cx="0" cy="-22" r="11" fill={`url(#${id}-pk)`} />
        <path d="M-18 10 L-36 40 L-16 32 Z M18 10 L36 40 L16 32 Z" fill={K} />
        <path d="M-10 32 Q0 70 10 32 Z" fill={L} />
      </g>
      {[[90, 60], [120, 140], [310, 160], [330, 60], [70, 110]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 2.5 : 3.5} fill="#fff" fillOpacity="0.7" />
      ))}
    </Frame>
  );
}

function Report({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(120 24)">
        <rect width="160" height="156" rx="12" fill={N} fillOpacity="0.7" stroke="#fff" strokeOpacity="0.22" />
        <rect x="18" y="18" width="90" height="10" rx="5" fill="#fff" fillOpacity="0.85" />
        {[26, 44, 36, 62, 80].map((h, i) => (
          <rect key={i} x={22 + i * 24} y={118 - h} width="14" height={h} rx="3" fill={i === 4 ? K : L} fillOpacity={i === 4 ? 1 : 0.55} />
        ))}
        <line x1="18" y1="120" x2="142" y2="120" stroke="#fff" strokeOpacity="0.3" />
        <rect x="18" y="132" width="70" height="7" rx="3.5" fill="#fff" fillOpacity="0.3" />
      </g>
    </Frame>
  );
}

function Book({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(200 46)">
        <path d="M0 10 C-30 -4 -70 -4 -100 8 V118 C-70 106 -30 106 0 120 Z" fill={`url(#${id}-pk)`} />
        <path d="M0 10 C30 -4 70 -4 100 8 V118 C70 106 30 106 0 120 Z" fill="#fff" fillOpacity="0.85" />
        {[30, 48, 66, 84].map((y) => (
          <rect key={y} x="18" y={y} width="62" height="6" rx="3" fill={P} fillOpacity="0.45" />
        ))}
        <line x1="0" y1="10" x2="0" y2="120" stroke={N} strokeOpacity="0.4" strokeWidth="3" />
      </g>
    </Frame>
  );
}

function Lock({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(150 30)">
        <path d="M24 60 V40 A26 26 0 0 1 76 40 V60" fill="none" stroke="#fff" strokeWidth="12" strokeOpacity="0.85" />
        <rect x="0" y="58" width="100" height="90" rx="16" fill={`url(#${id}-pk)`} />
        <circle cx="50" cy="96" r="10" fill={N} />
        <rect x="46" y="100" width="8" height="22" rx="4" fill={N} />
      </g>
      <g fontFamily="monospace" fontSize="12" fill={L} fillOpacity="0.7">
        <text x="50" y="70">0101</text>
        <text x="300" y="60">PHI</text>
        <text x="300" y="150">1100</text>
        <text x="60" y="150">0011</text>
      </g>
    </Frame>
  );
}

function Photos({ id }: MotifProps) {
  return (
    <Frame id={id}>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${84 + i * 124} 36)`}>
          <rect width="108" height="128" rx="10" fill={N} fillOpacity="0.75" stroke={i ? K : "#fff"} strokeOpacity={i ? 0.9 : 0.3} strokeWidth={i ? 2.5 : 1} />
          <circle cx="54" cy="52" r="22" fill="#fff" fillOpacity={i ? 0.45 : 0.2} />
          <path d="M20 110 C24 82 84 82 88 110 Z" fill="#fff" fillOpacity={i ? 0.45 : 0.2} />
          <rect x="28" y="-12" width="52" height="20" rx="10" fill={i ? K : "#fff"} fillOpacity={i ? 1 : 0.2} />
        </g>
      ))}
    </Frame>
  );
}

function Alert({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(130 36)">
        <path d="M50 0 L100 90 H0 Z" fill="#fff" fillOpacity="0.15" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinejoin="round" />
        <rect x="45" y="30" width="10" height="32" rx="5" fill="#fff" fillOpacity="0.8" />
        <circle cx="50" cy="74" r="5" fill="#fff" fillOpacity="0.8" />
      </g>
      <path d="M244 84 H276 M266 74 L278 84 L266 94" fill="none" stroke={L} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(290 44)">
        <path d="M35 0 L70 13 V42 C70 66 52 80 35 88 C18 80 0 66 0 42 V13 Z" fill={`url(#${id}-pk)`} />
        <path d="M20 44 L31 55 L50 33" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}

function Megaphone({ id }: MotifProps) {
  return (
    <Frame id={id}>
      <g transform="translate(120 50)">
        <path d="M0 34 H30 L110 0 V110 L30 76 H0 Z" fill={`url(#${id}-pk)`} />
        <rect x="16" y="76" width="22" height="34" rx="6" fill="#fff" fillOpacity="0.7" />
      </g>
      {[30, 50, 70].map((r, i) => (
        <path key={r} d={`M${250 + i * 2} ${105 - r} A${r} ${r} 0 0 1 ${250 + i * 2} ${105 + r}`} fill="none" stroke={L} strokeOpacity={0.9 - i * 0.25} strokeWidth="5" strokeLinecap="round" />
      ))}
    </Frame>
  );
}

const motifs = {
  compliance: ComplianceVisual,
  "paid-media": PaidMediaVisual,
  "ai-search": AiSearchVisual,
  dashboard: DashboardVisual,
  website: WebsiteVisual,
  apps: AppsVisual,
  audit: Audit,
  documents: Documents,
  qa: Qa,
  "ai-audit": AiAudit,
  "faq-page": FaqPage,
  listing: Listing,
  citations: Citations,
  pharmacy: Pharmacy,
  "medical-group": MedicalGroup,
  telehealth: Telehealth,
  scale: Scale,
  molecule: Molecule,
  droplet: Droplet,
  spa: Spa,
  pulse: Pulse,
  pen: Pen,
  rocket: Rocket,
  report: Report,
  book: Book,
  lock: Lock,
  photos: Photos,
  alert: Alert,
  megaphone: Megaphone,
} as const;

export type Motif = keyof typeof motifs;

export function CardArt({ motif, uid }: { motif: Motif; uid: string }) {
  const M = motifs[motif] as ComponentType<{ id?: string }>;
  // the six service visuals use fixed ids; the rest take a unique id
  return <M id={`ca-${uid}`} />;
}

/* ---------- card shell ---------- */

type ArtCardProps = {
  motif?: Motif;
  uid?: string;
  icon?: ComponentType<{ className?: string }>;
  href?: string;
  id?: string;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
};

export function ArtCard({ motif, uid, icon: Icon, href, id, className = "", bodyClassName = "", children }: ArtCardProps) {
  const inner = (
    <div className="h-full rounded-2xl overflow-hidden bg-[#0B0F47]/90 backdrop-blur-sm flex flex-col">
      {motif && (
        <div className="relative aspect-[2/1] overflow-hidden">
          <div className="absolute inset-0 transition-transform duration-500 group-hover/card:scale-105">
            <CardArt motif={motif} uid={uid ?? motif} />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0F47] to-transparent" />
        </div>
      )}
      <div className={`relative px-6 pb-7 flex-grow flex flex-col ${motif ? (Icon ? "-mt-7" : "pt-2") : "pt-7"} ${bodyClassName}`}>
        {Icon && (
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 shadow-lg shadow-secondary/30 ring-4 ring-[#0B0F47] shrink-0">
            <Icon className="w-6 h-6 text-white" />
          </div>
        )}
        {children}
      </div>
    </div>
  );
  const shell = `group/card block h-full rounded-2xl p-px bg-gradient-to-br from-primary/40 via-white/5 to-secondary/40 hover:from-primary hover:to-secondary transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(233,30,99,0.55)] ${className}`;
  return href ? (
    <Link id={id} href={href} className={shell}>
      {inner}
    </Link>
  ) : (
    <div id={id} className={shell}>
      {inner}
    </div>
  );
}
