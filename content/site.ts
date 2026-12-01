// Global site content. Source: content/brief.md (01.12.2026) + docs/landing-brief.md.
// Nothing here is invented: open points are marked TODO.
export const site = {
  name: "Deléur",
  title: "Deléur — Brand, web and product design",
  description:
    "Independent design agency led by Val Anpilogov and Daniel Kurilenko. Brands, campaigns, websites and digital products with a character of their own.",
  role: "Independent design agency",
  location: "Warsaw · Bratislava",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/works" },
    { label: "Contact", href: "/#footer" },
  ],
  // TODO: studio email on a Deléur domain (not bought yet). Until then — Telegram of each founder.
  contactLabel: "Talk about your project",
  footerLinks: [
    { label: "Write to Daniel", href: "https://t.me/arctiqqa", external: true },
    { label: "Write to Val", href: "https://t.me/anpilogov_vv", external: true },
  ],
  socials: [
    { label: "Daniel · LinkedIn", href: "https://www.linkedin.com/in/daniel-kurilenko/" },
    { label: "Daniel · Portfolio", href: "https://danielkurilenko.com" },
    { label: "Val · LinkedIn", href: "https://www.linkedin.com/in/anpilogov-vv" },
    { label: "Val · Behance", href: "https://www.behance.net/vladimir82f8" },
    { label: "Val · Portfolio", href: "https://anpilogov.framer.website/" },
  ],
  about: {
    // Portraits. Put a file in /public/media and set `src` (e.g. "/media/daniel.jpg") to replace a placeholder.
    avatars: [
      { src: null as string | null, alt: "Daniel Kurilenko", label: "Daniel Kurilenko", role: "Co-founder & Creative Director" },
      { src: null as string | null, alt: "Val Anpilogov", label: "Val Anpilogov", role: "Co-founder & Creative Director" },
    ],
    paragraphs: [
      "We create brands, campaigns, websites and digital products with a character of their own. Val and Daniel lead one team from the first conversation to the finished work.",
      "Bring us a launch, a brand ready to be seen differently, or a product experience that needs rethinking. One of us leads your project and stays close to it, from the first call to handover.",
    ],
    experience: [
      { company: "Deléur", role: "Co-founders", year: "2026" },
      { company: "Design Punks", role: "Val · CEO", year: "2023 — now" },
      { company: "Kyiv School of Economics", role: "Val · Visual system", year: "2023–2025" },
      { company: "Puma Speedcat", role: "Val · Campaign", year: "2024" },
      { company: "ProxyShard", role: "Daniel · Product & web", year: "2025–2026" },
      { company: "Curvo AI", role: "Daniel · Product & web", year: "2025–2026" },
      { company: "1Cpay", role: "Daniel · Web design", year: "2026" },
    ],
  },
  // Home gallery: work outside the 8 selected cases, to show range.
  gallery: {
    main: { src: "/media/tjaz9n1OoaKAv3CI4nloY7p6CMM.webp", alt: "Puma Speedcat" },
    images: [
      { src: "/media/MNMvFK9eEaNdVqcSlsWeDt1FI.webp", alt: "Kyiv School of Economics merch" },
      { src: "/media/LfRA2C7QiqTI569F36R3pKsAwZs.webp", alt: "Prism app" },
    ],
  },
  rotor: [
    "/media/U9K2UkccHsc0W7P5OYf5GOeEaxI.webp",
    "/media/Kftp5ukDbRBQyoF3drRcJZCopBQ.webp",
    "/media/39yBGsH6FP1w2V63b36gWoQJW4.webp",
    "/media/p08z9JJcV0gNqM4HplqvvIb6bE.webp",
    "/media/yCg9HtdCZfF0pmWxb8Ips0ysDUg.webp",
    "/media/QnJV2qkINlEMcMUHxpSJkaCUes.webp",
    "/media/dgnuDeFS9CKUk9PGvKWfEfT0rE.webp",
    "/media/cpay-cards-2x.avif",
    "/media/curvo-medium-2x.avif",
    "/media/web3-hero-2x.avif",
  ],
  services: [
    "Brand identity",
    "Campaigns & social",
    "Creative direction",
    "Website design",
    "Product design (UX/UI)",
    "App design",
    "Design systems",
  ],
  allWorks: {
    // Light image so the dark ALL WORKS label stays readable after the palette inversion.
    image: "/media/DXLFvDmQUxr5KpI0vbsrHbZ7TM.webp",
  },
  trail: [
    "/media/877A213NQfwwNiWJ6sCvcsuDUys.webp",
    "/media/D5lbrth1VCzShernFD2iNvZmM.webp",
    "/media/MNMvFK9eEaNdVqcSlsWeDt1FI.webp",
    "/media/iLpDG7RgLPbPVqnaj8hLfXvWKo4.webp",
    "/media/pVJw35pYY9epWDg8oMaPkZqkRYg.webp",
    "/media/rkIQmDDWaKR01INt5qcRECzIqnM.webp",
    "/media/Ccrjb4MTjXQknv6RaOIMEnUQ.webp",
  ],
};
