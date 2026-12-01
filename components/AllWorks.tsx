import Link from "next/link";
import { ParallaxMedia } from "./motion";
import Magnify from "./Magnify";

/* Full-bleed "ALL WORKS" link block with parallax video/image background. */
export default function AllWorks({
  video,
  image,
  title = "All works",
  brightness = 0.9,
  tall = false,
}: {
  video?: string;
  image?: string;
  title?: string;
  brightness?: number;
  tall?: boolean; // keeps 110vh on phones (case study / 404)
}) {
  return (
    <Link href="/works" className={`all-works${tall ? " all-works--tall" : ""}`} aria-label={title}>
      <ParallaxMedia className="all-works__bg" src={image} video={video} parallax={15} brightness={brightness} style={{ position: "absolute", inset: 0 }} />
      <div className="all-works__label">
        <Magnify text={title} range={500} boldness={0.2} smoothing={50} />
      </div>
    </Link>
  );
}
