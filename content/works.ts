// Case studies. Source: content/brief.md (01.12.2026). 8 cases, 4 by Val + 4 by Daniel,
// alternating. Copy is taken from the brief as is; open questions are marked TODO.
// Media lives in /public/media (originals: framerusercontent.com and danielkurilenko.com).

export type Img = { src: string; w: number; h: number; alt?: string; video?: boolean; pos?: string };

// Industries shown in the Projects page list (only ones that have at least one case)
export const FILTERS = ["Fintech & Crypto", "AI & SaaS", "Education", "Automotive", "Food & Hospitality", "Fashion & Sport", "Marketing"] as const;
export type Filter = (typeof FILTERS)[number];

export type Work = {
  slug: string;
  title: string;
  by: "Val" | "Daniel";
  order: number;
  thumbnail: Img; // card + case hero
  industry: string; // tag on cards (short)
  category: string; // full category line from the brief
  filters: Filter[]; // categories in the Projects page list
  year: string;
  description: string;
  deliverables: string[];
  summary: string; // one-line outcome
  liveUrl?: string; // "Visit website" is hidden when empty
  next: string[]; // slugs for "More works"
  hideOnHome?: boolean; // keep the home grid even; still on /works
  media: Img[]; // full-width, natural aspect ratio
};

const m = (file: string, w: number, h: number, extra: Partial<Img> = {}): Img => ({ src: `/media/${file}`, w, h, alt: "", ...extra });
const v = (file: string, w: number, h: number): Img => m(file, w, h, { video: true });

export const works: Work[] = [
  {
    slug: "puma-speedcat-relaunch",
    title: "Puma Speedcat",
    by: "Val",
    order: 1,
    thumbnail: m("iGl74nh3OXUf3qaCfzlrHcFl8wg.webp", 2048, 834, { alt: "Puma Speedcat relaunch campaign" }),
    industry: "Campaign",
    category: "Sportswear · Campaign",
    filters: ["Fashion & Sport"],
    year: "2024",
    description:
      "For the Puma Speedcat relaunch, the campaign was built on an unexpected idea: speed begins with a pause. Val contributed to the campaign concept and creative direction, shaping the central message and the visual storytelling. The relaunch ran as a national campaign on billboards and digital screens, starring Nadya Dorofeeva.",
    deliverables: ["Campaign concept", "Creative direction", "Visual storytelling"],
    summary:
      "Speed begins with a pause. A national relaunch for the Puma Speedcat starring Nadya Dorofeeva — one unexpected idea, carried across billboards and digital screens.",
    // TODO: link to the campaign itself
    next: ["1cpay", "kyiv-school-of-economics", "curvo-ai"],
    media: [
      v("HA500byyGPjqSIZH3uhKHgV8w18.mp4", 2560, 890),
      m("qPsSUlQDhbHbZGuzRvTlQ7GxHA.webp", 1440, 754),
      v("1fzlSeKtLTgmRnA2goMezXgNZlU.mp4", 1278, 720),
      m("tjaz9n1OoaKAv3CI4nloY7p6CMM.webp", 2048, 1178),
      v("ecO3ofjujRBZqZBSf8jIaEmjPwE.mp4", 1278, 720),
    ],
  },
  {
    slug: "1cpay",
    title: "1Cpay",
    by: "Daniel",
    order: 2,
    thumbnail: m("cpay-cover.webp", 2880, 2094, { alt: "1Cpay website" }),
    industry: "Fintech",
    category: "Fintech · Crypto banking",
    filters: ["Fintech & Crypto"],
    year: "2026",
    description:
      "1Cpay is a crypto banking platform that keeps crypto and fiat in one account. Daniel designed the website: a landing page built around the 1Cpay Visa card, crypto-to-fiat exchange, IBAN and crypto swap, a real-time ledger with cards, and a three-step onboarding — create an account, get verified, fund and use.",
    deliverables: ["Web design"],
    summary:
      "Crypto and fiat in one account. A website for a crypto banking platform: KYC/KYB once, cards and IBANs, and a three-step path from sign-up to spending.",
    // TODO: live site
    next: ["kyiv-school-of-economics", "curvo-ai", "prism"],
    media: [
      m("cpay-hero.webp", 2880, 2160),
      m("cpay-products.webp", 2880, 2838),
      m("cpay-cards.webp", 2400, 1144),
      m("cpay-steps.webp", 2560, 1968),
      m("cpay-cta.webp", 2400, 1144),
    ],
  },
  {
    slug: "kyiv-school-of-economics",
    title: "Kyiv School of Economics",
    by: "Val",
    order: 3,
    thumbnail: m("zDcPTp2ZMYie63Qkkl7FSdiU.webp", 2048, 834, { alt: "Kyiv School of Economics visual system" }),
    industry: "Education",
    category: "Education · Advertising",
    filters: ["Education"],
    year: "2023–2025",
    description:
      "Kyiv School of Economics needed a contemporary visual language to speak to a new generation of students. Val developed a flexible visual system used across advertising campaigns, campus communication and merchandise. It brought different university initiatives under one recognisable brand.",
    deliverables: ["Visual system", "Advertising campaigns", "Campus communication", "Merchandise"],
    summary:
      "One visual language for a new generation of students. A flexible system that brings advertising, campus communication and merch under one recognisable brand.",
    next: ["curvo-ai", "prism", "proxyshard"],
    media: [
      m("VVlNVDL1p9Styuk4K98j9hrVTRQ.webp", 2048, 809),
      m("rtCkOiW9R89gvfZXPW0hM2M8Lco.webp", 2048, 839),
      m("QnJV2qkINlEMcMUHxpSJkaCUes.webp", 2048, 1179),
      m("tYyoZdtckuvYMindl1kQxRtyI.webp", 2048, 1152),
      m("MNMvFK9eEaNdVqcSlsWeDt1FI.webp", 2048, 1179),
    ],
  },
  {
    slug: "curvo-ai",
    title: "Curvo AI",
    by: "Daniel",
    order: 4,
    thumbnail: m("curvo-cover.webp", 2880, 2094, { alt: "Curvo AI website", pos: "0% 50%" }),
    industry: "AI SaaS",
    category: "AI · Sales SaaS",
    filters: ["AI & SaaS"],
    year: "2025–2026",
    description:
      "Curvo AI is an AI sales companion — a revenue execution platform for sales teams. Daniel designed the website and the product: the landing page, the revenue brain platform overview, the agent studio and the deal overview.",
    deliverables: ["Product design", "Web design"],
    summary:
      "An AI sales companion that records every call, runs agents across the deal and shows what actually wins. Marketing site and product, from the agent studio to the deal overview.",
    liveUrl: "https://curvo.ai/",
    next: ["prism", "proxyshard", "finoqo"],
    media: [
      m("curvo-hero.webp", 2880, 2604),
      m("curvo-2.webp", 2880, 1710),
      m("curvo-3.webp", 2880, 2810),
      m("curvo-4.webp", 2286, 1287),
      m("curvo-5.webp", 2286, 1287),
    ],
  },
  {
    slug: "prism",
    title: "Prism",
    by: "Val",
    order: 5,
    thumbnail: m("i6NWerpcbiPnEWGzphWZJIZy3A.webp", 2048, 834, { alt: "Prism neobank" }),
    industry: "Fintech",
    category: "Fintech · Neobank",
    filters: ["Fintech & Crypto"],
    year: "2026",
    description:
      "Prism is a neobank for freelancers and creative agencies, combining banking, invoicing and automatic tax reserving in one product. Val treated financial clarity as a design problem: a strict colour language, a hierarchy that puts the right number first, and an interface that does the math for the user. A design system built from scratch carries one identity from onboarding to Apple Watch.",
    deliverables: ["Product design", "Design system", "UI/UX"],
    summary:
      "An interface that does the math, so the user never has to. Banking, invoicing and tax reserving for freelancers, carried by one design system from onboarding to Apple Watch.",
    next: ["proxyshard", "finoqo", "cpa-home"],
    media: [
      m("PL53DYiBtRqzPnlSlSwLeLZ95Ho.webp", 2048, 809),
      m("IYG62dy6O0tIiVJvJT7iLr2IXWc.webp", 2048, 839),
      m("pVJw35pYY9epWDg8oMaPkZqkRYg.webp", 2048, 1179),
      m("LfRA2C7QiqTI569F36R3pKsAwZs.webp", 2048, 1152),
      m("yCg9HtdCZfF0pmWxb8Ips0ysDUg.webp", 2048, 1104),
    ],
  },
  {
    slug: "proxyshard",
    title: "ProxyShard",
    by: "Daniel",
    order: 6,
    thumbnail: m("proxy-cover.webp", 2880, 1540, { alt: "ProxyShard website", pos: "0% 50%" }),
    industry: "SaaS",
    category: "Proxy infrastructure · SaaS",
    filters: ["AI & SaaS"],
    year: "2025–2026",
    description:
      "ProxyShard is a platform that sells proxy servers for ads, crypto and other workflows. Daniel designed the marketing site and the product: the datacenter proxy dashboard, presets for residential proxy settings and the affiliate program.",
    deliverables: ["Product design", "Web design"],
    summary:
      "Premium proxies for ads, crypto and more. A marketing site and the customer dashboard where teams buy, configure and manage proxies in one place.",
    liveUrl: "https://proxyshard.com/",
    next: ["finoqo", "cpa-home", "puma-speedcat-relaunch"],
    media: [
      m("proxy-hero.webp", 2880, 3346),
      m("proxy-datacenter.webp", 2880, 1800),
      m("proxy-residential.webp", 2392, 1495),
      m("proxy-affiliate.webp", 2392, 1495),
    ],
  },
  {
    slug: "finoqo",
    title: "Finoqo",
    by: "Val",
    order: 7,
    thumbnail: m("OWllxisLAhNg7gIhG24UrpW596A.webp", 2048, 834, { alt: "Finoqo payments platform" }),
    industry: "Fintech",
    category: "Fintech · Payments",
    filters: ["Fintech & Crypto"],
    year: "2025",
    description:
      "Finoqo is a fintech platform that simplifies complex payment infrastructure for modern digital businesses. Val developed the brand identity and web experience to communicate reliability, global scale and financial precision, turning intricate payment systems into a clear, approachable interface.",
    deliverables: ["Brand identity", "Web design", "Product interface"],
    summary:
      "Complex payments, made approachable. A brand and web experience that speaks of reliability, global scale and financial precision — without the jargon.",
    hideOnHome: true, // home grid needs an even count
    liveUrl: "https://finoqo.framer.website/",
    next: ["cpa-home", "puma-speedcat-relaunch", "1cpay"],
    media: [
      m("fr3YeJ7Gwed1xNekQ6JUDcAyCo.webp", 3711, 1466),
      m("5IrnU3nfyyWQZ7sY1eKsGBESKoQ.webp", 2048, 839),
      m("DXLFvDmQUxr5KpI0vbsrHbZ7TM.webp", 2048, 1179),
      m("dgnuDeFS9CKUk9PGvKWfEfT0rE.webp", 2048, 1152),
      m("I5kLRcx0UOs1VP6G2O6E9n0S0D8.webp", 2048, 1179),
    ],
  },
  {
    slug: "cpa-home",
    title: "CPA Home",
    by: "Daniel",
    order: 8,
    thumbnail: m("cpa-cover.webp", 2880, 2094, { alt: "CPA Home website" }),
    industry: "Affiliate",
    category: "Affiliate marketing",
    filters: ["Marketing"],
    year: "2026",
    description:
      "CPA Home is an affiliate network with in-house media buying and exclusive offers that help partners scale results. Daniel designed the website, from the landing page to a section about the team behind CPA Home and how to get in touch.",
    deliverables: ["Web design"],
    summary:
      "An affiliate network with in-house media buying and exclusive offers — a new brand backed by industry leaders, and a website that looks the part.",
    liveUrl: "https://www.cpahome.network/",
    next: ["puma-speedcat-relaunch", "1cpay", "kyiv-school-of-economics"],
    media: [m("cpa-hero.webp", 2880, 2434), m("cpa-team.webp", 2880, 4096)],
  },
  {
    slug: "los-angeles-customs",
    title: "Los Angeles Customs",
    by: "Val",
    order: 9,
    thumbnail: m("la-cover.webp", 2048, 834, { alt: "Los Angeles Customs brand and website" }),
    industry: "Automotive",
    category: "Automotive · Car repair",
    filters: ["Automotive"],
    year: "2025",
    // Source: anpilogov.framer.website/la-customs
    description:
      "Los Angeles Customs is a car repair shop in Los Angeles that needed a digital presence reflecting the precision and transparency behind its work. Val designed a bold visual system and a product interface that turn a complex repair process into a clear, trustworthy experience.",
    deliverables: ["Brand identity", "Web design", "Product interface"],
    summary:
      "Reinventing the car repair shop appearance. Restructured services and a simpler interface: 2× faster service discovery and 3× the conversion potential.",
    next: ["web3hub", "friez-and-burgz", "puma-speedcat-relaunch"],
    media: [
      m("la-car.webp", 2048, 1650),
      m("la-logo.webp", 2048, 809),
      m("la-services.webp", 2048, 839),
      m("la-stats.webp", 2048, 1152),
      m("la-pricing.webp", 2048, 1179),
    ],
  },
  {
    slug: "web3hub",
    title: "Web3Hub",
    by: "Daniel",
    order: 10,
    thumbnail: m("web3-hero-full.webp", 2880, 1416, { alt: "Web3Hub website", pos: "0% 50%" }),
    industry: "Education",
    category: "Crypto · Education",
    filters: ["Education"],
    year: "2026",
    // Source: sixcat.studio/case-web3hub + Figma frames
    description:
      "Web3Hub is a Web3 educational platform without the hype: courses, a community and products used by thousands of people. Daniel designed the website, from the hero with the free core course to the section with the products built around the academy.",
    deliverables: ["Web design"],
    summary:
      "Web3 without the hype. A website for an educational platform whose courses, community and products are used by thousands of people.",
    next: ["friez-and-burgz", "puma-speedcat-relaunch", "1cpay"],
    media: [m("web3-products-full.webp", 2880, 1416)],
  },
  {
    slug: "friez-and-burgz",
    title: "Friez & Burgz",
    by: "Val",
    order: 11,
    thumbnail: m("fb-cover.webp", 2048, 834, { alt: "Friez & Burgz brand identity" }),
    industry: "Food",
    category: "Food & Hospitality · Burger brand",
    filters: ["Food & Hospitality"],
    year: "2024",
    // Source: anpilogov.framer.website/frieznburgz
    description:
      "Friez & Burgz is a bold burger concept built around energy, flavor and street culture. Together with Sofiia Oswald, Val created a playful visual identity and digital presence designed to make the brand instantly recognisable and highly shareable.",
    deliverables: ["Brand identity", "Illustration", "Menus & packaging", "Merch"],
    summary:
      "Reimagining the modern burger brand. A scalable visual system for menus, packaging and digital promotion: 2.6× brand recognition and stronger social engagement.",
    next: ["puma-speedcat-relaunch", "los-angeles-customs", "1cpay"],
    media: [
      m("fb-stickers.webp", 2048, 1654),
      m("fb-logo.webp", 2048, 809),
      m("fb-hoodie.webp", 2048, 839),
      m("fb-menu.webp", 2048, 1152),
      m("fb-pattern.webp", 2048, 1179),
      m("fb-tshirts.webp", 2048, 1179),
    ],
  },
];

export const worksSorted = [...works].sort((a, b) => a.order - b.order);
export const getWork = (slug: string) => works.find((w) => w.slug === slug);
