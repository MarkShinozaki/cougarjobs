"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoadingScreen } from "@/components/LoadingScreen";
import { classYears, professions, workLocations } from "@/lib/data";
import { firstName, useSession } from "@/lib/session";

const steps = [
  {
    title: "Class standing",
    prompt: "Where are you in school?",
    detail: "We’ll use this on your board. It does not filter jobs yet.",
  },
  {
    title: "Interests",
    prompt: "What kind of work are you after?",
    detail: "Pick every path you want to see. You can choose more than one.",
  },
  {
    title: "Places",
    prompt: "Where should we look?",
    detail: "Choose campuses and cities, or say you’re open to remote work.",
  },
];

function toggleValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export default function OnboardingPage() {
  const router = useRouter();
  const { status, session, completeOnboarding, signOut } = useSession();
  const [step, setStep] = useState(0);
  const [year, setYear] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [remoteOk, setRemoteOk] = useState(false);

  useEffect(() => {
    if (status !== "ready") return;
    if (!session.signedIn) router.replace("/");
    else if (session.onboarded) router.replace("/home");
  }, [status, session.signedIn, session.onboarded, router]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  if (status !== "ready" || !session.signedIn || session.onboarded) {
    return <LoadingScreen message="Setting up your board" />;
  }

  const current = steps[step];
  const ready =
    (step === 0 && year !== "") ||
    (step === 1 && interests.length > 0) ||
    (step === 2 && (locations.length > 0 || remoteOk));

  function continueStep() {
    if (!ready) return;
    if (step < steps.length - 1) {
      setStep(step + 1);
      return;
    }
    completeOnboarding({ year, interests, locations, remoteOk });
  }

  function leave() {
    signOut();
    router.replace("/");
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[300px_minmax(0,1fr)]">
      <aside className="hidden border-r border-white/10 bg-black/30 px-8 py-10 lg:flex lg:flex-col">
        <p className="text-xs uppercase tracking-[0.2em] text-cougar-gold">Setup</p>
        <p className="mt-4 font-display text-4xl font-bold leading-tight">
          Hi {firstName(session.profile?.name)}. Three questions.
        </p>
        <ol className="mt-12 space-y-3">
          {steps.map((item, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => {
                    if (index < step) setStep(index);
                  }}
                  disabled={index > step}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left ${
                    active ? "bg-cougar-crimson text-white" : "text-cougar-cream/70"
                  } disabled:opacity-40`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                      active ? "bg-white/15" : "bg-white/5"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{item.title}</span>
                    <span className={`block text-xs ${active ? "text-white/70" : "text-cougar-cream/40"}`}>
                      {done ? "Done" : active ? "In progress" : "Up next"}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <button type="button" onClick={leave} className="mt-auto text-left text-sm text-cougar-cream/45 hover:text-cougar-cream">
          Sign out
        </button>
      </aside>

      <div className="px-5 pb-36 pt-8 lg:px-16 lg:pb-16 lg:pt-14">
        <div className="lg:hidden">
          <div className="mb-6 flex items-center justify-between text-sm text-cougar-cream/50">
            <span>
              Step {step + 1} of {steps.length}
            </span>
            <button type="button" onClick={leave} className="text-cougar-cream/60">
              Sign out
            </button>
          </div>
          <div className="mb-8 h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-cougar-gold"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        <p className="hidden text-sm uppercase tracking-[0.18em] text-cougar-gold lg:block">{current.title}</p>
        <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight lg:mt-3 lg:text-6xl">{current.prompt}</h1>
        <p className="mt-3 max-w-xl text-cougar-cream/55">{current.detail}</p>

        <div className="mt-8 max-w-3xl">
          {step === 0 && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {classYears.map((option) => (
                <Choice key={option} selected={year === option} onClick={() => setYear(option)}>
                  {option}
                </Choice>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {professions.map((option) => (
                <Choice
                  key={option}
                  selected={interests.includes(option)}
                  onClick={() => setInterests((currentInterests) => toggleValue(currentInterests, option))}
                >
                  {option}
                </Choice>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setRemoteOk((value) => !value)}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left ${
                  remoteOk ? "border-cougar-gold bg-cougar-gold/15" : "border-white/10 bg-white/5"
                }`}
              >
                <span>
                  <span className="block font-medium">Open to remote</span>
                  <span className="block text-sm text-cougar-cream/50">Include roles that are not tied to a city</span>
                </span>
                <span className={`h-6 w-11 rounded-full p-1 ${remoteOk ? "bg-cougar-gold" : "bg-white/15"}`}>
                  <span className={`block h-4 w-4 rounded-full bg-white transition-transform ${remoteOk ? "translate-x-5" : ""}`} />
                </span>
              </button>
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                {workLocations.map((option) => (
                  <Choice
                    key={option}
                    selected={locations.includes(option)}
                    onClick={() => setLocations((currentLocations) => toggleValue(currentLocations, option))}
                  >
                    {option}
                  </Choice>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 hidden gap-3 lg:flex">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-cougar-cream/80"
            >
              Back
            </button>
          ) : null}
          <button
            type="button"
            onClick={continueStep}
            disabled={!ready}
            className="rounded-2xl bg-cougar-crimson px-8 py-3 font-semibold text-white disabled:opacity-40"
          >
            {step === steps.length - 1 ? "Open my board" : "Continue"}
          </button>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-cougar-dark/95 px-5 py-4 backdrop-blur-md pb-[max(env(safe-area-inset-bottom),16px)] lg:hidden">
        <div className="flex gap-3">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="rounded-2xl border border-white/15 px-5 py-3 font-semibold"
            >
              Back
            </button>
          ) : null}
          <button
            type="button"
            onClick={continueStep}
            disabled={!ready}
            className="flex-1 rounded-2xl bg-cougar-crimson py-3 font-semibold text-white disabled:opacity-40"
          >
            {step === steps.length - 1 ? "Open my board" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Choice({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-2xl border px-4 py-4 text-left text-sm font-medium ${
        selected
          ? "border-cougar-crimson bg-cougar-crimson text-white"
          : "border-white/10 bg-white/5 text-cougar-cream/80"
      }`}
    >
      {children}
    </button>
  );
}
