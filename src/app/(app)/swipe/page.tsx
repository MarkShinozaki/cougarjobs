"use client";

import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Clock, DollarSign, Flame, MapPin, Undo2, Wifi } from "lucide-react";
import { JobCard } from "@/components/JobCard";
import { jobs } from "@/lib/data";

export default function SwipePage() {
  const [jobStack, setJobStack] = useState(jobs);
  const [likedJobs, setLikedJobs] = useState<string[]>([]);
  const [history, setHistory] = useState<typeof jobs>([]);

  const handleSwipe = useCallback(
    (direction: "left" | "right" | "up") => {
      const currentJob = jobStack[0];
      if (!currentJob) return;

      setHistory((prev) => [currentJob, ...prev]);
      setJobStack((prev) => prev.slice(1));

      if (direction === "right" || direction === "up") {
        setLikedJobs((prev) => [...prev, currentJob.id]);
      }
    },
    [jobStack]
  );

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const lastJob = history[0];
    setHistory((prev) => prev.slice(1));
    setJobStack((prev) => [lastJob, ...prev]);
    setLikedJobs((prev) => prev.filter((id) => id !== lastJob.id));
  }, [history]);

  const resetStack = useCallback(() => {
    setJobStack(jobs);
    setHistory([]);
    setLikedJobs([]);
  }, []);

  const current = jobStack[0];
  const liked = jobs.filter((job) => likedJobs.includes(job.id));

  return (
    <div className="px-4 pt-4 lg:px-10 lg:py-10">
      <div className="mb-3 flex items-center justify-between lg:hidden">
        <p className="text-sm text-cougar-cream/55">
          {jobStack.length} left · {likedJobs.length} liked
        </p>
        <button
          type="button"
          onClick={handleUndo}
          disabled={history.length === 0}
          aria-label="Undo last swipe"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 disabled:opacity-30"
        >
          <Undo2 className="h-5 w-5" />
        </button>
      </div>

      <div className="mb-8 hidden items-end justify-between lg:flex">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-cougar-gold">Deck</p>
          <h1 className="mt-2 font-display text-5xl font-bold">Job swipe</h1>
          <p className="mt-2 text-cougar-cream/55">
            {jobStack.length} remaining · {likedJobs.length} liked
          </p>
        </div>
        <button
          type="button"
          onClick={handleUndo}
          disabled={history.length === 0}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm disabled:opacity-30"
        >
          <Undo2 className="h-4 w-4" />
          Undo
        </button>
      </div>

      {jobStack.length === 0 ? (
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-cougar-crimson to-cougar-gold">
            <Flame className="h-12 w-12 text-white" />
          </div>
          <h2 className="font-display text-3xl font-bold">You’ve seen this deck.</h2>
          <p className="mt-2 text-cougar-cream/55">You liked {likedJobs.length} roles.</p>
          <button
            type="button"
            onClick={resetStack}
            className="mt-6 rounded-full bg-cougar-crimson px-6 py-3 font-semibold"
          >
            Start over
          </button>
        </div>
      ) : (
        <div className="lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-start lg:gap-8">
          <div>
            <div className="relative mx-auto h-[calc(100dvh-250px)] max-w-lg lg:h-[680px]">
              <AnimatePresence>
                {jobStack.slice(0, 3).map((job, index) => (
                  <JobCard key={job.id} job={job} onSwipe={handleSwipe} isTop={index === 0} index={index} />
                ))}
              </AnimatePresence>
            </div>
            <p className="mt-4 text-center text-sm text-cougar-cream/40 lg:hidden">
              Right to like · Left to pass · Up to super like
            </p>
          </div>

          {current ? (
            <aside className="hidden lg:flex lg:flex-col lg:gap-5">
              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm uppercase tracking-[0.16em] text-cougar-gold">{current.type}</p>
                  {current.remote ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">
                      <Wifi className="h-4 w-4" />
                      Remote
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-4 font-display text-4xl font-bold">{current.title}</h2>
                <p className="mt-2 text-xl text-cougar-cream/80">{current.company}</p>
                <div className="mt-5 flex flex-wrap gap-4 text-sm text-cougar-cream/55">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {current.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <DollarSign className="h-4 w-4" />
                    {current.salary}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {current.posted}
                  </span>
                </div>
                <p className="mt-6 leading-relaxed text-cougar-cream/75">{current.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {current.requirements.map((requirement) => (
                    <span key={requirement} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-cougar-cream/70">
                      {requirement}
                    </span>
                  ))}
                </div>
                <p className="mt-8 text-sm text-cougar-cream/40">
                  Drag the card, or use the buttons. Right likes, left passes, up is a super like.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 p-6">
                <h3 className="font-display text-xl font-semibold">Liked · {liked.length}</h3>
                {liked.length === 0 ? (
                  <p className="mt-3 text-sm text-cougar-cream/45">Save a role with the heart. It will land here.</p>
                ) : (
                  <ul className="mt-3 divide-y divide-white/10">
                    {liked.map((job) => (
                      <li key={job.id} className="py-3">
                        <p className="font-medium">{job.title}</p>
                        <p className="text-sm text-cougar-cream/45">{job.company}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </aside>
          ) : null}
        </div>
      )}

    </div>
  );
}
