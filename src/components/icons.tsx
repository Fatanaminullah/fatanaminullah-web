type IconProps = { className?: string };

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Fatan's mark: a disc with his profile cut out, traced from the favicon.
 *  Fills with the current text colour. */
export function LogoMark({ className, size }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 768 720"
      width={size}
      height={size ? (size * 720) / 768 : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(0 720) scale(0.1 -0.1)" fill="currentColor">
        <path fillRule="evenodd" d="M3400 6084 c-403 -48 -786 -186 -1192 -430 -207 -124 -297 -193 -439 -334 -449 -446 -738 -1032 -789 -1600 -32 -367 -1 -638 114 -990 150 -459 418 -873 739 -1141 433 -362 801 -554 1262 -660 256 -58 334 -49 395 48 43 67 80 192 87 290 8 120 -15 163 -173 319 -195 193 -242 204 -442 111 -143 -68 -193 -81 -280 -75 -114 8 -192 64 -242 173 -34 73 -92 269 -115 385 -23 115 -41 157 -146 341 -132 232 -135 252 -42 414 98 172 106 248 46 423 -52 152 -51 215 4 382 92 279 113 420 74 506 -10 22 -46 81 -79 130 -87 128 -115 216 -115 359 0 203 99 365 261 425 98 37 393 51 738 35 134 -6 216 -4 375 10 188 16 212 16 309 2 425 -63 896 -382 1073 -726 103 -200 114 -292 65 -536 -33 -159 -35 -177 -48 -340 -15 -181 -26 -240 -76 -397 -54 -169 -64 -230 -64 -389 0 -205 23 -241 182 -285 121 -33 152 -58 193 -159 85 -212 98 -229 281 -353 65 -45 163 -122 217 -171 200 -184 279 -150 528 224 230 345 394 792 429 1170 69 750 -214 1500 -780 2065 -398 397 -1056 706 -1655 775 -161 19 -535 18 -695 -1z" />
      </g>
    </svg>
  );
}
