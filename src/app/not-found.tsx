import Link from "next/link";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="weave-bg flex min-h-[60vh] items-center border-b border-line bg-ivory">
      <Container className="py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-medium text-ink sm:text-4xl">
          We couldn&rsquo;t find that page
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate">
          The page you&rsquo;re looking for may have moved or no longer
          exists. Try returning home or exploring our solutions.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary">
            Go to homepage
          </Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
        <p className="mt-8 text-sm text-slate">
          Or visit{" "}
          <Link href="/solutions" className="focus-ring rounded text-teal underline underline-offset-2">
            Solutions
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
