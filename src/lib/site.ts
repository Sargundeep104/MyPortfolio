import { profile } from "@/data/portfolio";

export const siteTitle = `${profile.name} | Full Stack Software Engineer`;
export const siteDescription =
  "Portfolio of Sargundeep Singh, a full-stack software engineer and Software Development Engineer building web applications, backend services, and agentic AI tools.";

export function siteUrl() {
  const value =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    "http://localhost:3000";

  return new URL(value);
}
