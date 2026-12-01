import type { CSSProperties } from "react";

/* Founder portrait built from three layers so each can change on its own:
   1. flat background colour (--avatar-bg)
   2. a giant initial, an SVG used as a CSS mask, painted with --avatar-accent
   3. the polaroid + stickers (transparent WebP), always centred so it survives any crop */
export default function Avatar({
  photo,
  letters,
  alt,
  accent,
  bg,
  className = "",
}: {
  photo: string;
  letters: string;
  alt: string;
  accent: string;
  bg: string;
  className?: string;
}) {
  const style = {
    "--avatar-accent": accent,
    "--avatar-bg": bg,
    "--avatar-letters": `url(${letters})`,
  } as CSSProperties;
  return (
    <div className={`avatar ${className}`} style={style}>
      <div className="avatar__letters" aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="avatar__photo" src={photo} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}
