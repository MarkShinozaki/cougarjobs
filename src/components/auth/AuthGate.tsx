"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LoginScreen } from "@/components/auth/LoginScreen";
import { Onboarding } from "@/components/auth/Onboarding";
import { useSession } from "@/components/auth/SessionProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductPage } from "@/components/marketing/ProductPage";

export function AuthGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { ready, session } = useSession();

  if (!ready) {
    return <div className="min-h-screen" />;
  }

  if (!session) {
    return pathname === "/signin" ? <LoginScreen /> : <ProductPage />;
  }

  if (!session.onboarded) {
    return <Onboarding />;
  }

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
