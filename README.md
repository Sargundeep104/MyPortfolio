# Sargundeep Singh’s engineering portfolio

A Next.js App Router portfolio with a responsive theme, career timeline, filterable case studies, résumé download, and a contact form. The portfolio uses TypeScript, Tailwind CSS, Framer Motion, Lucide, React Hook Form, and Zod.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The site works with email and LinkedIn links as soon as it starts.

```sh
npm run lint
npm run typecheck
npm run format:check
npm run build
npm start
```

## Update content

- Edit `src/data/portfolio.ts` to update profile information, metrics, experience, skill categories, recognition, education, and case studies. Project types live in `src/data/types.ts`.
- Edit the illustrative editor tabs in `src/data/portfolio.ts` if the snippets need to reflect different projects.
- Replace `public/sargundeep-singh-resume.pdf` to update the résumé across every download button. The bundled SDE résumé includes a phone number. Review the PDF before public deployment.
- Edit `src/lib/site.ts` and `src/app/opengraph-image.tsx` to update the search and social preview copy.

## Enable the contact form

Copy `.env.example` to `.env.local` and set the following variables before starting the server or running the production build.

| Variable               | Value                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`             | Public origin, such as `https://portfolio.example.com`. Sets the canonical URL, social metadata, sitemap, and robots links. |
| `RESEND_API_KEY`       | Resend API key with sending access for your verified domain.                                                                |
| `CONTACT_FROM`         | Verified sender, such as `Portfolio <contact@portfolio.example.com>`.                                                       |
| `CONTACT_TO`           | Inbox that receives submissions.                                                                                            |
| `TURNSTILE_SITE_KEY`   | Public site key from a Cloudflare Turnstile widget configured for your hostname.                                            |
| `TURNSTILE_SECRET_KEY` | Matching server-side Turnstile secret.                                                                                      |

Verify the sender domain in Resend. To test the full flow locally, use a separate Turnstile widget that allows your testing hostname and returns the configured `portfolio_contact` action. Production should use real keys with the production hostname allowlisted. The server validates every submission and its Turnstile token before calling Resend. Replies go to the visitor’s email address. With incomplete configuration, the form is disabled and visitors can email directly.

## Deploy to Vercel

1. Push the project to a Git repository you control and import it into Vercel.
2. Select the Next.js preset and Node.js 24.x. Keep the default install and build commands.
3. Set `SITE_URL` to the production origin. Vercel’s production hostname is used as a fallback when its system variables are available.
4. Add the mail and Turnstile variables for the environments where the form should be enabled. Allowlist each applicable hostname in Turnstile.
5. Deploy and check the résumé download, social preview, and contact flow. Confirm delivery in the configured inbox.

When changing the URL or enabling the form, redeploy so the prerendered page and metadata receive the new values.
