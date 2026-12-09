import Link from "next/link";
import type { ReactNode } from "react";

/* Text that flips like a cube face on hover (nav links, white buttons). */
export function Flip({ children, className = "mono" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`flip ${className}`}>
      <span className="flip__face flip__face--front">{children}</span>
      <span className="flip__face flip__face--back" aria-hidden>
        {children}
      </span>
    </span>
  );
}

export function WhiteButton({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const cls = "btn-white flip-host";
  return external ? (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      <Flip>{children}</Flip>
    </a>
  ) : (
    <Link className={cls} href={href}>
      <Flip>{children}</Flip>
    </Link>
  );
}

export function PlusIcon({ color = "currentColor", strokeWidth = 1.6 }: { color?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3.75 12h16.5M12 3.75v16.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function TickerDot({ size }: { size: "l" | "m" | "s" }) {
  return <div className={`ticker-dot ticker-dot--${size}`} />;
}
