import { notFound } from "next/navigation";

// Any unknown path under /fr or /en renders [locale]/not-found.tsx inside the
// locale layout (with Header and Footer) instead of Next's bare 404.
export default function CatchAll() {
  notFound();
}
