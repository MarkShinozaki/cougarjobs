"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Mail } from "lucide-react";
import { useSession } from "@/components/auth/SessionProvider";
import { LogoMark } from "@/components/Logo";
import { Button } from "@/components/shadcn/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/shadcn/dialog";

type GateContextValue = {
  /** True when signed in. Otherwise opens the sign-up dialog and returns false. */
  requireAccount: (reason?: string) => boolean;
  openSignup: (reason?: string) => void;
};

const GateContext = createContext<GateContextValue | null>(null);

function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-current">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function AccountGateProvider({ children }: { children: ReactNode }) {
  const { session } = useSession();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string | undefined>();
  const [linkedInNote, setLinkedInNote] = useState(false);

  const openSignup = useCallback((nextReason?: string) => {
    setReason(nextReason);
    setLinkedInNote(false);
    setOpen(true);
  }, []);

  const requireAccount = useCallback(
    (nextReason?: string) => {
      if (session) return true;
      openSignup(nextReason);
      return false;
    },
    [session, openSignup],
  );

  const value = useMemo(() => ({ requireAccount, openSignup }), [requireAccount, openSignup]);

  return (
    <GateContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-0 rounded-2xl border-border p-0 sm:max-w-[420px]">
          <div className="px-6 pb-6 pt-8 sm:px-8">
            <div className="mx-auto mb-5 size-12">
              <LogoMark />
            </div>
            <DialogHeader className="items-center text-center sm:text-center">
              <DialogTitle className="font-display text-balance text-[1.4rem] font-bold leading-tight tracking-[-0.03em] text-ink">
                Create an account to join the conversation
              </DialogTitle>
              <DialogDescription className="text-balance text-sm leading-relaxed text-ink-muted">
                {reason ? `Sign up ${reason}.` : "Sign up to like, save, comment, and connect with Cougs."}{" "}
                Reading stays free.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-7 space-y-2.5">
              <Button
                type="button"
                className="h-11 w-full rounded-full bg-[#0a66c2] text-[15px] font-semibold text-white hover:bg-[#0958a8]"
                onClick={() => setLinkedInNote(true)}
              >
                <LinkedInGlyph />
                Continue with LinkedIn
              </Button>
              {linkedInNote && (
                <p role="status" className="text-center text-xs text-ink-faint">
                  LinkedIn sign-in is coming soon. Use email for now.
                </p>
              )}
              <Button
                asChild
                variant="outline"
                className="h-11 w-full rounded-full border-border-strong bg-surface text-[15px] font-semibold text-ink hover:bg-surface-muted"
              >
                <Link href="/signin" onClick={() => setOpen(false)}>
                  <Mail aria-hidden />
                  Continue with email
                </Link>
              </Button>
            </div>

            <p className="mt-6 text-center text-sm text-ink-muted">
              Already have an account?{" "}
              <Link
                href="/signin"
                onClick={() => setOpen(false)}
                className="font-semibold text-crimson-text hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
          <p className="rounded-b-2xl border-t border-border bg-surface-muted px-6 py-3.5 text-center text-xs leading-relaxed text-ink-faint">
            New accounts start as Unverified until we can confirm you&rsquo;re a Coug.
          </p>
        </DialogContent>
      </Dialog>
    </GateContext.Provider>
  );
}

export function useAccountGate() {
  const value = useContext(GateContext);
  if (!value) throw new Error("useAccountGate must be used within AccountGateProvider");
  return value;
}
