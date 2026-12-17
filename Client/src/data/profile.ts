import type { Interest, Stat, TimelineEntry } from "@/types/content";

export const profile = {
  name: "Abdul Moiz",
  firstName: "Abdul",
  lastName: "Moiz",
  role: "Creative Technologist",
  heroKicker: "Creative Technologist / Creative Mind",
  heroIntro:
    "I build digital experiences, explore ideas and turn imagination into reality.",
  availability: "Available for opportunities",
  aboutLabel: "About me",
  aboutHeadline: "A curious mind,",
  aboutHeadlineEmphasis: "on a creative journey.",
  aboutBody:
    "I'm Abdul Moiz — a Web Developer, Creator, and Storyteller. I love turning ideas into meaningful digital experiences, whether it's a web app, a cinematic frame, or a design that speaks.",
  aboutCta: "Explore My Journey",
  contactLabel: "Abdul Moiz",
  contactHeadline: "Let's Create",
  contactHeadlineLineTwo: "Something",
  contactHeadlineEmphasis: "Extraordinary.",
  contactBody:
    "Ideas, pixels and stories — building a creative future together.",
  footerNote: "Designed & Developed with Passion.",
  copyrightYear: "2026",
  email: null,
  location: null,
} as const;

// The reference timeline is the approved visual source. Confirm the dates and
// institution names before publishing outside the local preview.
export const timeline: TimelineEntry[] = [
  {
    marker: "Now",
    title: "Web Development",
    detail: "Saylani Mass IT Training",
  },
  {
    marker: "Now",
    title: "First Year",
    detail: "Govt.College For Men Nazimabad",
  },
];

export const interests: Interest[] = [
  {
    title: "Web Development",
    detail: "MERN Stack & Beyond",
    icon: "code",
  },
  {
    title: "Video Editing",
    detail: "Crafting Visual Stories",
    icon: "play",
  },
  {
    title: "Graphic Design",
    detail: "Designing with Purpose",
    icon: "pen",
  },
  {
    title: "Filmmaking",
    detail: "Capturing Emotions",
    icon: "camera",
  },
];

export const stats: Stat[] = [
  { value: "01+", label: "Years Experience" },
  { value: "100%", label: "Passion" },
  { value: "∞", label: "Ideas" },
];
