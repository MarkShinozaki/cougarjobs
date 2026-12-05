"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Briefcase, House, LogOut, MoreHorizontal, PenSquare, SquareKanban, UserPlus, UserRound, Users } from "lucide-react";
import { AccountAvatar } from "@/components/AccountAvatar";
import { useSession } from "@/components/auth/SessionProvider";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AccountGateProvider, useAccountGate } from "@/components/shell/AccountGate";
import { EngagementProvider } from "@/components/shell/EngagementProvider";
import { Button } from "@/components/shadcn/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/shadcn/dropdown-menu";
import { TooltipProvider } from "@/components/shadcn/tooltip";
import { cn } from "@/lib/cn";
import { COMPOSE_EVENT } from "@/lib/events";

const navItems = [
  { href: "/", label: "Home", icon: House },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/network", label: "Network", icon: Users },
  { href: "/board", label: "Board", icon: SquareKanban },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50 focus-visible:ring-offset-2 focus-visible:ring-offset-page";

function AccountMenu({ compact }: { compact?: boolean }) {
  const router = useRouter();
  const { session, signOut } = useSession();
  if (!session) return null;
  const detail = [session.affiliation, session.campus].filter(Boolean).join(" · ");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account"
          className={cn(
            "flex w-full items-center gap-3 rounded-full p-2 text-left transition-colors hover:bg-surface-muted",
            compact && "w-auto",
            focusRing,
          )}
        >
          <AccountAvatar session={session} className="size-10 shrink-0 rounded-full text-sm" />
          {!compact && (
            <>
              <span className="hidden min-w-0 flex-1 xl:block">
                <span className="block truncate text-[15px] font-bold text-ink">{session.displayName}</span>
                <span className="block truncate text-[13px] text-ink-faint">
                  {session.username ? `@${session.username}` : detail}
                </span>
              </span>
              <MoreHorizontal className="hidden size-4 shrink-0 text-ink-faint xl:block" aria-hidden />
            </>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top" className="w-60 rounded-xl">
        <DropdownMenuLabel className="font-normal">
          <span className="block truncate font-semibold text-ink">{session.displayName}</span>
          <span className="mt-0.5 inline-flex items-center rounded-full border border-sample-border bg-sample-bg px-2 py-px text-[11px] font-semibold text-sample-fg">
            Unverified
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => router.push("/profile")}>
          <UserRound aria-hidden />
          Profile & settings
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => router.push("/board")}>
          <SquareKanban aria-hidden />
          My board
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => {
            signOut();
            router.push("/");
          }}
        >
          <LogOut aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function LeftRail() {
  const pathname = usePathname();
  const { session } = useSession();
  const { openSignup } = useAccountGate();

  return (
    <header className="sticky top-0 hidden h-screen w-[76px] shrink-0 flex-col items-center px-2 py-3 md:flex xl:w-[260px] xl:items-stretch xl:px-4">
      <Link href="/" aria-label="Cougar Jobs home" className={cn("mb-3 flex h-12 items-center rounded-xl px-2.5", focusRing)}>
        <Logo size="md" variant="icon" className="xl:hidden" />
        <Logo size="md" className="hidden xl:inline-flex" />
      </Link>

      <nav aria-label="Main" className="flex flex-col items-center gap-1 xl:items-stretch">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              title={label}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex h-12 items-center gap-4 rounded-full px-3 text-[17px] transition-colors hover:bg-surface-muted xl:pr-5",
                active ? "font-bold text-ink" : "font-medium text-ink-muted hover:text-ink",
                focusRing,
              )}
            >
              <Icon className={cn("size-6 shrink-0", active && "text-crimson-text")} strokeWidth={active ? 2.4 : 1.9} aria-hidden />
              <span className="hidden xl:inline">{label}</span>
            </Link>
          );
        })}
        {session && (
          <Link
            href="/profile"
            title="Profile"
            aria-current={pathname === "/profile" ? "page" : undefined}
            className={cn(
              "flex h-12 items-center gap-4 rounded-full px-3 text-[17px] transition-colors hover:bg-surface-muted xl:pr-5",
              pathname === "/profile" ? "font-bold text-ink" : "font-medium text-ink-muted hover:text-ink",
              focusRing,
            )}
          >
            <UserRound className={cn("size-6 shrink-0", pathname === "/profile" && "text-crimson-text")} aria-hidden />
            <span className="hidden xl:inline">Profile</span>
          </Link>
        )}
      </nav>

      <div className="mt-5 w-full">
        {session ? (
          <Button asChild className="h-12 w-12 rounded-full p-0 text-[15px] font-bold shadow-button xl:w-full" title="Share a win">
            <Link href="/?compose=1" onClick={() => document.dispatchEvent(new Event(COMPOSE_EVENT))}>
              <PenSquare className="size-5 xl:hidden" aria-hidden />
              <span className="hidden xl:inline">Share a win</span>
            </Link>
          </Button>
        ) : (
          <Button
            onClick={() => openSignup()}
            className="h-12 w-12 rounded-full p-0 text-[15px] font-bold shadow-button xl:w-full"
            title="Join Cougar Jobs"
          >
            <UserPlus className="size-5 xl:hidden" aria-hidden />
            <span className="hidden xl:inline">Join Cougar Jobs</span>
          </Button>
        )}
      </div>

      <div className="mt-auto flex w-full flex-col items-center gap-3 xl:items-stretch">
        <div className="flex justify-center xl:justify-start xl:px-1">
          <ThemeToggle />
        </div>
        {session ? (
          <AccountMenu />
        ) : (
          <Link
            href="/signin"
            className={cn(
              "flex h-11 items-center justify-center rounded-full border border-border-strong px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted",
              focusRing,
            )}
          >
            <UserRound className="size-5 xl:hidden" aria-label="Sign in" />
            <span className="hidden xl:inline">Sign in</span>
          </Link>
        )}
      </div>
    </header>
  );
}

function MobileTopBar() {
  const { session } = useSession();
  const { openSignup } = useAccountGate();
  return (
    <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-surface/85 px-4 backdrop-blur-xl backdrop-saturate-150 md:hidden">
      <Link href="/" aria-label="Cougar Jobs home" className={cn("rounded-lg", focusRing)}>
        <Logo size="sm" />
      </Link>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        {session ? (
          <AccountMenu compact />
        ) : (
          <Button onClick={() => openSignup()} size="sm" className="h-9 rounded-full px-4 font-semibold">
            Join
          </Button>
        )}
      </div>
    </div>
  );
}

function MobileBottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-surface/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors",
              active ? "text-crimson-text" : "text-ink-faint hover:text-ink",
            )}
          >
            <Icon className="size-[22px]" strokeWidth={active ? 2.4 : 1.9} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

/** X-style frame: nav rail on the left, page content to the right, bottom nav on phones. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider delayDuration={400}>
      <AccountGateProvider>
        <EngagementProvider>
          <div className="mx-auto flex w-full max-w-[1320px]">
            <LeftRail />
            <div className="min-w-0 flex-1 pb-16 md:pb-0">
              <MobileTopBar />
              {children}
            </div>
          </div>
          <MobileBottomNav />
        </EngagementProvider>
      </AccountGateProvider>
    </TooltipProvider>
  );
}
