export const site = {
  name: "Fariz Alwasi",
  role: "Web developer, Indonesia",
  email: "farizalwasi24@gmail.com",
  description:
    "I build calm, reliable websites for small organizations. Web developer in Indonesia, working with Next.js, React, and Tailwind CSS.",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/Syazuke" },
  { label: "Instagram", href: "https://www.instagram.com/farizalwasz/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fariz-alwasi-2a89a5404" },
];

export const capabilities = [
  { label: "Frontend", items: "React, Next.js, Tailwind CSS" },
  { label: "Data", items: "MySQL, API routes" },
  { label: "Delivery", items: "Git, Vercel" },
];

export const projects = [
  {
    slug: "dkm-ayatul-muthmainnah",
    name: "DKM Ayatul Muthmainnah",
    summary: "Zakat, infaq, and school fee payments for a neighborhood mosque.",
    body: "The mosque needed one portal for zakat, infaq, and school fee payments. I built a Next.js app with a zakat calculator, payment records, and SPP billing parents can use from a phone.",
    meta: "Solo build · Next.js, React, Tailwind CSS, MySQL · 2025",
    href: "https://ayatul-muthmainnah.vercel.app/",
    domain: "ayatul-muthmainnah.vercel.app",
    image: "/work/dkm-ayatul-muthmainnah.png",
    alt: "DKM Ayatul Muthmainnah portal home with the Zakat and Sekolah service cards",
    accent: "forest",
  },
  {
    slug: "little-blueming",
    name: "Little Blueming",
    summary: "A florist's catalog that ends in WhatsApp.",
    body: "Customers order bouquets over WhatsApp, including custom requests. I built a lightweight catalog with ready-made bouquets and a custom bouquet request flow that hands off to WhatsApp.",
    meta: "Solo build · Next.js, React, Tailwind CSS · 2025",
    href: "https://little-blueming.vercel.app/",
    domain: "little-blueming.vercel.app",
    image: "/work/little-blueming.png",
    alt: "Little Blueming home page with a blue hero and floating bouquet price tags",
    accent: "iris",
  },
];
