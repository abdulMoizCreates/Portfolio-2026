import type { ToolFamily } from "@/types/content";

// Owner-supplied tool groups (21 Dec 2026). The "Others" group still awaits the
// owner's final list of additional productivity tools — do not add unconfirmed
// names here; the orbit lays out whatever this array contains.
export const toolFamilies: ToolFamily[] = [
  {
    id: "development",
    label: "Development",
    tools: ["JS", "React", "Node", "Next", "Docker", "MongoDB"],
  },
  {
    id: "editing",
    label: "Editing",
    tools: ["Premiere Pro", "After Effects", "Blender"],
  },
  {
    id: "designing",
    label: "Designing",
    tools: ["Lightroom", "Photoshop", "Illustrator"],
  },
  {
    id: "others",
    label: "Others",
    tools: ["Claude", "GPT"],
  },
];
