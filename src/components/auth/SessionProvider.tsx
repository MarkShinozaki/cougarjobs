"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  applyOnboarding,
  clearSession,
  createContinuedSession,
  readSession,
  writeSession,
  type ContinueInput,
  type OnboardingProfile,
  type Session,
} from "@/lib/session";

type SessionContextValue = {
  ready: boolean;
  session: Session | null;
  continueWith: (input: ContinueInput) => void;
  finishOnboarding: (profile: OnboardingProfile) => void;
  updateAppearance: (patch: Pick<Session, "displayName" | "email">) => void;
  signOut: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    setSession(readSession());
    setReady(true);
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      ready,
      session,
      continueWith(input) {
        const next = createContinuedSession(input);
        writeSession(next);
        setSession(next);
      },
      finishOnboarding(profile) {
        setSession((current) => {
          if (!current) return current;
          const next = applyOnboarding(current, profile);
          writeSession(next);
          return next;
        });
      },
      updateAppearance(patch) {
        setSession((current) => {
          if (!current) return current;
          const next = {
            ...current,
            displayName: patch.displayName.trim() || "Guest",
            email: patch.email.trim(),
          };
          writeSession(next);
          return next;
        });
      },
      signOut() {
        clearSession();
        setSession(null);
      },
    }),
    [ready, session],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession must be used within SessionProvider");
  return value;
}
