export type NavItem = {
  id: "work" | "about" | "skills" | "contact";
  label: string;
  href: string;
};

export type TimelineEntry = {
  marker: string;
  title: string;
  detail: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Interest = {
  title: string;
  detail: string;
  icon: "code" | "play" | "pen" | "camera";
};

export type Capability = {
  title: string;
  detail: string;
};

export type Feature = {
  title: string;
  detail: string;
};

export type SkillChapter = {
  id: "development" | "visual-design" | "video-editing" | "ai-filmmaking";
  index: string;
  navLabel: string;
  kicker: string;
  displaySans: string;
  displaySerif: string;
  body: string;
  ctaLabel: string;
  capabilities: Capability[];
  features: Feature[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: "web-apps" | "design";
  categoryLabel: string;
  summary: string;
  year: string;
  role: string;
  href: string | null;
  cover: string;
  alt: string;
  status: "published" | "pending";
};

export type SocialLink = {
  label: string;
  href: string | null;
  icon: "github" | "youtube" | "linkedin" | "x";
};
