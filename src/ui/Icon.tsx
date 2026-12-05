/** TradeMigo line icons used by the free tools (24px grid, stroke 2). */
const icons = {
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  shield: ["M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z", "M8.8 12.2l2.3 2.3 4.3-4.6"],
  pound: ["M16 7.2a3.5 3.5 0 00-6.5 1.8V19", "M7 13.5h6.5", "M6.5 19H17"],
  chevron: ["M9.5 5.5L16 12l-6.5 6.5"],
  close: ["M6 6l12 12", "M18 6L6 18"],
  plus: ["M12 5v14", "M5 12h14"],
  info: ["c12,12,8.5", "M12 11v5", "M12 8h.01"],
  alert: ["M12 4l9 16H3z", "M12 10v4", "M12 17h.01"],
  lock: ["M6 11h12v9H6z", "M8.5 11V8a3.5 3.5 0 017 0v3"],
  receipt: ["M6 3.5h12v17l-3-2-3 2-3-2-3 2z", "M9 8.5h6", "M9 12.5h6"],
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  book: ["M12 6.5c-1.8-1.3-4.3-2-7.5-2v13c3.2 0 5.7.7 7.5 2 1.8-1.3 4.3-2 7.5-2v-13c-3.2 0-5.7.7-7.5 2z", "M12 6.5v13"],
  github: ["M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"],
} as const;

export type IconName = keyof typeof icons;

/** Decorative unless `label` is given. */
export function Icon({ name, size = 20, label, className }: { name: IconName; size?: number; label?: string; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden={label ? undefined : true} role={label ? "img" : undefined} aria-label={label} focusable="false">
      {icons[name].map((d, i) => {
        if (d.startsWith("c")) {
          const [cx, cy, r] = d.slice(1).split(",");
          return <circle key={i} cx={cx} cy={cy} r={r} />;
        }
        return <path key={i} d={d} />;
      })}
    </svg>
  );
}

/** The TradeMigo mark: two people meeting to form an "M" (navy homeowner, red trade). */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size * (234 / 244)} viewBox="-6 -6 244 234" aria-hidden="true" focusable="false">
      <g strokeLinejoin="round" strokeWidth={8}>
        <circle cx="40" cy="31" r="27" fill="var(--logo-navy)" />
        <polygon points="6,88 30,76 110,140 110,172 58,132 58,210 46,220 8,200" fill="var(--logo-navy)" stroke="var(--logo-navy)" />
        <circle cx="196" cy="28" r="27" fill="var(--logo-red)" />
        <polygon points="204,76 228,88 228,200 190,220 178,210 178,132 126,172 126,140" fill="var(--logo-red)" stroke="var(--logo-red)" />
      </g>
    </svg>
  );
}

/** Full logo: mark + "Trade" (navy) "Migo" (red). */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <span className="logo" style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.3) }} role="img" aria-label="TradeMigo">
      <LogoMark size={size} />
      <span aria-hidden="true" style={{ fontWeight: 800, letterSpacing: "-0.035em", fontSize: Math.round(size * 0.78), lineHeight: 1, color: "var(--logo-navy)" }}>
        Trade<span style={{ color: "var(--logo-red)" }}>Migo</span>
      </span>
    </span>
  );
}
