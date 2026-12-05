"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LoginScreen } from "@/components/auth/LoginScreen";
import { Onboarding } from "@/components/auth/Onboarding";
import { useSession } from "@/components/auth/SessionProvider";
import { ProductPage } from "@/components/marketing/ProductPage";
import { AppShell } from "@/components/shell/AppShell";

/** Pages that need an account. Everything else is open to guests. */
const membersOnly = ["/profile"];

export function AuthGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { ready, session } = useSession();

  if (!ready) {
    return <div className="min-h-screen" />;
  }

  if (pathname === "/about") {
    return <ProductPage />;
  }

  if (!session && (pathname === "/signin" || membersOnly.includes(pathname))) {
    return <LoginScreen />;
  }

  if (session && !session.onboarded) {
    return <Onboarding />;
  }

  // Guests browse the feed, jobs, and network; actions inside ask them to join.
  return <AppShell>{children}</AppShell>;
}
