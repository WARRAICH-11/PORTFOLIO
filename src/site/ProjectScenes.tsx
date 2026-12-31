// Both illustrations use the same 8:5 frame as the other project covers.
export function NavigatorMap() {
  const route = 'M-25 401 C52 411 77 294 124 324 S176 469 303 429 S442 361 520 385 S713 399 676 285 S584 147 631 103 S751 158 827 9'
  return (
    <svg className="art-bg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <radialGradient id="contour-ink">
          <stop stopColor="#cab1ff" stopOpacity=".65" />
          <stop offset="1" stopColor="#af92ff" stopOpacity=".08" />
        </radialGradient>
        <radialGradient id="map-shade">
          <stop stopColor="#211040" stopOpacity=".85" />
          <stop offset="1" stopColor="#211040" stopOpacity="0" />
        </radialGradient>
        <path id="terrain" d="M-206 -33C-188 -131 -91 -74 -49 -132S91 -188 115 -93S238 10 172 95S21 132 -63 92S-242 65 -206 -33Z" />
        <g id="contours" stroke="url(#contour-ink)">
          {Array.from({ length: 30 }, (_, i) => (
            <use key={i} href="#terrain" transform={`rotate(${i * 1.5}) scale(${(i + 2) / 14})`} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        <pattern id="map-points" width="45" height="45" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#eadfff" opacity=".45" />
        </pattern>
        <path id="trail" d={route} pathLength="100" />
      </defs>
      <rect width="800" height="500" fill="url(#map-points)" />
      <use href="#contours" transform="translate(115 42) rotate(23)" />
      <use href="#contours" transform="translate(732 389) rotate(-45)" />
      <use href="#contours" transform="translate(251 530) scale(.62)" />
      <ellipse cx="400" cy="250" rx="396" ry="145" fill="url(#map-shade)" />
      <use href="#trail" stroke="#dbff94" strokeWidth="2.3" strokeDasharray=".36 .48" opacity=".63" />
      <use href="#trail" className="map-trace" stroke="#e3ff9b" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.8 99.2" />
      {[[124,324],[303,429],[520,385],[676,285],[631,103]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="13" stroke="#d8ff8b" opacity=".6" />
          <circle r="6" fill="#d8ff8b" />
        </g>
      ))}
    </svg>
  )
}

export function SolarLandscape() {
  return (
    <svg className="art-bg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="dawn" x2="0" y2="1">
          <stop stopColor="#799eae" />
          <stop offset=".33" stopColor="#ffddae" />
          <stop offset=".69" stopColor="#ff9246" />
        </linearGradient>
        <radialGradient id="sunlight">
          <stop stopColor="#fffec2" />
          <stop offset="1" stopColor="#ffce57" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glass" x2=".2" y2="1">
          <stop stopColor="#385976" />
          <stop offset="1" stopColor="#061534" />
        </linearGradient>
        <linearGradient id="reflected-sun">
          <stop stopColor="#efab7d" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff5c8" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffaa69" stopOpacity="0" />
        </linearGradient>
        <pattern id="cells" width="146" height="60" patternUnits="userSpaceOnUse" patternTransform="skewX(-32)">
          <path d="M0 0H146V60H0Z" fill="none" stroke="#a3bdd0" strokeWidth="2.5" />
          <path d="M0 20H146M0 40H146M24 0V60M48 0V60M73 0V60M97 0V60M121 0V60" fill="none" stroke="#8cb7cd" strokeWidth=".75" />
        </pattern>
        <g id="solar-array">
          <rect width="1100" height="120" fill="url(#glass)" />
          <rect className="panel-glint" x="615" width="262" height="120" fill="url(#reflected-sun)" />
          <rect width="1100" height="120" fill="url(#cells)" />
          <path d="M0 0H1100" stroke="#ffe0bc" strokeWidth="4" />
          <path d="M0 120H1100" stroke="#071430" strokeWidth="14" />
        </g>
      </defs>
      <path fill="url(#dawn)" d="M0 0H800V500H0Z" />
      <g className="solar-disc">
        <circle fill="url(#sunlight)" cx="608" cy="130" r="205" />
        <circle fill="#fffad6" cx="608" cy="130" r="61" />
      </g>
      <path fill="#b4604c" opacity=".58" d="M0 336 89 302 126 320 214 309 335 345 470 319 574 298 640 316 751 274 800 289V500H0Z" />
      <path fill="#523c4a" d="M0 308 68 326 130 315 232 340 344 332 459 361 650 316 720 323 800 301V500H0Z" />
      <use href="#solar-array" transform="translate(-60 344) skewY(-2) scale(.9 .38)" />
      <use href="#solar-array" transform="translate(-117 391) skewY(-2) scale(1 .59)" />
      <use href="#solar-array" transform="translate(-187 464) skewY(-2) scale(1.22 .86)" />
    </svg>
  )
}
