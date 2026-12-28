export default function Jellyfish() {
  return (
    <svg
      className="jellyfish"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 8 120 154"
      role="img"
      aria-label="Bioluminescent obsidian jellyfish"
    >
      <defs>
        <filter id="s-gl" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="s-bl">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id="s-so" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <radialGradient id="s-be" cx="45%" cy="28%" r="80%">
          <stop offset="0" stopColor="#9ca3af" stopOpacity=".95" />
          <stop offset=".28" stopColor="#2f2a2a" stopOpacity=".9" />
          <stop offset=".62" stopColor="#0d0b0b" stopOpacity=".8" />
          <stop offset="1" stopColor="#991b1b" stopOpacity=".35" />
        </radialGradient>
        <radialGradient id="s-co">
          <stop offset="0" stopColor="#991b1b" stopOpacity=".55" />
          <stop offset="1" stopColor="#991b1b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s-te" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f87171" />
          <stop offset=".6" stopColor="#991b1b" stopOpacity=".75" />
          <stop offset="1" stopColor="#991b1b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="s-ar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f87171" stopOpacity=".5" />
          <stop offset="1" stopColor="#991b1b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="jellyfish-inner">
        <g
          filter="url(#s-bl)"
          opacity=".45"
          fill="none"
          stroke="#991b1b"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M36 62 C30 86 46 100 36 124 C32 134 40 140 36 148" />
          <path d="M84 62 C90 86 74 100 84 124 C88 134 80 140 84 148" />
        </g>
        <g fill="url(#s-ar)">
          <path d="M52 60 C46 78 58 88 50 106 C48 112 54 118 52 124 C58 112 60 100 58 88 C56 76 60 68 58 60Z" />
          <path d="M68 60 C74 78 62 88 70 106 C72 112 66 118 68 124 C62 112 60 100 62 88 C64 76 60 68 62 60Z" />
        </g>
        <g
          filter="url(#s-gl)"
          fill="none"
          stroke="url(#s-te)"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M24 60 C18 84 34 96 26 118 C22 130 30 136 26 146" />
          <path d="M42 63 C38 88 52 98 44 122 C40 134 48 140 45 148" />
          <path d="M78 63 C82 88 68 98 76 122 C80 134 72 140 75 148" />
          <path d="M96 60 C102 84 86 96 94 118 C98 130 90 136 94 146" />
        </g>
        <ellipse cx="60" cy="58" rx="44" ry="9" fill="#000" opacity=".8" />
        <path
          d="M14 58 C14 14 106 14 106 58 Q96 52 86 60 Q73 52 60 60 Q47 52 34 60 Q24 52 14 58Z"
          fill="url(#s-be)"
        />
        <g fill="none" stroke="#f87171" strokeWidth=".7" opacity=".3">
          <path d="M60 18 V58 M60 18 Q40 30 30 56 M60 18 Q80 30 90 56 M60 18 Q26 26 18 52 M60 18 Q94 26 102 52" />
        </g>
        <ellipse
          cx="60"
          cy="44"
          rx="26"
          ry="12"
          fill="url(#s-co)"
          filter="url(#s-so)"
        />
        <path
          d="M24 40 Q32 22 52 19"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".7"
        />
        <ellipse
          cx="38"
          cy="27"
          rx="7"
          ry="3"
          fill="#fff"
          opacity=".5"
          transform="rotate(-30 38 27)"
        />
        <path
          d="M14 58 Q24 52 34 60 Q47 52 60 60 Q73 52 86 60 Q96 52 106 58"
          fill="none"
          stroke="#f87171"
          strokeWidth="1.8"
          filter="url(#s-gl)"
        />
        <g fill="#f87171" filter="url(#s-gl)">
          <circle cx="18" cy="56" r="1.4" />
          <circle cx="30" cy="57" r="1.4" />
          <circle cx="45" cy="57" r="1.4" />
          <circle cx="60" cy="59" r="1.4" />
          <circle cx="75" cy="57" r="1.4" />
          <circle cx="90" cy="57" r="1.4" />
          <circle cx="102" cy="56" r="1.4" />
        </g>
      </g>
    </svg>
  );
}
