"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Library, LogOut, PawPrint, Sparkles } from "lucide-react";
import { firstName, useSession } from "@/lib/session";
import { LoadingScreen } from "@/components/LoadingScreen";

const navItems = [
  { href: "/home", label: "Home", hint: "Your board", icon: Home },
  { href: "/resources", label: "Resources", hint: "Guides and tools", icon: Library },
  { href: "/swipe", label: "Swipe", hint: "Roles to review", icon: Sparkles },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { status, session, signOut } = useSession();

  useEffect(() => {
    if (status !== "ready") return;
    if (!session.signedIn) router.replace("/");
    else if (!session.onboarded) router.replace("/onboarding");
  }, [status, session.signedIn, session.onboarded, router]);

  if (status !== "ready" || !session.signedIn || !session.onboarded || !session.profile) {
    return <LoadingScreen />;
  }

  const profile = session.profile;
  const title = navItems.find((item) => item.href === pathname)?.label ?? "CougarJobs";
  const initial = firstName(profile.name).slice(0, 1).toUpperCase();

  function handleSignOut() {
    signOut();
    router.replace("/");
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col border-r border-white/10 bg-black/30 px-5 py-7">
        <Link href="/home" className="flex items-center gap-3 px-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cougar-crimson">
            <PawPrint className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-display text-xl font-semibold leading-none">CougarJobs</span>
            <span className="mt-1 block text-xs text-cougar-cream/45">WSU career board</span>
          </span>
        </Link>

        <nav className="mt-10 flex flex-col gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors ${
                  active ? "bg-cougar-crimson text-white" : "text-cougar-cream/70 hover:bg-white/5"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className={`block text-xs ${active ? "text-white/75" : "text-cougar-cream/40"}`}>
                    {item.hint}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cougar-gold font-display text-lg font-semibold text-cougar-dark">
              {initial}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-medium">{profile.name}</span>
              <span className="block truncate text-xs text-cougar-cream/45">{profile.year}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-4 flex items-center gap-2 text-sm text-cougar-cream/55 hover:text-cougar-cream"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-cougar-dark/90 px-5 py-3 backdrop-blur-md lg:hidden">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-cougar-gold">CougarJobs</p>
            <p className="font-display text-xl font-semibold leading-tight">{title}</p>
          </div>
          <button type="button" onClick={handleSignOut} className="text-sm text-cougar-cream/60">
            Sign out
          </button>
        </header>
        <div className="pb-28 lg:pb-0">{children}</div>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#141414]/95 px-2 pt-2 backdrop-blur-md pb-[max(env(safe-area-inset-bottom),10px)] lg:hidden">
        <ul className="grid grid-cols-3">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-1 py-1 text-[11px] font-medium ${
                    active ? "text-white" : "text-cougar-cream/45"
                  }`}
                >
                  <span
                    className={`flex h-8 w-14 items-center justify-center rounded-full ${
                      active ? "bg-cougar-crimson" : ""
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
