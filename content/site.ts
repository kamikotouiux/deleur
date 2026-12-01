// Global site content (copy, links and media used outside of case studies).
export const site = {
  name: "James Collins",
  title: "James - Framer portfolio Website template",
  description:
    "James is a refined and modern portfolio template for designers, freelancers, and creative professionals who want to present their work with clarity and confidence.",
  role: "Digital designer",
  location: "Vancouver,USA",
  email: "mailto:mail.com",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/works" },
    { label: "Contact", href: "/#footer" },
  ],
  footerLinks: [
    { label: "Hello@james.com", href: "mailto:mail.com", external: false },
    { label: "Instagram", href: "https://instagram.com", external: true },
    { label: "X", href: "https://X.com", external: true },
  ],
  socials: [
    { label: "LNKDN", href: "https://Linkedin.com" },
    { label: "IG", href: "https://Instagram.com" },
    { label: "BHNCE", href: "https://Behance.com" },
  ],
  about: {
    // Two portraits stacked in the left column. Set `src` (e.g. "/media/val.jpg") to replace a placeholder.
    avatars: [
      { src: null as string | null, alt: "Avatar", label: "Avatar 01" },
      { src: null as string | null, alt: "Val", label: "Avatar 02 — Val" },
    ],
    paragraphs: [
      "I craft clean, modern digital experiences that bring brands to life. With 12+ years of experience in website and brand design, I combine strategy and visual clarity to create work that is both engaging, impactful, and conversion-focused.",
      "I help businesses turn ideas into strong visual identities and high-impact websites — delivering thoughtful, user-centered design that communicates clearly, builds trust, and supports long-term growth and recognition.",
    ],
    experience: [
      { company: "Anthropic", role: "Lead designer", year: "2026" },
      { company: "Open ai", role: "Lead designer", year: "2025" },
      { company: "Microsoft", role: "Art director", year: "2024" },
      { company: "Google", role: "junior designer", year: "2023" },
    ],
  },
  gallery: {
    main: { src: "/media/OJc7TyXojIXz18j7LepPMscnJE0.jpg", alt: "" },
    images: [
      { src: "/media/a1WyOLlRgAF2vFKgzHkYOjX2goQ.jpg", alt: "" },
      { src: "/media/JsvaiM6efqtG8i62x45ghNDIMYg.png", alt: "" },
    ],
  },
  testimonials: [
    {
      quote:
        "“We needed a website that looked great and converted visitors into clients. James nailed both. Communication was clear, and the process was effortless. The result helped us build more trust with potential customers.”",
      name: "Noah lyles",
      role: "Ceo at framer",
      photo: "/media/zI3mvikjztKHVCX9j9vKwn4AhR4.png",
    },
    {
      quote:
        "“We wanted a clean website that actually helped generate leads, and James delivered exactly that. The attention to detail, responsiveness, and overall experience were top-notch from start to finish.”",
      name: "Daniel Carter",
      role: "Founder at Nova",
      photo: "/media/ZP4C9GA95QzvhKDEVLj7iu7RDM.png",
    },
    {
      quote:
        "“Working with James was one of the smoothest experiences we’ve had. The website feels modern, fast, and perfectly aligned with our brand. We’ve already seen an increase in inquiries since launch.”",
      name: "Emily Rodriguez",
      role: "Ceo at Vertex",
      photo: "/media/qUThTDyvXgu3yPNB5SbD0ZjoZRA.png",
    },
  ],
  rotor: [
    "/media/xMVS2xSHzY4y3XYvd9pzygVnBlE.png",
    "/media/mR8XRvVxHhIIvisZc4yi7Okahw.png",
    "/media/gSqFS8mhxRZxDtIZGwhuesbeOg.png",
    "/media/JsvaiM6efqtG8i62x45ghNDIMYg.png",
    "/media/GxGSpwqHBUqchvoNxtS6VBAoA.png",
    "/media/mgaUhEfr3ik1NNGn8eIoitIjE.png",
    "/media/seL3HA0DUjIdus2JlKQy7Iptak.png",
    "/media/ve1jI7TX1GEpH9d86qWopCVA1o.jpg",
    "/media/a1WyOLlRgAF2vFKgzHkYOjX2goQ.jpg",
    "/media/iJgpwRY0QUdgMGUXUFFDg7yAu8.jpg",
  ],
  services: ["Website design", "Art direction", "Branding", "Framer development", "UX / Ui Design", "Design system"],
  numbers: [
    { value: "75+", label: "Projects done" },
    { value: "15", label: "Years of experience" },
    { value: "10", label: "Countries" },
    { value: "25+", label: "Awards won" },
  ],
  allWorks: {
    video: "/media/474m6gLq692u7ChD6AHAUqEM7A.mp4",
    image: "/media/fOxI8n1PTm5LgpKfmUtj1eailo.png",
  },
  trail: [
    "/media/j8DSlqgoxEZM2uVoWQqIv7AlEc.png",
    "/media/OgDPhkAElsKv2xjnvu6i55lgQrA.png",
    "/media/F0kefLeggC4VI6eLicA4UA0dzLk.jpg",
    "/media/4vGzObUkHCkB2Bd1dwnhQtjTBag.jpg",
    "/media/4cLoypGKP2R8Tq6wV0EqUrUqjDg.png",
    "/media/ubqmL1mNq5pFdVVR4IlaUem5IXE.png",
    "/media/pZpxNiNz5IpoLllARCQpRE5dtg.png",
  ],
};
