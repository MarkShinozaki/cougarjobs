"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "cougarjobs.session";

export type Profile = {
  name: string;
  email: string;
  year: string;
  interests: string[];
  locations: string[];
  remoteOk: boolean;
};

export type Session = {
  signedIn: boolean;
  onboarded: boolean;
  profile: Profile | null;
};

const emptySession: Session = {
  signedIn: false,
  onboarded: false,
  profile: null,
};

type OnboardingDetails = Pick<Profile, "year" | "interests" | "locations" | "remoteOk">;

type SessionContextValue = {
  status: "loading" | "ready";
  session: Session;
  signIn: (name: string, email: string) => void;
  completeOnboarding: (details: OnboardingDetails) => void;
  signOut: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

function readSession(): Session {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptySession;
    const parsed = JSON.parse(raw) as Partial<Session>;
    if (typeof parsed.signedIn !== "boolean") return emptySession;
    return {
      signedIn: parsed.signedIn,
      onboarded: Boolean(parsed.onboarded),
      profile: parsed.profile ?? null,
    };
  } catch {
    return emptySession;
  }
}

function writeSession(next: Session) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode or a full disk should still update the in-memory session.
  }
}

export function firstName(name: string | undefined) {
  const part = name?.trim().split(/\s+/)[0];
  return part || "Coug";
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"loading" | "ready">("loading");
  const [session, setSession] = useState<Session>(emptySession);

  useEffect(() => {
    const stored = readSession();
    const timer = window.setTimeout(() => {
      setSession(stored);
      setStatus("ready");
    }, 1100);
    return () => window.clearTimeout(timer);
  }, []);

  const signIn = useCallback((name: string, email: string) => {
    const next: Session = {
      signedIn: true,
      onboarded: false,
      profile: {
        name,
        email,
        year: "",
        interests: [],
        locations: [],
        remoteOk: false,
      },
    };
    writeSession(next);
    setSession(next);
  }, []);

  const completeOnboarding = useCallback((details: OnboardingDetails) => {
    setSession((current) => {
      const next: Session = {
        signedIn: true,
        onboarded: true,
        profile: {
          name: current.profile?.name ?? "",
          email: current.profile?.email ?? "",
          ...details,
        },
      };
      writeSession(next);
      return next;
    });
  }, []);

  const signOut = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures and still clear the in-memory session.
    }
    setSession(emptySession);
  }, []);

  const value = useMemo(
    () => ({ status, session, signIn, completeOnboarding, signOut }),
    [status, session, signIn, completeOnboarding, signOut]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within SessionProvider");
  }
  return context;
}
