import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Sargundeep Singh",
};

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <span className="brand-mark">SS</span>
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page may have moved or the address may be incorrect.</p>
        <Link className="button button-primary" href="/">
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
