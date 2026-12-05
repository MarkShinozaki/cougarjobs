"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-surface/75 backdrop-blur-xl backdrop-saturate-150">
      <Container className="flex h-14 min-h-14 items-center justify-between gap-4 sm:h-[60px]">
        <Link
          href="/"
          aria-label="Cougar Jobs home"
          className="flex min-w-0 shrink items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50 focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        >
          <Logo size="md" wordmarkClassName="max-[359px]:hidden" />
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink href="/signin" size="sm">
            Sign in
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}
