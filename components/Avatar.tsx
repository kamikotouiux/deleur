import type { CSSProperties } from "react";

/* Founder portrait: flat background (--avatar-bg) with the polaroid + stickers
   (transparent WebP) centred on top, so it survives any crop. */
export default function Avatar({ photo, alt, bg, className = "" }: { photo: string; alt: string; bg: string; className?: string }) {
  return (
    <div className={`avatar ${className}`} style={{ "--avatar-bg": bg } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="avatar__photo" src={photo} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}
