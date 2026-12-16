import type { SocialLink } from "@/types/content";

// The design reference shows these four channels, but the owner has not
// supplied profile URLs yet. They render as clearly unavailable controls
// instead of dead links until the destinations exist.
export const socials: SocialLink[] = [
  { label: "GitHub", href: null, icon: "github" },
  { label: "YouTube", href: null, icon: "youtube" },
  { label: "LinkedIn", href: null, icon: "linkedin" },
  { label: "X", href: null, icon: "x" },
];
