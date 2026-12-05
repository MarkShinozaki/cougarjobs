"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useSession } from "@/components/auth/SessionProvider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";
import type { Session } from "@/lib/session";

const intents: { id: Session["intent"]; label: string }[] = [
  { id: "sign-in", label: "Sign in" },
  { id: "sign-up", label: "Sign up" },
];

export function LoginScreen() {
  const { continueWith } = useSession();
  const [intent, setIntent] = useState<Session["intent"]>("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    continueWith({ intent, name, email });
    setPassword("");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          aria-label="Cougar Jobs home"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50 focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        >
          <Logo size="md" />
        </Link>
        <ThemeToggle />
      </div>

      <div className="flex flex-1 items-center justify-center px-4 pb-16">
        <Card className="w-full max-w-md p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
            {intent === "sign-in" ? "Sign in" : "Create a profile"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {intent === "sign-in"
              ? "Use the email you want on your Cougar Jobs profile."
              : "This is how you'll appear while your sign-in waits for review."}
          </p>

          <div className="mt-6 grid grid-cols-2 rounded-full border border-border bg-surface-muted p-1" role="tablist" aria-label="Account">
            {intents.map((item) => {
              const selected = intent === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setIntent(item.id)}
                  className={cn(
                    "h-9 rounded-full text-sm font-medium transition-colors",
                    selected ? "bg-surface text-ink shadow-xs" : "text-ink-muted hover:text-ink",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            {intent === "sign-up" && (
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Name</span>
                <Input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>
            )}
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Email</span>
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                placeholder="you@wsu.edu"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Password</span>
              <Input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={intent === "sign-in" ? "current-password" : "new-password"}
                placeholder="Not checked yet"
              />
            </label>
            <Button type="submit" size="lg" className="w-full">
              Continue
            </Button>
          </form>

          <p className="mt-4 text-center text-xs leading-relaxed text-ink-faint">
            Continue opens the app now. The password is not checked. A reviewer later merges this
            sign-in onto a claimed profile so it can't be used as someone else.
          </p>
        </Card>
      </div>
      <Footer links={[{ href: "/", label: "Home" }, { href: "/about", label: "About" }]} />
    </div>
  );
}
