import Link from "next/link";
import { ArrowRight, Briefcase, ShieldCheck, Users } from "lucide-react";
import { HeroPreview } from "@/components/marketing/HeroPreview";
import { PublicHeader } from "@/components/marketing/PublicHeader";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const points = [
  {
    title: "Sample jobs, one short list",
    description:
      "Explore roles across Washington, Oregon, and Idaho. Filter by place, remote work, and job type without leaving the page.",
    icon: Briefcase,
  },
  {
    title: "A way into the network",
    description:
      "Each industry card opens a LinkedIn people search and a short note you can adapt. These are prompts, not profiles of real people.",
    icon: Users,
  },
  {
    title: "Your name stays provisional",
    description:
      "Continue gets you in. A reviewer later merges that sign-in onto a claimed profile so it cannot be used as someone else.",
    icon: ShieldCheck,
  },
];

export function ProductPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1">
        <Container className="pb-20 pt-10 sm:pt-16 lg:pt-20">
          <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-16">
            <div>
              <Badge variant="crimson" className="mb-6 normal-case tracking-normal">
                For WSU students and alumni
              </Badge>
              <h1 className="font-display text-balance text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.25rem]">
                Pacific Northwest careers,
                <span className="block text-crimson-text">starting from campus.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
                Cougar Jobs is a place to look through sample roles in Seattle and nearby states, then
                practice reaching out in your field. It is a starting line, not a live job board.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="/signin" size="lg" className="w-full sm:w-auto sm:min-w-[168px]">
                  Sign in
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
                <Link
                  href="#how-it-works"
                  className="inline-flex h-12 items-center justify-center rounded-[10px] px-2 text-sm font-medium text-ink-muted hover:text-ink"
                >
                  How it works
                </Link>
              </div>
            </div>
            <div className="lg:pt-2">
              <HeroPreview />
            </div>
          </section>

          <section id="how-it-works" className="mt-24 border-t border-border pt-16 sm:mt-28 sm:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-faint">The product</p>
            <h2 className="font-display mt-2 max-w-xl text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
              Two tools, and a profile that waits for review
            </h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {points.map(({ title, description, icon: Icon }) => (
                <Card key={title} className="p-6">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[10px] bg-crimson-muted text-crimson-text">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{description}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <Card className="flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                  Look around when you are ready
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  Sign in and choose Continue. You can browse the sample listings and networking
                  prompts right away. Nothing here is a live opening or a verified person.
                </p>
              </div>
              <ButtonLink href="/signin" size="lg" className="w-full shrink-0 sm:w-auto">
                Sign in
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </Card>
          </section>
        </Container>
      </main>
      <Footer links={[{ href: "/", label: "Explore" }, { href: "/signin", label: "Sign in" }]} />
    </div>
  );
}
