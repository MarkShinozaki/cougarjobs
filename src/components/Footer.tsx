import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="mt-8 bg-crimson text-white">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          <Logo reversed size="md" />
          <p className="text-sm text-white/75">Jobs and networking for WSU students &amp; alumni.</p>
        </div>
        <nav aria-label="Footer" className="flex items-center gap-6 text-sm font-medium">
          <Link href="/jobs" className="text-white/85 transition-colors hover:text-white">
            Jobs
          </Link>
          <Link href="/network" className="text-white/85 transition-colors hover:text-white">
            Network
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
