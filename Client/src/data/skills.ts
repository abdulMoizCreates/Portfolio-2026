import type { SkillChapter } from "@/types/content";

export const skillChapters: SkillChapter[] = [
  {
    id: "development",
    label: "Web Development",
    headlineLead: "From logic to",
    headlineFocus: "Reality.",
    body:
      "I build modern web applications and solve real-world problems through clean code, scalable architecture and thoughtful design.",
    capabilities: [
      { title: "Frontend Development", detail: "React, Tailwind, GSAP." },
      { title: "Backend Development", detail: "Node.js, Express, MongoDB." },
      { title: "API & Systems", detail: "REST APIs, integrations, scalable architecture." },
    ],
  },
  {
    id: "visual-design",
    label: "Visual Design",
    headlineLead: "Visual",
    headlineFocus: "Design",
    body:
      "Turning ideas into timeless visuals through minimal design and thoughtful detail.",
    capabilities: [
      { title: "Brand Identity", detail: "Logos, style guides and visual systems." },
      { title: "Typography", detail: "Intentional type, meaningful hierarchy." },
      { title: "UI/UX Design", detail: "Clean, minimal and responsive interfaces." },
    ],
  },
  {
    id: "video-editing",
    label: "Video Editing",
    headlineLead: "Video",
    headlineFocus: "Editing",
    body:
      "Turning moments into cinematic stories with precision and creativity.",
    capabilities: [
      { title: "Non-Linear Editing", detail: "Cut, trim, and craft seamlessly." },
      { title: "Color Grading", detail: "Set the mood, tell the story." },
      { title: "Motion Graphics", detail: "Add life to your visuals." },
    ],
  },
  {
    id: "ai-filmmaking",
    label: "AI Filmmaking",
    headlineLead: "AI",
    headlineFocus: "Filmmaking",
    body:
      "Bringing ideas to life with the power of AI and cinematic storytelling.",
    capabilities: [
      { title: "AI Video Generation", detail: "Runway, Pika, Kling, Sora." },
      { title: "Cinematic Editing", detail: "Premiere Pro, DaVinci Resolve." },
      { title: "Storyboarding", detail: "Plan, Visualize, Realize." },
    ],
  },
];
