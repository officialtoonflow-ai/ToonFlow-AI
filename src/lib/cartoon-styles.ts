export interface CartoonStyle {
  id: string;
  name: string;
  description: string;
  gradient: string;
  accent: string;
  recommended?: boolean;
}

export const cartoonStyles: CartoonStyle[] = [
  {
    id: "anime",
    name: "Anime",
    description: "Bold lines, expressive eyes, and vibrant Japanese animation aesthetics.",
    gradient: "from-violet-600/40 via-fuchsia-500/30 to-pink-500/40",
    accent: "#a855f7",
    recommended: true,
  },
  {
    id: "pixar",
    name: "Pixar",
    description: "Warm 3D charm with soft lighting and cinematic storytelling polish.",
    gradient: "from-blue-600/40 via-sky-500/30 to-cyan-400/40",
    accent: "#0ea5e9",
  },
  {
    id: "disney",
    name: "Disney",
    description: "Timeless fairy-tale magic with graceful motion and rich color.",
    gradient: "from-indigo-600/40 via-purple-500/30 to-rose-400/40",
    accent: "#818cf8",
  },
  {
    id: "ghibli",
    name: "Ghibli",
    description: "Dreamy hand-painted worlds with gentle, nostalgic atmosphere.",
    gradient: "from-emerald-600/40 via-teal-500/30 to-sky-400/40",
    accent: "#2dd4bf",
  },
  {
    id: "comic-book",
    name: "Comic Book",
    description: "Heavy ink outlines, halftone textures, and pop-art energy.",
    gradient: "from-red-600/40 via-orange-500/30 to-yellow-400/40",
    accent: "#f97316",
  },
  {
    id: "sketch",
    name: "Sketch",
    description: "Raw pencil strokes and artistic linework with minimalist charm.",
    gradient: "from-slate-500/40 via-zinc-400/30 to-stone-300/40",
    accent: "#94a3b8",
  },
  {
    id: "3d-cartoon",
    name: "3D Cartoon",
    description: "Smooth rendered characters with playful depth and glossy finish.",
    gradient: "from-primary/40 via-secondary/30 to-accent/40",
    accent: "#2563eb",
  },
  {
    id: "clay-animation",
    name: "Clay Animation",
    description: "Tactile stop-motion feel with soft sculpted shapes and warmth.",
    gradient: "from-amber-600/40 via-orange-500/30 to-red-400/40",
    accent: "#f59e0b",
  },
  {
    id: "watercolor",
    name: "Watercolor",
    description: "Flowing pigments and soft edges for an elegant painted look.",
    gradient: "from-cyan-500/40 via-blue-400/30 to-violet-400/40",
    accent: "#06b6d4",
  },
  {
    id: "cyber-cartoon",
    name: "Cyber Cartoon",
    description: "Neon-lit futurism with sharp edges and digital glow effects.",
    gradient: "from-fuchsia-600/40 via-purple-600/30 to-cyan-500/40",
    accent: "#d946ef",
  },
];

export function getStyleById(id: string): CartoonStyle | undefined {
  return cartoonStyles.find((s) => s.id === id);
}
