"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { Flip } from "./ui";

export default function Nav() {
  return (
    <>
    <div className="nav-blur" aria-hidden>
      {Array.from({ length: 7 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
    <motion.nav
      className="nav"
      initial={{ opacity: 0, y: -320 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", duration: 1.5, bounce: 0 }}
    >
      <div className="nav__inner">
        <div className="nav__logo-wrap">
          <Link href="/" className="nav__logo mono">
            {site.name}
          </Link>
        </div>
        <ul className="nav__items">
          {site.nav.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="nav-link flip-host">
                <Flip>{l.label}</Flip>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
    </>
  );
}
