import type { SocialLink } from "@/types/content";

// The design reference shows these four channels, but the owner has not
// supplied profile URLs yet. They render as clearly unavailable controls
// instead of dead links until the destinations exist.
export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/abdulMoizCreates", icon: "github" },
  { label: "YouTube", href: "https://www.youtube.com/@abdulMoizCreates", icon: "youtube" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-moiz-522607437/", icon: "linkedin" },
  { label: "X", href: null, icon: "x" },
];
