import type { SocialLink } from "@/types/content";

// Owner-confirmed profile URLs (Instagram handle supplied 25 Dec 2026).
// Entries whose URL is not yet confirmed should use `href: null`; Contact
// renders those as visibly disabled "link coming soon" controls instead of
// shipping a dead link, and only shows the pending note when one exists.
export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/abdulMoizCreates", icon: "github" },
  { label: "YouTube", href: "https://www.youtube.com/@abdulMoizCreates", icon: "youtube" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-moiz-522607437/", icon: "linkedin" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/abdulmoiz.creates/",
    icon: "instagram",
  },
];
