export type ProjectCategory = "Full Stack" | "Backend" | "AI";
export type Project = {
  id: string;
  title: string;
  timeline: string;
  categories: readonly ProjectCategory[];
  description: string;
  problem: string;
  solution: string;
  contributions: readonly string[];
  challenge: string;
  stack: readonly string[];
  impact: string;
  flow?: readonly string[];
};
