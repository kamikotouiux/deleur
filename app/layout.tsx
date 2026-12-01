import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono-jb", display: "swap" });

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  icons: { icon: "/media/VKsJi3o6WbDBJ1jomfVR76zPdWo.png" },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    images: ["/media/eKVObzplYQjt9EpCv172o6mvNq4.png"],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/media/eKVObzplYQjt9EpCv172o6mvNq4.png"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <Nav />
        {children}
      </body>
    </html>
  );
}
