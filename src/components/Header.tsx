"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { AccountAvatar } from "@/components/AccountAvatar";
import { useSession } from "@/components/auth/SessionProvider";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Container } from "@/components/ui/container";

const links = [
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/network", label: "Network", icon: Users },
];

export function Header() {
  const pathname = usePathname();
  const { session } = useSession();
  const profileActive = pathname === "/profile";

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

        <div className="flex shrink-0 items-center gap-2">
          <nav
            className="flex shrink-0 items-center rounded-full border border-border bg-surface-muted/90 p-1 shadow-xs"
            aria-label="Main"
          >
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  title={label}
                  className={cn(
                    "inline-flex h-9 min-w-9 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium transition-all duration-200 sm:px-4",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50 focus-visible:ring-offset-2 focus-visible:ring-offset-page",
                    active
                      ? "bg-crimson text-white shadow-button"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
                  <span className="hidden min-[420px]:inline">{label}</span>
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />
          {session && (
            <Link
              href="/profile"
              title="Profile"
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full border px-1.5 pr-3 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50 focus-visible:ring-offset-2 focus-visible:ring-offset-page",
                profileActive
                  ? "border-crimson bg-crimson-muted text-ink"
                  : "border-border bg-surface-muted/90 text-ink hover:border-border-strong",
              )}
            >
              <AccountAvatar session={session} className="h-8 w-8 rounded-full text-xs" />
              <span className="hidden max-w-28 truncate sm:inline">{session.displayName}</span>
            </Link>
          )}
        </div>
      </Container>
    </header>
  );
}
