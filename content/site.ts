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
  contactLabel: "Talk about your project",
  footerLinks: [
    // TODO: test address, mailbox not set up yet
    { label: "hello@deleur.co", href: "mailto:hello@deleur.co", external: false },
    { label: "Telegram", href: "https://t.me/arctiqqa", external: true },
  ],
  // Footer links, grouped per founder (10px between groups)
  socials: [
    [
      { label: "Daniel Portfolio", href: "https://danielkurilenko.com" },
      { label: "Daniel LinkedIn", href: "https://www.linkedin.com/in/daniel-kurilenko/" },
    ],
    [
      { label: "Val Portfolio", href: "https://anpilogov.framer.website/" },
      { label: "Val LinkedIn", href: "https://www.linkedin.com/in/anpilogov-vv" },
    ],
  ],
  about: {
    // Founder portraits: polaroid + stickers (Figma "Deleur-Content", page 2) on a flat background.
    avatarBg: "#dcdcdc",
    avatars: [
      { photo: "/media/avatars/daniel.webp", alt: "Daniel Kurilenko", label: "Daniel Kurilenko", role: "Co-founder & Creative Director" },
      { photo: "/media/avatars/val.webp", alt: "Val Anpilogov", label: "Val Anpilogov", role: "Co-founder & Creative Director" },
    ],
    paragraphs: [
      "We create brands, campaigns, websites and digital products with a character of their own. Val and Daniel lead one team from the first conversation to the finished work.",
      "Bring us a launch, a brand ready to be seen differently, or a product experience that needs rethinking. One of us leads your project and stays close to it, from the first call to handover.",
    ],
    // Facts only: content/daniel-projects.md, danielkurilenko.com, anpilogov.framer.website (cases + "Clients & Partners"),
    // punks.design and Val's Notion "Design Punks Cases" (see content/brief.md).
    // Rows without a year come from client lists where the year isn't stated.
    // Loudest names first: global brands, public institutions, Daniel's own products,
    // then everyone else. `slug` links a row to its case page.
    experience: [
      { company: "Puma", role: "Val / Speedcat relaunch campaign", year: "2024", slug: "puma-speedcat-relaunch" },
      { company: "McDonald's", role: "Val / Client", year: "" },
      { company: "KFC", role: "Val / Client", year: "" },
      { company: "Sony", role: "Val / Client", year: "" },
      { company: "MIT", role: "Val / Client", year: "" },
      { company: "Chery", role: "Val / Client", year: "" },
      { company: "Havas", role: "Val / Partner agency", year: "" },
      { company: "Swiss Confederation", role: "Val / Client", year: "" },
      { company: "EBRD", role: "Val / Client", year: "" },
      { company: "Ministry of Economy of Ukraine", role: "Val / Client", year: "" },
      { company: "Ukrposhta", role: "Client, via Design Punks", year: "" },
      { company: "Kyiv School of Economics", role: "Val / Visual system", year: "2023–2025", slug: "kyiv-school-of-economics" },
      { company: "Ice Hockey Federation of Ukraine", role: "Val / Web & posters", year: "" },
      { company: "Dynamo Kyiv", role: "Val / Motion & identity", year: "" },
      { company: "Curvo AI", role: "Daniel / macOS app, dashboard & website", year: "2025–2026", slug: "curvo-ai" },
      { company: "1Cpay", role: "Daniel / Landing design & development", year: "2026", slug: "1cpay" },
      { company: "ProxyShard", role: "Daniel / Product & web design", year: "2025–2026", slug: "proxyshard" },
      { company: "Acquire", role: "Product design, via Zajno", year: "until 2023" },
      { company: "Solidgate", role: "Val / Landing page", year: "" },
      { company: "Prism", role: "Val / Product design & design system", year: "2026", slug: "prism" },
      { company: "Finoqo", role: "Val / Brand identity & web", year: "2025", slug: "finoqo" },
      { company: "Engine", role: "Product design, via Noco", year: "2023–2024" },
      { company: "ai.nl", role: "Product design, via Noco", year: "2023–2024" },
      { company: "CPA Home", role: "Daniel / Web design", year: "2026", slug: "cpa-home" },
      { company: "BoxExchanger", role: "Daniel / Admin panel & UI kit", year: "2026 — now" },
      { company: "Web3Hub", role: "Daniel / Web design", year: "2026", slug: "web3hub" },
      { company: "Los Angeles Customs", role: "Val / Brand identity & web", year: "2025", slug: "los-angeles-customs" },
      { company: "Friez & Burgz", role: "Val / Brand identity", year: "2024", slug: "friez-and-burgz" },
      { company: "Poseidon Automotive", role: "Val / Web design", year: "" },
      { company: "AIN Start Conference", role: "Val / Motion & posters", year: "" },
    ],
  },
  // Home gallery: work outside the 8 selected cases, to show range.
  gallery: {
    // a still, not a video: the ALL WORKS block at the end already plays one
    main: { src: "/media/qPsSUlQDhbHbZGuzRvTlQ7GxHA.webp", video: undefined as string | undefined, alt: "Puma Speedcat relaunch campaign" },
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
    "/media/cpay-cards.webp",
    "/media/curvo-4.webp",
    "/media/web3-hero.webp",
  ],
  // Numbers block (figures from the founders). "Disciplines" is counted from `services` below.
  numbers: [
    { value: "500+", label: "Projects completed" },
    { value: "8+", label: "Years of experience" },
    { value: "15+", label: "Countries" },
  ],
  services: [
    "Brand identity",
    "Campaigns & social",
    "Creative direction",
    "Art direction",
    "Website design",
    "Product design (UX/UI)",
    "App design",
    "Design systems",
    "Motion design",
    "Video production",
    "AI production",
    "Web development",
    "No-code development",
    "Pitch decks",
  ],
  // Footer cursor trail: Val's and Daniel's work, alternating
  trail: [
    "/media/curvo-cover.webp",
    "/media/877A213NQfwwNiWJ6sCvcsuDUys.webp",
    "/media/cpay-cover.webp",
    "/media/D5lbrth1VCzShernFD2iNvZmM.webp",
    "/media/MNMvFK9eEaNdVqcSlsWeDt1FI.webp",
    "/media/proxy-cover.webp",
    "/media/iLpDG7RgLPbPVqnaj8hLfXvWKo4.webp",
    "/media/web3-hero.webp",
    "/media/pVJw35pYY9epWDg8oMaPkZqkRYg.webp",
    "/media/cpa-cover.webp",
    "/media/rkIQmDDWaKR01INt5qcRECzIqnM.webp",
    "/media/Ccrjb4MTjXQknv6RaOIMEnUQ.webp",
  ],
};
