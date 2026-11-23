export type ProjectImage = {
  src: string;
  alt: string;
  label: string;
};

export type TerminalLine = {
  kind: "cmd" | "out" | "gap";
  text: string;
};

export type ProjectTerminal = {
  title: string;
  lines: TerminalLine[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  shortDescription: string;
  description: string;
  role?: string;
  team?: string;
  technologies: string[];
  stack?: { label: string; items: string[] }[];
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
  accent: "teal" | "gold" | "blue";
  images: ProjectImage[];
  status?: string;
  terminal?: ProjectTerminal;
  problem: string;
  solution: string;
  contributionHeading?: string;
  contribution: string[];
  features: string[];
};
