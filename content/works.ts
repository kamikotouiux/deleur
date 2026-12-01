// Project (case study) content. Images live in /public/media (see scripts/fetch-media.mjs).
export type Img = { src: string; w: number; h: number; alt?: string };

export type Work = {
  slug: string;
  title: string;
  order: number;
  thumbnail: Img;
  industry: string;
  year: string;
  description: string;
  deliverables: string[];
  deliverablesDescription: string;
  liveUrl: string;
  next: string[]; // slugs
  media: Img[]; // 14 images, in CMS order (Image 1 … Image 14)
  testimonial: { quote: string; name: string; role: string; photo: Img };
};

const m = (file: string, w: number, h: number, alt = ""): Img => ({ src: `/media/${file}`, w, h, alt });

const DELIVERABLES = ["Brand Strategy", "Website Design", "UI/UX Design", "Product Design", "Copywriting", "Content"];
const LIVE = "https://www.framer.com/@muhammed-irshad/";

export const works: Work[] = [
  {
    slug: "skylance",
    title: "Skylance",
    order: 1,
    thumbnail: m("VaOy9xNVztAjNY9RQilhADulwM.png", 1464, 1075),
    industry: "SAAS",
    year: "2026",
    description:
      "Skylance approached us to modernize their digital presence ahead of a major expansion into commercial real estate development. Their previous website lacked clarity, failed to showcase their portfolio effectively, and didn’t reflect the premium quality of their projects. We created a refined visual identity and a structured web experience focused on credibility, scale, and long-term brand recognition.",
    deliverables: DELIVERABLES,
    deliverablesDescription:
      "We delivered a complete brand and website redesign for Skylance, creating a more modern and premium experience that better showcased their commercial real estate projects.",
    liveUrl: LIVE,
    next: ["vanguard", "stravix", "sendcloud"],
    media: [
      m("9Dl067jPLEG92m6K9H770z9HUSA.jpg", 1920, 1920, "Olive mockup"),
      m("ld6oB4fVydBx1vjIQVK7fJQY9o0.jpg", 1920, 2370),
      m("OrLY3bC0QLA0ZZCXf3NCT2brU.png", 1536, 1152),
      m("gogxa36n2yAUXtg56damJTMzJg.jpg", 1920, 3413, "Olive preview"),
      m("TZsORUWDWQZad3kSzuIz7KUZgs.jpg", 1920, 1920, "Olive phone mockup"),
      m("6sWQyFmreHiesLiffW2WHeMq1Lk.webp", 1700, 1275, "Olive preview"),
      m("w1N47pYVv145qz3UOCEEklK5GsY.jpg", 1920, 3413, "Olive preview"),
      m("JsvaiM6efqtG8i62x45ghNDIMYg.png", 1465, 1073, "Olive preview"),
      m("PKOadAtpdqPWNaAiSsYR5rEX1Ec.png", 1024, 768, "Olive preview"),
      m("GKrKwX7t0QJ2vByRmMiZURJRh6M.jpg", 7600, 5000),
      m("F0kefLeggC4VI6eLicA4UA0dzLk.jpg", 640, 881),
      m("amIthQxfFVvRUYnQfLs86vMBVSw.jpeg", 1700, 1275),
      m("PMfZs5U6yPQiObtBonfgXWXfoU.jpg", 1920, 2633),
      m("a1WyOLlRgAF2vFKgzHkYOjX2goQ.jpg", 2400, 2750),
    ],
    testimonial: {
      quote:
        "“James completely transformed our online presence. The website feels modern, fast, and perfectly aligned with our brand. We started getting more inquiries within the first few weeks.”",
      name: "Thomas Weber",
      role: "Brand Manager",
      photo: m("1dgdi6KXQ4MfZynz8VGZlME41QA.jpg", 640, 960),
    },
  },
  {
    slug: "vanguard",
    title: "Vanguard",
    order: 2,
    thumbnail: m("fOxI8n1PTm5LgpKfmUtj1eailo.png", 1254, 1254),
    industry: "Finance",
    year: "2026",
    description:
      "Vanguard builds advanced workflow tools for growing startups, but their platform felt overly technical and difficult for new users to understand. We redesigned the product marketing experience from the ground up — simplifying the messaging, improving onboarding clarity, and creating a cleaner interface that increased user trust and product engagement across every touchpoint.",
    deliverables: DELIVERABLES,
    deliverablesDescription:
      "We delivered a streamlined digital experience for Vanguard that simplified their platform, improved onboarding, and strengthened their overall brand presence.",
    liveUrl: LIVE,
    next: ["sendcloud", "vantique", "clearview"],
    media: [
      m("a1WyOLlRgAF2vFKgzHkYOjX2goQ.jpg", 2400, 2750, "Olive mockup"),
      m("ld6oB4fVydBx1vjIQVK7fJQY9o0.jpg", 1920, 2370),
      m("4vJEth3iV9RwqXkSYUhjLQclwWo.jpg", 1536, 1152),
      m("w1N47pYVv145qz3UOCEEklK5GsY.jpg", 1920, 3413, "Olive preview"),
      m("TZsORUWDWQZad3kSzuIz7KUZgs.jpg", 1920, 1920, "Olive phone mockup"),
      m("6sWQyFmreHiesLiffW2WHeMq1Lk.webp", 1700, 1275, "Olive preview"),
      m("b7D65qlpbPQidV1kvGaAQgVVaas.png", 1600, 1066, "Olive preview"),
      m("JsvaiM6efqtG8i62x45ghNDIMYg.png", 1465, 1073, "Olive preview"),
      m("YPbrKZOjKC3VF4pRUQ8kIOjnd4.jpg", 1920, 2400, "Olive preview"),
      m("GKrKwX7t0QJ2vByRmMiZURJRh6M.jpg", 7600, 5000),
      m("F0kefLeggC4VI6eLicA4UA0dzLk.jpg", 640, 881),
      m("amIthQxfFVvRUYnQfLs86vMBVSw.jpeg", 1700, 1275),
      m("PMfZs5U6yPQiObtBonfgXWXfoU.jpg", 1920, 2633),
      m("0I4QgMyojGJI2AbalsGkTXmXxw.jpg", 2400, 3000),
    ],
    testimonial: {
      quote:
        "“James has an incredible sense of design. He took our rough ideas and turned them into a polished, high-end website that truly represents our brand.”",
      name: "Ethan Walker",
      role: "Brand Manager",
      photo: m("qUThTDyvXgu3yPNB5SbD0ZjoZRA.png", 50, 50),
    },
  },
  {
    slug: "stravix",
    title: "Stravix",
    order: 3,
    thumbnail: m("9FrQxgjBabGAMSOphfdOqrAH1E.webp", 1700, 1275),
    industry: "E-commerce",
    year: "2025",
    description:
      "Stravix was preparing to launch a new line of performance-focused outdoor equipment into a highly competitive market dominated by legacy brands. They needed a bold identity system and a campaign website capable of positioning them as modern, durable, and premium from day one. The result was a visual direction built around movement, precision, and confidence",
    deliverables: DELIVERABLES,
    deliverablesDescription:
      "We delivered a bold launch campaign and ecommerce experience for Stravix, helping position the brand as modern, durable, and premium in a competitive market.",
    liveUrl: LIVE,
    next: ["clearview", "skylance", "vanguard"],
    media: [
      m("7SrklrleA4ykaBuozYcNGsTj8Rk.jpg", 1920, 2400, "Olive mockup"),
      m("ld6oB4fVydBx1vjIQVK7fJQY9o0.jpg", 1920, 2370),
      m("7sGhPQKVgRXj7FgnKA8lcy4O9U.png", 1024, 768),
      m("9Dl067jPLEG92m6K9H770z9HUSA.jpg", 1920, 1920, "Olive preview"),
      m("TZsORUWDWQZad3kSzuIz7KUZgs.jpg", 1920, 1920, "Olive phone mockup"),
      m("g9x9TO5LinGnExuBESG5RQiIA.png", 900, 604, "Olive preview"),
      m("b7D65qlpbPQidV1kvGaAQgVVaas.png", 1600, 1066, "Olive preview"),
      m("JsvaiM6efqtG8i62x45ghNDIMYg.png", 1465, 1073, "Olive preview"),
      m("PKOadAtpdqPWNaAiSsYR5rEX1Ec.png", 1024, 768, "Olive preview"),
      m("GKrKwX7t0QJ2vByRmMiZURJRh6M.jpg", 7600, 5000),
      m("F0kefLeggC4VI6eLicA4UA0dzLk.jpg", 640, 881),
      m("amIthQxfFVvRUYnQfLs86vMBVSw.jpeg", 1700, 1275),
      m("PMfZs5U6yPQiObtBonfgXWXfoU.jpg", 1920, 2633),
      m("w1N47pYVv145qz3UOCEEklK5GsY.jpg", 1920, 3413),
    ],
    testimonial: {
      quote:
        "“One of the best designers we’ve worked with. James combines creativity with strategy, and the final website felt both visually impressive and highly functional.”",
      name: "Olivia Bennett",
      role: "Founder at Vertex",
      photo: m("jf04Ncb2GpCsBFu9Ui5nvy0y2NU.png", 481, 586),
    },
  },
  {
    slug: "sendcloud",
    title: "Sendcloud",
    order: 4,
    thumbnail: m("3xfUfTsseV1WEHgpmVmCf5E9EQ.png", 1700, 1275),
    industry: "Lifestyle",
    year: "2025",
    description:
      "Sendcloud had grown rapidly through word-of-mouth referrals, but their brand and website no longer reflected the scale of the company. Navigation issues, inconsistent visuals, and unclear positioning made it difficult for customers to understand the platform’s full capabilities. We rebuilt the experience with a sharper content structure and a more cohesive brand system designed for growth.",
    deliverables: DELIVERABLES,
    deliverablesDescription:
      "We delivered a full website and brand refresh for Sendcloud, improving navigation, clarifying their platform, and creating a more scalable digital identity.",
    liveUrl: LIVE,
    next: ["clearview", "sendcloud", "vanguard"],
    media: [
      m("IFaea5kHlpbZbBDhXUDGizDhQc.png", 1600, 1200, "Olive mockup"),
      m("ld6oB4fVydBx1vjIQVK7fJQY9o0.jpg", 1920, 2370),
      m("gGLKmgaK5ihtFLbGGY52PcwFI.png", 1600, 1200),
      m("gogxa36n2yAUXtg56damJTMzJg.jpg", 1920, 3413, "Olive preview"),
      m("TZsORUWDWQZad3kSzuIz7KUZgs.jpg", 1920, 1920, "Olive phone mockup"),
      m("6sWQyFmreHiesLiffW2WHeMq1Lk.webp", 1700, 1275, "Olive preview"),
      m("b7D65qlpbPQidV1kvGaAQgVVaas.png", 1600, 1066, "Olive preview"),
      m("JsvaiM6efqtG8i62x45ghNDIMYg.png", 1465, 1073, "Olive preview"),
      m("PKOadAtpdqPWNaAiSsYR5rEX1Ec.png", 1024, 768, "Olive preview"),
      m("GKrKwX7t0QJ2vByRmMiZURJRh6M.jpg", 7600, 5000),
      m("F0kefLeggC4VI6eLicA4UA0dzLk.jpg", 640, 881),
      m("amIthQxfFVvRUYnQfLs86vMBVSw.jpeg", 1700, 1275),
      m("PMfZs5U6yPQiObtBonfgXWXfoU.jpg", 1920, 2633),
      m("a1WyOLlRgAF2vFKgzHkYOjX2goQ.jpg", 2400, 2750),
    ],
    testimonial: {
      quote:
        "\"I've worked with Noah on transforming our digital presence, and he was essential to our growth. He has this ability to understand business challenges, not just make things look pretty. Noah built custom solutions that streamlined our processes and made our team more efficient. Working with him was seamless and professional.\"",
      name: "Emma Carter",
      role: "Brand Manager",
      photo: m("SRjJPHacjelpNteQqYKu6bJ48.jpg", 640, 960),
    },
  },
  {
    slug: "vantique",
    title: "Vantique",
    order: 5,
    thumbnail: m("BLEKykRr9GnbHM48iovITRvPokE.png", 1600, 1200),
    industry: "Real Estate",
    year: "2024",
    description:
      "Vantique specializes in handcrafted interior products inspired by vintage European design, but their online presence lacked the sophistication of the products themselves. We developed a warm and timeless visual identity paired with an editorial-style website that elevated product storytelling and created a more immersive shopping experience across desktop and mobile.",
    deliverables: DELIVERABLES,
    deliverablesDescription:
      "We delivered an editorial-inspired ecommerce experience for Vantique that elevated their handcrafted products through timeless visuals and stronger storytelling.",
    liveUrl: LIVE,
    next: ["skylance", "sendcloud", "vantique"],
    media: [
      m("9Dl067jPLEG92m6K9H770z9HUSA.jpg", 1920, 1920, "Olive mockup"),
      m("ld6oB4fVydBx1vjIQVK7fJQY9o0.jpg", 1920, 2370),
      m("OJc7TyXojIXz18j7LepPMscnJE0.jpg", 1600, 1200),
      m("w1N47pYVv145qz3UOCEEklK5GsY.jpg", 1920, 3413, "Olive preview"),
      m("TZsORUWDWQZad3kSzuIz7KUZgs.jpg", 1920, 1920, "Olive phone mockup"),
      m("gGLKmgaK5ihtFLbGGY52PcwFI.png", 1600, 1200, "Olive preview"),
      m("b7D65qlpbPQidV1kvGaAQgVVaas.png", 1600, 1066, "Olive preview"),
      m("JsvaiM6efqtG8i62x45ghNDIMYg.png", 1465, 1073, "Olive preview"),
      m("iYWBIpZwPDWGH8fdVAjkeKahBU.png", 1536, 1152, "Olive preview"),
      m("GKrKwX7t0QJ2vByRmMiZURJRh6M.jpg", 7600, 5000),
      m("F0kefLeggC4VI6eLicA4UA0dzLk.jpg", 640, 881),
      m("ve1jI7TX1GEpH9d86qWopCVA1o.jpg", 2400, 1615),
      m("PMfZs5U6yPQiObtBonfgXWXfoU.jpg", 1920, 2633),
      m("a1WyOLlRgAF2vFKgzHkYOjX2goQ.jpg", 2400, 2750),
    ],
    testimonial: {
      quote:
        "“We needed a website that looked professional but also converted visitors into clients. James nailed both. Communication was clear, and the process was effortless.”",
      name: "Sophia Bennett",
      role: "Brand Manager",
      photo: m("zI3mvikjztKHVCX9j9vKwn4AhR4.png", 50, 50),
    },
  },
  {
    slug: "clearview",
    title: "Clearview",
    order: 6,
    thumbnail: m("PVY1A8wJ1fbDfB4H2OFdcHeApZQ.png", 1600, 1200),
    industry: "Electronics",
    year: "2024",
    description:
      "Clearview provides analytics software for modern finance teams, yet their website relied heavily on technical jargon and outdated layouts that overwhelmed potential customers. We reworked the brand communication to feel more approachable and trustworthy while designing a streamlined website focused on clarity, usability, and converting enterprise leads more effectively.",
    deliverables: DELIVERABLES,
    deliverablesDescription:
      "We delivered a modern SaaS website for Clearview that made their financial analytics platform feel cleaner, more approachable, and easier to understand.",
    liveUrl: LIVE,
    next: ["stravix", "sendcloud", "clearview"],
    media: [
      m("7SrklrleA4ykaBuozYcNGsTj8Rk.jpg", 1920, 2400, "Olive mockup"),
      m("ld6oB4fVydBx1vjIQVK7fJQY9o0.jpg", 1920, 2370),
      m("iJgpwRY0QUdgMGUXUFFDg7yAu8.jpg", 1600, 1200),
      m("gogxa36n2yAUXtg56damJTMzJg.jpg", 1920, 3413, "Olive preview"),
      m("TZsORUWDWQZad3kSzuIz7KUZgs.jpg", 1920, 1920, "Olive phone mockup"),
      m("IeJLjdtiIQSj4joYvryN3E02jU.png", 1600, 1200, "Olive preview"),
      m("b7D65qlpbPQidV1kvGaAQgVVaas.png", 1600, 1066, "Olive preview"),
      m("JsvaiM6efqtG8i62x45ghNDIMYg.png", 1465, 1073, "Olive preview"),
      m("OrLY3bC0QLA0ZZCXf3NCT2brU.png", 1536, 1152, "Olive preview"),
      m("GKrKwX7t0QJ2vByRmMiZURJRh6M.jpg", 7600, 5000),
      m("F0kefLeggC4VI6eLicA4UA0dzLk.jpg", 640, 881),
      m("BLEKykRr9GnbHM48iovITRvPokE.png", 1600, 1200),
      m("PMfZs5U6yPQiObtBonfgXWXfoU.jpg", 1920, 2633),
      m("a1WyOLlRgAF2vFKgzHkYOjX2goQ.jpg", 2400, 2750),
    ],
    testimonial: {
      quote:
        "“James completely transformed our online presence. The website feels modern, fast, and perfectly aligned with our brand. We started getting more inquiries within the first few weeks.”",
      name: "Olivia Bennett",
      role: "Brand Manager",
      photo: m("ZP4C9GA95QzvhKDEVLj7iu7RDM.png", 50, 50),
    },
  },
];

export const worksSorted = [...works].sort((a, b) => a.order - b.order);
export const getWork = (slug: string) => works.find((w) => w.slug === slug);
