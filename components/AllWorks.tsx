import Link from "next/link";
import { ParallaxMedia } from "./motion";
import Magnify from "./Magnify";

/* Full-bleed "ALL WORKS" link block: one visual (Puma Speedcat clip) with parallax,
   like the original layout. The label stays white here — it sits on a dark video. */
const VIDEO = "/media/ecO3ofjujRBZqZBSf8jIaEmjPwE.mp4";
const POSTER = "/media/ecO3ofjujRBZqZBSf8jIaEmjPwE-poster.jpg";

export default function AllWorks({ title = "All works", tall = false }: { title?: string; tall?: boolean }) {
  return (
    <Link href="/works" className={`all-works all-works--on-dark${tall ? " all-works--tall" : ""}`} aria-label={title}>
      <ParallaxMedia className="all-works__bg" src={POSTER} video={VIDEO} parallax={15} brightness={0.9} style={{ position: "absolute", inset: 0 }} />
      <div className="all-works__label">
        <Magnify text={title} range={500} boldness={0.2} smoothing={50} />
      </div>
    </Link>
  );
}
