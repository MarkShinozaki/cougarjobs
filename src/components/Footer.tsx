import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui/container";

const appLinks = [
  { href: "/jobs", label: "Jobs" },
  { href: "/network", label: "Network" },
];

export function Footer({ links = appLinks }: { links?: { href: string; label: string }[] }) {
  return (
    <footer className="mt-8 bg-footer text-white">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          <Logo reversed size="md" />
          <p className="text-sm text-white/75">Jobs and networking for WSU students &amp; alumni.</p>
        </div>
        <nav aria-label="Footer" className="flex items-center gap-6 text-sm font-medium">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-white/85 transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
      <Container className="border-t border-white/15 pb-8 pt-5">
        <p className="max-w-3xl text-xs leading-relaxed text-white/70">
          Independent project. Cougar Jobs is not affiliated with, endorsed by, sponsored by, or
          officially connected to Washington State University or WSU. References to Cougars, WSU
          students, and alumni describe the intended audience only and do not imply a university
          relationship.
        </p>
      </Container>
    </footer>
  );
}
