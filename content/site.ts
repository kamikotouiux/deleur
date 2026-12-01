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
    { label: "kamikotouiux@gmail.com", href: "mailto:kamikotouiux@gmail.com", external: false },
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
    // Portraits. Put a file in /public/media and set `src` (e.g. "/media/daniel.jpg") to replace a placeholder.
    avatars: [
      { src: null as string | null, alt: "Daniel Kurilenko", label: "Daniel Kurilenko", role: "Co-founder & Creative Director" },
      { src: null as string | null, alt: "Val Anpilogov", label: "Val Anpilogov", role: "Co-founder & Creative Director" },
    ],
    paragraphs: [
      "We create brands, campaigns, websites and digital products with a character of their own. Val and Daniel lead one team from the first conversation to the finished work.",
      "Bring us a launch, a brand ready to be seen differently, or a product experience that needs rethinking. One of us leads your project and stays close to it, from the first call to handover.",
    ],
    // Facts only: content/daniel-projects.md, danielkurilenko.com, anpilogov.framer.website (cases + "Clients & Partners"),
    // punks.design and Val's Notion "Design Punks Cases" (see content/brief.md).
    // Rows without a year come from client lists where the year isn't stated.
    experience: [
      { company: "BoxExchanger", role: "Daniel · Admin panel & UI kit", year: "2026 — now" },
      { company: "1Cpay", role: "Daniel · Landing design & development", year: "2026" },
      { company: "Web3Hub", role: "Daniel · Web design", year: "2026" },
      { company: "CPA Home", role: "Daniel · Web design", year: "2026" },
      { company: "Prism", role: "Val · Product design & design system", year: "2026" },
      { company: "Curvo AI", role: "Daniel · macOS app, dashboard & website", year: "2025–2026" },
      { company: "ProxyShard", role: "Daniel · Product & web design", year: "2025–2026" },
      { company: "Finoqo", role: "Val · Brand identity & web", year: "2025" },
      { company: "Los Angeles Customs", role: "Val · Brand identity & web", year: "2025" },
      { company: "Mobile AI Chat", role: "Daniel · App design", year: "2025" },
      { company: "Kyiv School of Economics", role: "Val · Visual system", year: "2023–2025" },
      { company: "Puma", role: "Val · Speedcat relaunch campaign", year: "2024" },
      { company: "Friez & Burgz", role: "Val · Brand identity", year: "2024" },
      { company: "Engine", role: "Daniel · Product design, via Noco", year: "2023–2024" },
      { company: "ai.nl", role: "Daniel · Product design, via Noco", year: "2023–2024" },
      { company: "Acquire", role: "Daniel · Product design, via Zajno", year: "until 2023" },
      { company: "McDonald's", role: "Val · Client", year: "" },
      { company: "KFC", role: "Val · Client", year: "" },
      { company: "Sony", role: "Val · Client", year: "" },
      { company: "Chery", role: "Val · Client", year: "" },
      { company: "Havas", role: "Val · Partner agency", year: "" },
      { company: "MIT", role: "Val · Client", year: "" },
      { company: "Swiss Confederation", role: "Val · Client", year: "" },
      { company: "EBRD", role: "Val · Client", year: "" },
      { company: "Ministry of Economy of Ukraine", role: "Val · Client", year: "" },
      { company: "Ice Hockey Federation of Ukraine", role: "Val · Web & posters", year: "" },
      { company: "Ukrposhta", role: "Val · Client, via Design Punks", year: "" },
      { company: "Dynamo Kyiv", role: "Val · Motion & identity", year: "" },
      { company: "Solidgate", role: "Val · Landing page", year: "" },
      { company: "Poseidon Automotive", role: "Val · Web design", year: "" },
      { company: "AIN Start Conference", role: "Val · Motion & posters", year: "" },
      { company: "Kovalska", role: "Daniel · Campaign concepts, via agency", year: "" },
      { company: "Framer websites", role: "Daniel · Freelance, turnkey", year: "" },
    ],
  },
  // Home gallery: work outside the 8 selected cases, to show range.
  gallery: {
    main: { src: "/media/HA500byyGPjqSIZH3uhKHgV8w18-poster.jpg", video: "/media/HA500byyGPjqSIZH3uhKHgV8w18.mp4", alt: "Puma Speedcat relaunch campaign" },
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
    "Art direction",
    "Development",
    "No-code development",
    "Pitch decks",
  ],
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
