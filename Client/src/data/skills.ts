import type { SkillChapter } from "@/types/content";

export const skillChapters: SkillChapter[] = [
  {
    id: "development",
    index: "01",
    navLabel: "Development",
    kicker: "Development",
    displaySans: "From Logic to",
    displaySerif: "Reality.",
    body:
      "I build modern web applications and solve real-world problems through clean code, scalable architecture and thoughtful design.",
    ctaLabel: "Explore My Development",
    capabilities: [
      { title: "Frontend Development", detail: "React, Tailwind, GSAP." },
      { title: "Backend Development", detail: "Node.js, Express, MongoDB." },
      { title: "API & Systems", detail: "REST APIs, integrations, scalable architecture." },
    ],
    features: [
      { title: "MERN Stack", detail: "Full-Stack Development" },
      { title: "Scalable Systems", detail: "Problem Solving & Architecture" },
      { title: "Modern Web Apps", detail: "Performance Focused" },
    ],
  },
  {
    id: "visual-design",
    index: "02",
    navLabel: "Design",
    kicker: "Shaping ideas",
    displaySans: "Visual",
    displaySerif: "Design",
    body:
      "Turning ideas into timeless visuals through minimal design and thoughtful detail.",
    ctaLabel: "Explore Visual Design",
    capabilities: [
      { title: "Brand Identity", detail: "Logos, style guides and visual systems." },
      { title: "Typography", detail: "Intentional type, meaningful hierarchy." },
      { title: "UI/UX Design", detail: "Clean, minimal and responsive interfaces." },
    ],
    features: [
      { title: "Premium Aesthetics", detail: "Timeless and elegant." },
      { title: "Art Direction", detail: "Every detail on purpose." },
      { title: "Design Systems", detail: "Consistent by construction." },
    ],
  },
  {
    id: "video-editing",
    index: "03",
    navLabel: "Video Editing",
    kicker: "Editing stories",
    displaySans: "Video",
    displaySerif: "Editing",
    body:
      "Turning moments into cinematic stories with precision and creativity.",
    ctaLabel: "Explore Video Editing",
    capabilities: [
      { title: "Non-Linear Editing", detail: "Cut, trim, and craft seamlessly." },
      { title: "Color Grading", detail: "Set the mood, tell the story." },
      { title: "Motion Graphics", detail: "Add life to your visuals." },
    ],
    features: [
      { title: "Cinematic Vision", detail: "Frame. Feel. Impact." },
      { title: "Creative Workflow", detail: "Plan. Edit. Deliver." },
      { title: "Professional Tools", detail: "Edit with industry standards." },
      { title: "Story-Driven Edits", detail: "More than just cuts." },
    ],
  },
  {
    id: "ai-filmmaking",
    index: "04",
    navLabel: "AI Filmmaking",
    kicker: "Storytelling with AI",
    displaySans: "AI",
    displaySerif: "Filmmaking",
    body:
      "Bringing ideas to life with the power of AI and cinematic storytelling.",
    ctaLabel: "Explore AI Filmmaking",
    capabilities: [
      { title: "AI Video Generation", detail: "Runway, Pika, Kling, Sora." },
      { title: "Cinematic Editing", detail: "Premiere Pro, DaVinci Resolve." },
      { title: "Storyboarding", detail: "Plan, Visualize, Realize." },
    ],
    features: [
      { title: "Cinematic Vision", detail: "Tell better stories." },
      { title: "AI Creativity", detail: "Imagine more." },
      { title: "Visual Composition", detail: "Frame with purpose." },
      { title: "Next-Gen Tools", detail: "Create without limits." },
    ],
  },
];

export const skillPager = {
  total: "04",
  nextLabel: "Next chapter",
} as const;
