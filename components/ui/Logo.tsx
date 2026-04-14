export function Logo({ className, variant = 'default' }: { className?: string, variant?: 'default' | 'light' }) {
  const isLight = variant === 'light';
  const outerFrameFill = isLight ? "fill-white" : "fill-text-primary dark:fill-white";
  const innerBlockFill = isLight ? "fill-anchor" : "fill-white dark:fill-text-primary";
  const textFill = isLight ? "fill-white" : "fill-text-primary dark:fill-white";
  const subTextFill = isLight ? "fill-anchor-text-muted" : "fill-text-muted";

  return (
    <svg 
      className={className} 
      viewBox="0 0 320 72" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      role="img" 
      aria-label="CellTech logo"
    >
      <title>iRepair Celltech</title>

      {/* Icon */}
      <g transform="translate(8 8)">
          {/* Outer frame */}
          <rect x="0" y="0" width="56" height="56" rx="12" className={outerFrameFill} fillOpacity="0.1"/>
          <rect x="0" y="0" width="56" height="56" rx="12" stroke="currentColor" strokeWidth="3" className={textFill} />

          {/* Inner Chip */}
          <rect x="16" y="16" width="24" height="24" rx="6" className={outerFrameFill} />
          
          {/* Accent Core */}
          <circle cx="28" cy="28" r="4" fill="#D97706" />

          {/* Circuit Lines */}
          <path d="M28 0V16 M28 40V56 M0 28H16 M40 28H56" stroke="currentColor" strokeWidth="3" className={textFill} strokeLinecap="round"/>
          <path d="M14 0V16 M42 0V16 M14 40V56 M42 40V56 M0 14H16 M40 14H56 M0 42H16 M40 42H56" stroke="currentColor" strokeWidth="2" className={textFill} strokeLinecap="round" opacity="0.5"/>
      </g>

      {/* Wordmark */}
      <g transform="translate(80 0)">
          <text x="0" y="45"
              className={textFill}
              fontFamily="inherit"
              fontSize="30"
              fontWeight="700"
              letterSpacing="-0.02em">
              iRepair Celltech
          </text>
          <text x="2" y="61"
              className={subTextFill}
              fontFamily="inherit"
              fontSize="11"
              fontWeight="500"
              letterSpacing="0.18em">
              DISTRIBUTION • PARTS • REPAIR
          </text>
      </g>
    </svg>
  )
}
