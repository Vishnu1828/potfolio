import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-accent">
      <Container className="relative py-32">
        <p className="label-mono text-bg-deep">Error 404 / Not found</p>
        <h1 className="text-display mt-6 max-w-[12ch] text-white text-hard-shadow">Game over. This page doesn&rsquo;t exist.</h1>
        <p className="text-lead mt-6 max-w-lg font-semibold text-bg-deep">
          The page you asked for does not exist or has moved. The rest of the site is one click away.
        </p>
        <pre className="mt-10 inline-block max-w-full overflow-x-auto border-[4px] border-bg-deep bg-bg-deep px-5 py-4 font-mono text-[0.8125rem] text-muted">
          <code>
            <span className="text-accent-text">GET</span> this-page <span className="text-fg">→ 404 Not Found</span>
          </code>
        </pre>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className={buttonStyles({ variant: "secondary", size: "lg", className: "border-bg-deep bg-bg-deep" })}>

            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true" />
            Continue: back to home
          </Link>
          <Link href="/#work" className={buttonStyles({ variant: "secondary", size: "lg", className: "border-bg-deep bg-fg text-bg-deep" })}>
            View work
          </Link>
        </div>
      </Container>
    </section>
  );
}
