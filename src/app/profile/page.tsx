"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AccountAvatar } from "@/components/AccountAvatar";
import { useSession } from "@/components/auth/SessionProvider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { applyTheme, THEME_STORAGE_KEY, type ThemeChoice } from "@/lib/theme";
import { cn } from "@/lib/cn";

const choices: { id: ThemeChoice; label: string; detail: string }[] = [
  { id: "light", label: "Light", detail: "Warm paper and crimson" },
  { id: "dark", label: "Dark", detail: "Anthracite and crimson" },
];

export default function ProfilePage() {
  const router = useRouter();
  const { session, updateAppearance, signOut } = useSession();
  const [theme, setTheme] = useState<ThemeChoice>("light");
  const [email, setEmail] = useState("");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  useEffect(() => {
    if (!session) return;
    setEmail(session.email);
  }, [session]);

  if (!session) return null;

  function chooseTheme(next: ThemeChoice) {
    applyTheme(next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
    setTheme(next);
  }

  function onSignOut() {
    signOut();
    router.push("/");
  }

  return (
    <main>
      <Container className="pb-20 pt-8 sm:pt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-faint">Profile</p>
        <h1 className="font-display mt-2 text-[2rem] font-bold tracking-[-0.03em] text-ink sm:text-4xl">
          How you appear
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted">
          This sign-in is provisional. It is not linked to a claimed account until someone reviews
          and merges it.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Card className="p-6 sm:p-7">
            <div className="flex items-center gap-4">
              <AccountAvatar session={session} className="h-16 w-16 rounded-full text-lg" />
              <div className="min-w-0">
                <p className="font-display truncate text-lg font-bold text-ink">{session.displayName}</p>
                <p className="truncate text-sm text-ink-muted">
                  {session.username ? `@${session.username}` : "No username yet"}
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  {[session.affiliation, session.campus].filter(Boolean).join(" · ") || "Campus not set"}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Email</span>
                <Input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  onBlur={() => updateAppearance({ displayName: session.displayName, email })}
                />
              </label>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-faint">
              {session.intent === "sign-up" ? "Signed up" : "Signed in"} with Continue on{" "}
              {new Date(session.createdAt).toLocaleDateString()}. Waiting for a manual merge.
            </p>
          </Card>

          <div className="flex flex-col gap-4">
            <Card className="p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-ink">Appearance</h2>
              <p className="mt-1 text-sm text-ink-muted">Choose how Cougar Jobs looks on this device.</p>
              <div className="mt-4 grid gap-2">
                {choices.map((choice) => {
                  const selected = theme === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => chooseTheme(choice.id)}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors",
                        selected
                          ? "border-crimson bg-crimson-muted text-ink"
                          : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink",
                      )}
                    >
                      <span>
                        <span className="block text-sm font-semibold text-ink">{choice.label}</span>
                        <span className="block text-xs">{choice.detail}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="flex items-center justify-between gap-4 p-6">
              <div>
                <h2 className="font-display text-lg font-bold text-ink">Sign out</h2>
                <p className="mt-1 text-sm text-ink-muted">Clears this provisional sign-in on this device.</p>
              </div>
              <Button variant="secondary" onClick={onSignOut}>
                Sign out
              </Button>
            </Card>
          </div>
        </div>
      </Container>
    </main>
  );
}
