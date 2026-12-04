"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { jobs, resources } from "@/lib/data";
import { firstName, useSession } from "@/lib/session";

export default function HomePage() {
  const { session } = useSession();
  const profile = session.profile;
  const name = firstName(profile?.name);
  const interestLine = profile?.interests.slice(0, 3).join(" · ") || "Your interests";
  const placeLine = [
    ...(profile?.locations ?? []),
    profile?.remoteOk ? "Remote" : "",
  ]
    .filter(Boolean)
    .slice(0, 4)
    .join(" · ");

  return (
    <>
      <div className="px-5 pt-6 lg:hidden">
        <p className="text-sm text-cougar-gold">{profile?.year}</p>
        <h1 className="mt-1 font-display text-4xl font-bold">Hey, {name}</h1>
        <p className="mt-2 text-sm text-cougar-cream/55">{interestLine}</p>

        <Link href="/swipe" className="mt-7 block rounded-[28px] bg-cougar-crimson p-6 text-white">
          <p className="text-sm text-white/75">Swipe deck</p>
          <p className="mt-2 font-display text-4xl font-bold leading-none">{jobs.length} roles</p>
          <p className="mt-3 text-sm text-white/80">Pass, like, or super like. Your likes stay on this device.</p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold">
            Start swiping
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <div className="mt-8 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Resources</h2>
          <Link href="/resources" className="text-sm text-cougar-gold">
            See all
          </Link>
        </div>
        <div className="mt-3 overflow-hidden rounded-3xl border border-white/10">
          {resources.slice(0, 4).map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-white/10 px-4 py-4 last:border-b-0"
            >
              <p className="font-medium">{resource.title}</p>
              <p className="mt-1 text-sm text-cougar-cream/45">{resource.category}</p>
            </a>
          ))}
        </div>
      </div>

      <div className="hidden px-10 py-10 lg:block">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm text-cougar-gold">
              {profile?.year} · {profile?.email}
            </p>
            <h1 className="mt-2 font-display text-5xl font-bold">Good to see you, {name}.</h1>
            <p className="mt-3 max-w-xl text-cougar-cream/55">
              {interestLine}
              {placeLine ? ` · ${placeLine}` : ""}
            </p>
          </div>
          <Link href="/swipe" className="shrink-0 rounded-full bg-cougar-crimson px-5 py-3 font-semibold">
            Open swipe deck
          </Link>
        </div>

        <div className="mt-10 grid max-w-6xl grid-cols-3 gap-4">
          <Metric value={String(jobs.length)} label="Roles in the deck" />
          <Metric value={String(resources.length)} label="Resource guides" />
          <Metric value={String(profile?.interests.length ?? 0)} label="Interests saved" />
        </div>

        <div className="mt-6 grid max-w-6xl grid-cols-[minmax(0,1.5fr)_minmax(280px,0.7fr)] gap-6">
          <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold">Open roles</h2>
              <Link href="/swipe" className="text-sm text-cougar-gold">
                Review in swipe
              </Link>
            </div>
            <div className="mt-2">
              {jobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between gap-6 border-b border-white/10 py-4 last:border-b-0">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{job.title}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-cougar-cream/45">
                      <MapPin className="h-3.5 w-3.5" />
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm text-cougar-gold">{job.salary}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-3xl bg-cougar-crimson p-6 text-white">
              <p className="text-sm text-white/75">Next step</p>
              <h2 className="mt-2 font-display text-3xl font-bold">Work through the deck.</h2>
              <p className="mt-3 text-sm text-white/80">
                {jobs.length} roles are loaded. Likes stay in this browser until you sign out.
              </p>
              <Link href="/swipe" className="mt-6 inline-flex items-center gap-2 font-semibold">
                Start swiping
                <ArrowRight className="h-4 w-4" />
              </Link>
            </section>
            <section className="rounded-3xl border border-white/10 p-6">
              <h2 className="font-display text-xl font-semibold">Saved setup</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile?.interests.map((interest) => (
                  <span key={interest} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-cougar-cream/75">
                    {interest}
                  </span>
                ))}
              </div>
              <Link href="/resources" className="mt-6 inline-block text-sm font-medium text-cougar-gold">
                Browse resources
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-5">
      <p className="font-display text-4xl font-bold text-gradient">{value}</p>
      <p className="mt-1 text-sm text-cougar-cream/45">{label}</p>
    </div>
  );
}
