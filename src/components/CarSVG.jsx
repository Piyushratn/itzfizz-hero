// CarSVG.jsx
// This file contains ONLY the car illustration
// Separated so HeroSection.jsx stays clean and readable

export default function CarSVG() {
  return (
    <svg
      viewBox="0 0 480 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="bg" x1="240" y1="0" x2="240" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#222" />
          <stop offset="50%"  stopColor="#333" />
          <stop offset="100%" stopColor="#111" />
        </linearGradient>

        <linearGradient id="aG" x1="0" y1="0" x2="480" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#e8ff47" stopOpacity="0" />
          <stop offset="50%"  stopColor="#e8ff47" />
          <stop offset="100%" stopColor="#e8ff47" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor="#4a5568" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1a202c" stopOpacity="0.95" />
        </linearGradient>

        <filter id="gl">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Drop shadow */}
      <ellipse cx="240" cy="460" rx="200" ry="430" fill="rgba(0,0,0,0.5)" transform="translate(8,12)" />

      {/* Rear bumper */}
      <path d="M155 820 Q240 860 325 820 L340 780 Q240 810 140 780Z" fill="#1c1c1c" stroke="#333" strokeWidth="1" />

      {/* Tail lights */}
      <rect x="130" y="775" width="65" height="14" rx="3" fill="#ff4747" opacity="0.9" filter="url(#gl)" />
      <rect x="285" y="775" width="65" height="14" rx="3" fill="#ff4747" opacity="0.9" filter="url(#gl)" />

      {/* Main body */}
      <path
        d="M155 820 Q100 780 90 650 L72 520 Q65 420 75 340 Q85 250 105 200 Q125 150 155 120 Q190 95 240 88 Q290 95 325 120 Q355 150 375 200 Q395 250 405 340 Q415 420 408 520 L390 650 Q380 780 325 820 Q240 850 155 820Z"
        fill="url(#bg)" stroke="#3a3a3a" strokeWidth="1.5"
      />

      {/* Accent stripe */}
      <path
        d="M170 800 Q170 600 175 400 Q178 300 190 200 Q200 160 240 145 Q280 160 290 200 Q302 300 305 400 Q310 600 310 800"
        stroke="url(#aG)" strokeWidth="1.5" fill="none" opacity="0.4"
      />

      {/* Wheels — all 4 */}
      {[[85,690],[395,690],[80,245],[400,245]].map(([cx, cy], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="52" ry="28" fill="#111" stroke="#555" strokeWidth="2" />
          <ellipse cx={cx} cy={cy} rx="38" ry="20" fill="#1a1a1a" stroke="#666" strokeWidth="1.5" />
          <line x1={cx} y1={cy-18} x2={cx} y2={cy+18} stroke="#888" strokeWidth="2.5" />
          <line x1={cx-18} y1={cy-10} x2={cx+18} y2={cy+10} stroke="#888" strokeWidth="2.5" />
          <line x1={cx-18} y1={cy+10} x2={cx+18} y2={cy-10} stroke="#888" strokeWidth="2.5" />
          <ellipse cx={cx} cy={cy} rx="8" ry="5" fill="#e8ff47" />
        </g>
      ))}

      {/* Rear windshield */}
      <path d="M175 760 Q240 790 305 760 L300 710 Q240 740 180 710Z" fill="url(#gG)" opacity="0.85" />

      {/* Cabin / cockpit */}
      <path
        d="M175 700 Q180 590 182 500 Q185 430 190 380 Q220 360 240 358 Q260 360 290 380 Q295 430 298 500 Q300 590 305 700 Q240 730 175 700Z"
        fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="1"
      />

      {/* Front windshield */}
      <path d="M183 395 Q240 372 297 395 L300 360 Q240 340 180 360Z" fill="url(#gG)" opacity="0.8" />

      {/* Steering wheel */}
      <ellipse cx="240" cy="468" rx="22" ry="13" fill="none" stroke="#555" strokeWidth="3.5" />
      <line x1="218" y1="468" x2="262" y2="468" stroke="#555" strokeWidth="2" />
      <line x1="240" y1="455" x2="240" y2="481" stroke="#555" strokeWidth="2" />
      <ellipse cx="240" cy="468" rx="5" ry="3" fill="#333" stroke="#e8ff47" strokeWidth="1" />

      {/* Headlights */}
      <path d="M135 140 Q155 120 190 128 L192 148 Q160 142 138 158Z" fill="#d4e8ff" opacity="0.7" filter="url(#gl)" />
      <path d="M345 140 Q325 120 290 128 L288 148 Q320 142 342 158Z" fill="#d4e8ff" opacity="0.7" filter="url(#gl)" />

      {/* ITZFIZZ badge */}
      <text x="240" y="796" fill="#e8ff47" fontSize="9" fontFamily="monospace" letterSpacing="3" textAnchor="middle" opacity="0.7">
        ITZFIZZ
      </text>

      {/* Exhaust pipes */}
      <ellipse cx="185" cy="842" rx="10" ry="5" fill="#1a1a1a" stroke="#555" strokeWidth="1.5" />
      <ellipse cx="295" cy="842" rx="10" ry="5" fill="#1a1a1a" stroke="#555" strokeWidth="1.5" />
      <ellipse cx="185" cy="842" rx="5" ry="2.5" fill="#e8ff47" opacity="0.3" filter="url(#gl)" />
      <ellipse cx="295" cy="842" rx="5" ry="2.5" fill="#e8ff47" opacity="0.3" filter="url(#gl)" />
    </svg>
  )
}
