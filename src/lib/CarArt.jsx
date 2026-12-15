import { useId, useState } from 'react';
const P = [
  { roof: 104, nose: 772, tail: 40, w: 46 }, { roof: 112, nose: 780, tail: 36, w: 47 },
  { roof: 100, nose: 768, tail: 44, w: 45 }, { roof: 92, nose: 784, tail: 34, w: 48 },
  { roof: 118, nose: 776, tail: 38, w: 46 }, { roof: 108, nose: 790, tail: 30, w: 44 },
];
/** Layered SVG illustration of a low-slung car. Replace with photography/3D when available. */
export default function CarArt({ src, eager, variant = 0, color = '#3a3b3f', glow = true, className = '', label = 'Vehicle illustration' }) {
  const id = useId().replace(/:/g, '');
  const [bad, setBad] = useState(false);
  const [ok, setOk] = useState(false);
  if (src && !bad) return <img className={'photo ' + className + (ok ? ' in' : '')} src={src} alt={label} loading={eager ? 'eager' : 'lazy'} decoding="async" onLoad={() => setOk(true)} onError={() => setBad(true)} />;
  const { roof, nose, tail, w } = P[variant % P.length];
  const body = `M${tail} 222 C${tail + 20} 200 ${tail + 90} 192 190 184 L300 ${roof + 22} C340 ${roof} 430 ${roof - 6} 490 ${roof + 8} L590 150 C670 160 ${nose - 30} 182 ${nose} 214 L${nose} 232 L${tail} 232 Z`;
  const glass = `M322 152 L350 ${roof + 28} C395 ${roof + 22} 440 ${roof + 22} 482 ${roof + 32} L548 152 Z`;
  return (
    <svg className={className} viewBox="0 0 820 300" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} /><stop offset=".55" stopColor="#141517" /><stop offset="1" stopColor="#050505" /></linearGradient>
        <linearGradient id={`r${id}`} x1="0" x2="1"><stop offset="0" stopColor="#e10620" stopOpacity="0" /><stop offset=".5" stopColor="#ff243a" /><stop offset="1" stopColor="#e10620" stopOpacity="0" /></linearGradient>
        <radialGradient id={`g${id}`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#e10620" stopOpacity=".55" /><stop offset="1" stopColor="#e10620" stopOpacity="0" /></radialGradient>
      </defs>
      {glow && <ellipse cx="410" cy="240" rx="380" ry="40" fill={`url(#g${id})`} />}
      <ellipse cx="410" cy="250" rx="360" ry="10" fill="#000" opacity=".7" />
      <path d={body} fill={`url(#b${id})`} />
      <path d={`M190 184 L300 ${roof + 22} C340 ${roof} 430 ${roof - 6} 490 ${roof + 8} L590 150 C670 160 ${nose - 30} 182 ${nose} 214`} fill="none" stroke={`url(#r${id})`} strokeWidth="2.5" />
      <path d={glass} fill="#08090a" opacity=".92" />
      <path d={`M${nose - 60} 206 L${nose - 8} 214`} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <path d={`M${tail + 4} 212 L${tail + 40} 208`} stroke="#ff243a" strokeWidth="4" strokeLinecap="round" />
      {[190, 620].map((x) => (
        <g key={x}>
          <circle cx={x} cy="228" r={w} fill="#0a0a0b" stroke="#2a2b2e" strokeWidth="3" />
          <circle cx={x} cy="228" r={w * 0.58} fill="none" stroke="#a9adb4" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx={x} cy="228" r="6" fill="#d5d7db" />
        </g>
      ))}
    </svg>
  );
}
