export default function JournalCover({ theme = 'computing', title, className = 'h-24 w-24' }) {
  const showTitle = Boolean(title);

  if (theme === 'earth') {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-[#CFE0EE] ${className}`}>
        <svg viewBox="0 0 160 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="160" height="160" fill="#D5E3EF" />
          <circle cx="116" cy="54" r="17" fill="#FDE9B6" />
          <path d="M0 95 Q36 74 70 92 T160 80 L160 160 L0 160 Z" fill="#8FB0C9" />
          <path d="M0 112 Q45 86 92 110 T160 98 L160 160 L0 160 Z" fill="#5D84A1" />
          <path d="M0 128 Q50 108 100 126 T160 118 L160 160 L0 160 Z" fill="#2A4D6B" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M0 ${132 + i * 6} Q80 ${118 + i * 5} 160 ${136 + i * 4}`}
              fill="none"
              stroke="#9FC0D8"
              strokeWidth="0.9"
              opacity="0.55"
            />
          ))}
        </svg>
        {showTitle && (
          <div className="absolute left-2.5 top-2.5 right-2.5 text-[11px] font-bold leading-tight text-white drop-shadow">
            {title}
          </div>
        )}
      </div>
    );
  }

  if (theme === 'molecular') {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-[#F4D9C4] ${className}`}>
        <svg viewBox="0 0 160 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="160" height="160" fill="#F4D8C1" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse
              key={`a-${i}`}
              cx="52"
              cy="64"
              rx={16 + i * 7}
              ry={10 + i * 5}
              transform={`rotate(${-18 + i * 4} 52 64)`}
              fill="none"
              stroke="#9A4223"
              strokeWidth="1.2"
              opacity="0.7"
            />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse
              key={`b-${i}`}
              cx="110"
              cy="108"
              rx={12 + i * 7}
              ry={8 + i * 5}
              transform={`rotate(${24 - i * 3} 110 108)`}
              fill="none"
              stroke="#7A2D15"
              strokeWidth="1.2"
              opacity="0.7"
            />
          ))}
        </svg>
        {showTitle && (
          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#6B2611]/90 to-transparent px-2.5 py-2 text-[11px] font-bold leading-tight text-white">
            {title}
          </div>
        )}
      </div>
    );
  }

  if (theme === 'physics') {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-[#1D1552] ${className}`}>
        <svg viewBox="0 0 160 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="160" height="160" fill="#1C144E" />
          {Array.from({ length: 18 }).map((_, i) => (
            <ellipse
              key={i}
              cx="80"
              cy="80"
              rx="64"
              ry="26"
              transform={`rotate(${i * 10} 80 80)`}
              fill="none"
              stroke="#9AA4F8"
              strokeWidth="0.85"
              opacity="0.55"
            />
          ))}
          <circle cx="80" cy="80" r="10" fill="#F8C76A" />
        </svg>
        {showTitle && (
          <div className="absolute left-2.5 top-2.5 right-2.5 text-[11px] font-bold leading-tight text-white">
            {title}
          </div>
        )}
      </div>
    );
  }

  // computing
  return (
    <div className={`relative overflow-hidden rounded-xl bg-[#0D383A] ${className}`}>
      <svg viewBox="0 0 160 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <rect width="160" height="160" fill="#0B3336" />
        <path
          d="M0 128 C35 60, 72 95, 118 42 C135 24, 148 16, 160 12 L160 160 L0 160 Z"
          fill="#155753"
          opacity="0.55"
        />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M-10 ${36 + i * 7} Q60 ${126 - i * 8} 170 ${46 + i * 6}`}
            fill="none"
            stroke={i % 2 === 0 ? '#79E09E' : '#F4D87C'}
            strokeWidth="1.2"
            opacity="0.65"
          />
        ))}
        <circle cx="48" cy="86" r="4" fill="#F9E08B" />
      </svg>
      {showTitle && (
        <div className="absolute left-2.5 top-2.5 right-2.5 text-[11px] font-bold leading-tight text-white">
          {title}
        </div>
      )}
    </div>
  );
}
