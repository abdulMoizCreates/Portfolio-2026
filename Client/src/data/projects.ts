import type { Project } from "@/types/content";

// Project names, live URLs and 16:10 cover screenshots were supplied or
// approved by the owner on 25 Dec 2026. Feasto's year/role stay unset until
// confirmed, so its card renders without a meta line.
export const projects: Project[] = [
  {
    slug: "feasto",
    index: "01 / 03",
    title: "Feasto",
    subtitle: "Food Ordering Website",
    category: "web-apps",
    categoryLabel: "Web Apps",
    summary:
      "A food ordering website for burgers, chicken, pizza and fries — with a browsable menu, offers and a cart for everyday cravings.",
    href: "https://feasto-murex.vercel.app/",
    cover: "/assets/projects/feasto-cover.webp",
    alt: "Feasto food ordering website homepage with a stacked burger hero image and menu, offers and cart navigation",
    status: "published",
  },
  {
    slug: "rms",
    index: "02 / 03",
    title: "RMS",
    subtitle: "Restaurant Management System",
    category: "web-apps",
    categoryLabel: "Web Apps",
    summary:
      "A simple, reliable restaurant management system for everyday service — orders and billing, kitchen display, table management and sales reports in one place.",
    year: "2025",
    role: "Interface design & development",
    href: "https://rms-chi-three.vercel.app/",
    cover: "/assets/projects/rms-home-cover.webp",
    alt: "RMS restaurant management website homepage with a plated dish hero photograph and restaurant navigation",
    status: "published",
  },
  {
    slug: "hcm-lite",
    index: "03 / 03",
    title: "HCM Lite",
    subtitle: "Human Capital Management",
    category: "web-apps",
    categoryLabel: "Web Apps",
    summary:
      "Human capital management where attendance, leave and payroll agree with each other — one record for every day and one calculation for every payslip.",
    year: "2025",
    role: "Product design & frontend",
    href: "https://hcm-lite.vercel.app/",
    cover: "/assets/projects/hcm-lite-home-cover.webp",
    alt: "HCM Lite human capital management website homepage with its attendance, leave and payroll headline",
    status: "published",
  },
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "web-apps", label: "Web Apps" },
] as const;

// Chapter copy from the approved projects reference.
export const projectsIntro = {
  headlineLead: "My",
  headlineFocus: "Projects",
  body: "A selection of ideas, products and creative work I've built.",
} as const;
