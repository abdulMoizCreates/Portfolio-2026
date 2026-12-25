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

export type ToolFamily = {
  id: "development" | "editing" | "designing" | "others";
  label: string;
  tools: string[];
};

export type SkillChapter = {
  id: "development" | "visual-design" | "video-editing" | "ai-filmmaking";
  label: string;
  headlineLead: string;
  headlineFocus: string;
  body: string;
  capabilities: Capability[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: "web-apps" | "design";
  categoryLabel: string;
  summary: string;
  // Optional so a project without owner-confirmed dates/roles can still ship
  // its card with an honest, shorter meta line.
  year?: string;
  role?: string;
  href: string | null;
  cover: string;
  alt: string;
  status: "published" | "pending";
};

export type SocialLink = {
  label: string;
  href: string | null;
  icon: "github" | "youtube" | "linkedin" | "instagram";
};
