import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import Preloader from "@/components/Preloader";
import { PRELOADER_KEY } from "@/content/preloader";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono-jb", display: "swap" });

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  // TODO: favicon and social preview image for Deléur
  openGraph: { type: "website", title: site.title, description: site.description, siteName: "Deléur" },
  twitter: { card: "summary", title: site.title, description: site.description },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f0f0f0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Skip the preloader before first paint once it has played in this session */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${PRELOADER_KEY}"))document.documentElement.classList.add("pl-done")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Preloader />
        <SmoothScroll />
        <Nav />
        {children}
        <PageTransition />
      </body>
    </html>
  );
}
