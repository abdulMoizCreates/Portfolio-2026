import type { Project } from "@/types/content";

// Names and summaries come from the approved projects reference. Links and
// case-study pages remain pending, so the cards intentionally do not ship a
// dead destination.
export const projects: Project[] = [
  {
    slug: "munshi-ai",
    index: "01 / 03",
    title: "Munshi AI",
    subtitle: "Smart Khata for Modern General Stores",
    category: "web-apps",
    categoryLabel: "Web Apps",
    summary:
      "A smart ledger concept for modern general stores, pairing everyday bookkeeping with a clear, friendly interface.",
    year: "2025",
    role: "Product design & development",
    href: null,
    cover: "/assets/projects/munshi-ai-cover.webp",
    alt: "Warmly lit general store interior with shelves of goods",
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
      "A focused restaurant management system concept for menus, orders and the daily rhythm of a service team.",
    year: "2025",
    role: "Interface design & development",
    href: null,
    cover: "/assets/projects/rms-cover.webp",
    alt: "Plated dish on a restaurant table in warm low light",
    status: "published",
  },
  {
    slug: "hcm-lite",
    index: "03 / 03",
    title: "HCM-Lite",
    subtitle: "HR Management System",
    category: "web-apps",
    categoryLabel: "Web Apps",
    summary:
      "A lightweight human-capital workspace concept for people teams who need clarity without the enterprise weight.",
    year: "2025",
    role: "Product design & frontend",
    href: null,
    cover: "/assets/projects/hcm-lite-cover.webp",
    alt: "Modern office interior with desks and tall windows",
    status: "published",
  },
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "web-apps", label: "Web Apps" },
] as const;

// Chapter copy from the approved projects reference.
export const projectsIntro = {
  index: "06",
  label: "My Work",
  kicker: "Featured projects",
  displaySans: "My",
  displaySerif: "Projects",
  body: "A selection of ideas, products and creative work I've built.",
  note: "Turning ideas into impactful solutions.",
} as const;
