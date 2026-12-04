"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Check, PawPrint } from "lucide-react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useSession } from "@/lib/session";

const points = [
  "Guides from WSU Career Services and the tools students actually use",
  "A swipe deck of roles from Washington employers",
  "A short setup so the board matches your year and interests",
];

export default function SignedOutPage() {
  const router = useRouter();
  const { status, session, signIn } = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (status !== "ready" || !session.signedIn) return;
    router.replace(session.onboarded ? "/home" : "/onboarding");
  }, [status, session.signedIn, session.onboarded, router]);

  if (status !== "ready") {
    return <LoadingScreen />;
  }

  if (session.signedIn) {
    return <LoadingScreen message={session.onboarded ? "Opening your board" : "Setting up your board"} />;
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const nextName = name.trim();
    const nextEmail = email.trim();
    if (nextName.length < 2) {
      setError("Enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      setError("Enter a valid email.");
      return;
    }
    setError("");
    signIn(nextName, nextEmail);
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[1.15fr_0.85fr]">
      <section className="relative overflow-hidden bg-gradient-to-b from-cougar-crimson to-[#6d1524] px-6 pb-16 pt-14 text-white lg:flex lg:flex-col lg:bg-cougar-crimson lg:px-16 lg:py-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute bottom-10 left-10 hidden h-40 w-40 rounded-full bg-cougar-gold/20 lg:block" />

        <div className="relative lg:hidden">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <PawPrint className="h-7 w-7" />
          </span>
          <p className="mt-8 text-sm uppercase tracking-[0.18em] text-white/75">Washington State University</p>
          <h1 className="mt-3 max-w-xs font-display text-5xl font-bold leading-[0.95]">
            Find work that fits a Coug.
          </h1>
        </div>

        <div className="relative hidden flex-1 flex-col lg:flex">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <PawPrint className="h-6 w-6" />
            </span>
            <span className="font-display text-2xl font-semibold">CougarJobs</span>
          </div>
          <div className="my-auto max-w-xl py-16">
            <p className="text-sm uppercase tracking-[0.2em] text-white/70">For WSU students</p>
            <h1 className="mt-4 font-display text-7xl font-bold leading-[0.9]">
              The campus job board, without the clutter.
            </h1>
            <ul className="mt-12 space-y-5">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-lg text-white/90">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cougar-gold text-cougar-dark">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-white/70">Go Cougs.</p>
        </div>
      </section>

      <section className="relative z-10 -mt-8 flex-1 rounded-t-[28px] bg-cougar-dark px-6 py-8 lg:mt-0 lg:flex lg:items-center lg:rounded-none lg:px-16">
        <div className="w-full lg:mx-auto lg:max-w-md">
          <h2 className="font-display text-3xl font-bold lg:text-4xl">Sign in</h2>
          <p className="mt-2 text-sm text-cougar-cream/55 lg:hidden">
            Your name and email stay in this browser. Next you’ll pick a year and the work you want.
          </p>
          <p className="mt-3 hidden text-base text-cougar-cream/55 lg:block">
            This demo keeps your name and email on this device. There is no password. After this, a short setup builds your board.
          </p>

          <form onSubmit={submit} noValidate className="mt-7 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm text-cougar-cream/70">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                placeholder="Alex Morgan"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 outline-none focus:border-cougar-gold"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-cougar-cream/70">Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                placeholder="you@wsu.edu"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 outline-none focus:border-cougar-gold"
              />
            </label>
            {error ? (
              <p role="alert" className="text-sm text-red-300">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-2xl bg-cougar-crimson py-3.5 font-semibold text-white hover:bg-cougar-crimson/90 lg:mt-2"
            >
              Continue
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
