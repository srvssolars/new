import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404 · Page not found</p>
      <h1 className="mt-5 font-heading text-5xl text-maroon sm:text-6xl">
        This page has moved on.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-charcoal/65">
        The page you were looking for is not here. Head back to the collections
        and continue exploring.
      </p>
      <Button
        asChild
        className="mt-8 rounded-none bg-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
      >
        <Link href="/">Return home</Link>
      </Button>
    </Container>
  );
}
