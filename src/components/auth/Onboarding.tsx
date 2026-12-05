"use client";

import { useRef, useState } from "react";
import { useSession } from "@/components/auth/SessionProvider";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { resizeImageFile } from "@/lib/image";
import {
  AFFILIATIONS,
  CAMPUSES,
  initials,
  normalizeUsername,
  usernameError,
  type Affiliation,
  type Campus,
} from "@/lib/session";
import { cn } from "@/lib/cn";

const steps = [
  { id: "name", label: "Name" },
  { id: "username", label: "Username" },
  { id: "photo", label: "Photo" },
  { id: "campus", label: "Campus" },
] as const;

export function Onboarding() {
  const { session, finishOnboarding, signOut } = useSession();
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [firstName, setFirstName] = useState(session?.firstName ?? "");
  const [lastName, setLastName] = useState(session?.lastName ?? "");
  const [username, setUsername] = useState(session?.username ?? "");
  const [image, setImage] = useState<string | null>(session?.image ?? null);
  const [campus, setCampus] = useState<Campus | null>(session?.campus ?? null);
  const [affiliation, setAffiliation] = useState<Affiliation | null>(session?.affiliation ?? null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  if (!session) return null;

  const nameReady = firstName.trim().length > 0 && lastName.trim().length > 0;
  const handle = normalizeUsername(username);
  const handleError = usernameError(username);
  const campusReady = campus !== null && affiliation !== null;
  const last = step === steps.length - 1;

  function canContinue() {
    if (step === 0) return nameReady;
    if (step === 1) return handleError === null;
    if (step === 3) return campusReady;
    return true;
  }

  function next() {
    if (!canContinue()) return;
    if (last) {
      if (!campus || !affiliation) return;
      finishOnboarding({
        firstName,
        lastName,
        username: handle,
        image,
        campus,
        affiliation,
      });
      return;
    }
    setStep((current) => current + 1);
  }

  async function onPhoto(file: File | undefined) {
    setPhotoError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Choose a photo.");
      return;
    }
    try {
      setImage(await resizeImageFile(file));
    } catch (error) {
      setPhotoError(error instanceof Error ? error.message : "Could not read that image.");
    }
  }

  return (
    <div className="min-h-screen bg-page">
      <header className="border-b border-border bg-page/90">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Logo size="sm" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={signOut}>
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 pb-28 pt-6 sm:px-6 md:grid-cols-[200px_minmax(0,1fr)] md:items-start md:pb-16 md:pt-12">
        <ol className="hidden md:grid md:gap-2">
          {steps.map((item, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (done) setStep(index);
                  }}
                  disabled={!done}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm",
                    active && "bg-crimson-muted text-ink",
                    !active && done && "text-ink hover:bg-surface-muted",
                    !active && !done && "text-ink-faint",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                      active || done ? "bg-crimson text-white" : "bg-surface-muted text-ink-faint",
                    )}
                  >
                    {index + 1}
                  </span>
                  {item.label}
                </button>
              </li>
            );
          })}
        </ol>

        <div>
          <div className="mb-4 md:hidden">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-ink-faint">
              <span>
                Step {step + 1} of {steps.length}
              </span>
              <span>{steps[step].label}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
              <div
                className="h-full rounded-full bg-crimson transition-[width] duration-200"
                style={{ width: `${((step + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          <Card className="p-5 sm:p-8">
            {step === 0 && (
              <div>
                <h1 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                  What should we call you?
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  This is the name that shows on your account.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-ink">First name</span>
                    <Input
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(event) => setFirstName(event.target.value)}
                      inputClassName="text-base sm:text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-ink">Last name</span>
                    <Input
                      autoComplete="family-name"
                      value={lastName}
                      onChange={(event) => setLastName(event.target.value)}
                      inputClassName="text-base sm:text-sm"
                    />
                  </label>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h1 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                  Pick a username
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Letters, numbers, and underscores. This stays on this device for now.
                </p>
                <div className="mt-6">
                  <span id="username-label" className="mb-1.5 block text-sm font-medium text-ink">
                    Username
                  </span>
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-base font-semibold text-ink-muted">
                      @
                    </span>
                    <Input
                      aria-labelledby="username-label"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      inputClassName="text-base sm:text-sm"
                    />
                  </div>
                </div>
                {handleError && username.trim() && (
                  <p className="mt-2 text-sm text-crimson-text">{handleError}</p>
                )}
                {handle && !handleError && (
                  <p className="mt-3 text-sm text-ink-muted">Your account will show @{handle}.</p>
                )}
              </div>
            )}

            {step === 2 && (
              <div>
                <h1 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                  Add a photo
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Optional. A square crop is saved on this device.
                </p>
                <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:items-center">
                  {image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image} alt="" className="h-28 w-28 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-28 w-28 items-center justify-center rounded-full bg-crimson text-2xl font-bold text-white">
                      {initials(`${firstName} ${lastName}`)}
                    </span>
                  )}
                  <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                    <Button type="button" variant="secondary" onClick={() => fileRef.current?.click()}>
                      {image ? "Change photo" : "Choose photo"}
                    </Button>
                    {image && (
                      <Button type="button" variant="ghost" onClick={() => setImage(null)}>
                        Remove
                      </Button>
                    )}
                  </div>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => {
                      void onPhoto(event.target.files?.[0]);
                      event.target.value = "";
                    }}
                  />
                </div>
                {photoError && <p className="mt-3 text-sm text-crimson-text">{photoError}</p>}
              </div>
            )}

            {step === 3 && (
              <div>
                <h1 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                  Where are you at WSU?
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Campus and how you are connected. This is not an official university record.
                </p>
                <fieldset className="mt-6">
                  <legend className="mb-2 text-sm font-medium text-ink">Campus</legend>
                  <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                    {CAMPUSES.map((item) => (
                      <Choice
                        key={item}
                        pressed={campus === item}
                        onClick={() => setCampus(item)}
                        label={item}
                      />
                    ))}
                  </div>
                </fieldset>
                <fieldset className="mt-5">
                  <legend className="mb-2 text-sm font-medium text-ink">You are</legend>
                  <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                    {AFFILIATIONS.map((item) => (
                      <Choice
                        key={item}
                        pressed={affiliation === item}
                        onClick={() => setAffiliation(item)}
                        label={item}
                      />
                    ))}
                  </div>
                </fieldset>
              </div>
            )}
          </Card>

          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-page/95 px-4 py-3 backdrop-blur md:static md:z-auto md:mt-4 md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 md:max-w-none">
              <Button variant="ghost" onClick={() => setStep((current) => current - 1)} disabled={step === 0}>
                Back
              </Button>
              <Button className="min-w-36 flex-1 sm:flex-none" onClick={next} disabled={!canContinue()}>
                {last ? "Show my account" : "Continue"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Choice({
  pressed,
  onClick,
  label,
}: {
  pressed: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "min-h-12 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors",
        pressed
          ? "border-crimson bg-crimson-muted text-ink"
          : "border-border bg-surface text-ink hover:border-border-strong",
      )}
    >
      {label}
    </button>
  );
}
