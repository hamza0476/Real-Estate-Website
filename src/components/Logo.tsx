export default function Logo({ className = "", size = "default" }: { className?: string; size?: "small" | "default" | "large" }) {
  const dims = size === "small" ? 48 : size === "large" ? 200 : 56;

  return (
    <svg
      viewBox="0 0 400 400"
      width={dims}
      height={dims}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4a853" />
          <stop offset="50%" stopColor="#f0d48a" />
          <stop offset="100%" stopColor="#b8923f" />
        </linearGradient>
        <linearGradient id="darkGreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a3a2a" />
          <stop offset="100%" stopColor="#0d1f15" />
        </linearGradient>
        <linearGradient id="goldShine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f5e6b8" />
          <stop offset="40%" stopColor="#d4a853" />
          <stop offset="100%" stopColor="#a07830" />
        </linearGradient>
        <clipPath id="circleClip">
          <circle cx="200" cy="200" r="185" />
        </clipPath>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Outer circle - dark green background */}
      <circle cx="200" cy="200" r="195" fill="url(#darkGreenGrad)" />

      {/* Gold border ring */}
      <circle cx="200" cy="200" r="188" fill="none" stroke="url(#goldGrad)" strokeWidth="4" />
      <circle cx="200" cy="200" r="180" fill="none" stroke="url(#goldGrad)" strokeWidth="1.5" opacity="0.5" />

      {/* Inner content clipped to circle */}
      <g clipPath="url(#circleClip)">
        {/* Subtle city skyline silhouette */}
        <g opacity="0.08" fill="#d4a853">
          <rect x="50" y="120" width="18" height="180" rx="2" />
          <rect x="75" y="90" width="14" height="210" rx="2" />
          <rect x="96" y="140" width="20" height="160" rx="2" />
          <rect x="125" y="70" width="16" height="230" rx="2" />
          <rect x="150" y="110" width="22" height="190" rx="2" />
          <rect x="230" y="100" width="18" height="200" rx="2" />
          <rect x="255" y="130" width="14" height="170" rx="2" />
          <rect x="278" y="80" width="20" height="220" rx="2" />
          <rect x="305" y="120" width="16" height="180" rx="2" />
          <rect x="330" y="100" width="22" height="200" rx="2" />
        </g>

        {/* Decorative gold arc at top */}
        <path d="M80 200 Q200 40 320 200" fill="none" stroke="url(#goldGrad)" strokeWidth="2" opacity="0.4" />

        {/* EHN Monogram with house/roof */}
        <g transform="translate(200, 145)" filter="url(#shadow)">
          {/* Roof / House shape - gold */}
          <path d="M0 -55 L65 5 L65 25 L-65 25 L-65 5 Z" fill="url(#goldShine)" opacity="0.95" />

          {/* Chimney right */}
          <rect x="40" y="-40" width="12" height="25" fill="url(#goldShine)" opacity="0.8" />

          {/* Window in house */}
          <rect x="-8" y="-5" width="16" height="16" rx="1" fill="#1a3a2a" stroke="url(#goldGrad)" strokeWidth="1" />
          <line x1="0" y1="-5" x2="0" y2="11" stroke="url(#goldGrad)" strokeWidth="0.8" />
          <line x1="-8" y1="3" x2="8" y2="3" stroke="url(#goldGrad)" strokeWidth="0.8" />

          {/* E letter */}
          <text x="-52" y="55" fontFamily="Georgia, 'Times New Roman', serif" fontSize="72" fontWeight="bold" fill="url(#goldGrad)" textAnchor="middle">E</text>

          {/* H letter */}
          <text x="0" y="55" fontFamily="Georgia, 'Times New Roman', serif" fontSize="72" fontWeight="bold" fill="url(#goldGrad)" textAnchor="middle">H</text>

          {/* N letter */}
          <text x="52" y="55" fontFamily="Georgia, 'Times New Roman', serif" fontSize="72" fontWeight="bold" fill="url(#goldGrad)" textAnchor="middle">N</text>
        </g>

        {/* ELITE text */}
        <text x="200" y="245" fontFamily="Georgia, 'Times New Roman', serif" fontSize="30" fontWeight="bold" fill="url(#goldGrad)" textAnchor="middle" letterSpacing="8">
          ELITE
        </text>

        {/* HORIZON text */}
        <text x="200" y="278" fontFamily="Georgia, 'Times New Roman', serif" fontSize="26" fill="url(#goldGrad)" textAnchor="middle" letterSpacing="6">
          HORIZON
        </text>

        {/* NEXUS with lines */}
        <line x1="110" y1="295" x2="160" y2="295" stroke="url(#goldGrad)" strokeWidth="1" opacity="0.6" />
        <text x="200" y="303" fontFamily="Georgia, 'Times New Roman', serif" fontSize="20" fill="url(#goldGrad)" textAnchor="middle" letterSpacing="10" opacity="0.9">
          NEXUS
        </text>
        <line x1="240" y1="295" x2="290" y2="295" stroke="url(#goldGrad)" strokeWidth="1" opacity="0.6" />

        {/* Tagline */}
        <text x="200" y="328" fontFamily="system-ui, -apple-system, sans-serif" fontSize="9" fill="#d4a853" textAnchor="middle" letterSpacing="2.5" opacity="0.8">
          BUILDING CONNECTIONS, CREATING LEGACIES.
        </text>
      </g>
    </svg>
  );
}
