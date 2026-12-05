"use client";

import Link from "next/link";
import { ArrowRight, Search, SquareKanban, X } from "lucide-react";
import { useSession } from "@/components/auth/SessionProvider";
import { useAccountGate } from "@/components/shell/AccountGate";
import { Button } from "@/components/shadcn/button";
import { Input } from "@/components/shadcn/input";
import { trendingTopics } from "@/lib/sample-stories";

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-border bg-surface ${className}`}>{children}</section>;
}

export function FeedSearch({ query, onQueryChange }: { query: string; onQueryChange: (value: string) => void }) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-faint" aria-hidden />
      <Input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search Cougar Jobs"
        aria-label="Search stories and posts"
        className="h-11 rounded-full border-border bg-surface-muted pl-11 pr-10 text-[15px] shadow-none focus-visible:bg-surface md:text-[15px] [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          onClick={() => onQueryChange("")}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-crimson text-white"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      )}
    </div>
  );
}

export function RightRail({ query, onQueryChange }: { query: string; onQueryChange: (value: string) => void }) {
  const { session } = useSession();
  const { openSignup } = useAccountGate();

  return (
    <div className="space-y-4">
      <FeedSearch query={query} onQueryChange={onQueryChange} />

      {session ? (
        <Panel className="p-5">
          <div className="flex items-center gap-2 text-crimson-text">
            <SquareKanban className="size-4" aria-hidden />
            <p className="text-xs font-semibold uppercase tracking-[0.12em]">Your pipeline</p>
          </div>
          <h2 className="font-display mt-2 text-lg font-bold tracking-[-0.02em] text-ink">
            Keep every application moving
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            Track roles from wishlist to offer, plus the companies and orgs you like.
          </p>
          <Button asChild className="mt-4 h-10 w-full rounded-full font-semibold">
            <Link href="/board">
              Open my board
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </Panel>
      ) : (
        <Panel className="overflow-hidden">
          <div className="bg-linear-to-br from-crimson to-crimson-dark px-5 pb-5 pt-5 text-white">
            <h2 className="font-display text-xl font-bold leading-tight tracking-[-0.02em]">New to Cougar Jobs?</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/85">
              Join to like, save, and comment on stories, post your wins, and connect with Cougs.
            </p>
          </div>
          <div className="space-y-2.5 p-5">
            <Button onClick={() => openSignup()} className="h-10 w-full rounded-full font-semibold">
              Create account
            </Button>
            <Button asChild variant="outline" className="h-10 w-full rounded-full border-border-strong bg-transparent font-semibold text-ink">
              <Link href="/signin">Sign in</Link>
            </Button>
          </div>
        </Panel>
      )}

      <Panel className="py-3">
        <h2 className="font-display px-5 pb-1 pt-1 text-lg font-bold tracking-[-0.02em] text-ink">
          Trending among Cougs
        </h2>
        <ul>
          {trendingTopics.map((topic) => (
            <li key={topic.tag}>
              <button
                type="button"
                onClick={() => onQueryChange(topic.query)}
                className="block w-full px-5 py-2.5 text-left transition-colors hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-none"
              >
                <span className="block text-xs text-ink-faint">{topic.label}</span>
                <span className="block text-[15px] font-bold text-ink">#{topic.tag}</span>
                <span className="block text-xs text-ink-faint">{topic.posts}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="px-5 pt-1 text-[11px] text-ink-faint">Sample topics for preview.</p>
      </Panel>

      <RailFooter />
    </div>
  );
}

export function RailFooter() {
  return (
    <footer className="px-2 pb-6 text-xs leading-relaxed text-ink-faint">
      <nav aria-label="More" className="flex flex-wrap gap-x-3 gap-y-1">
        <Link href="/about" className="hover:underline">About</Link>
        <Link href="/jobs" className="hover:underline">Jobs</Link>
        <Link href="/network" className="hover:underline">Network</Link>
        <a href="https://github.com/MarkShinozaki/cougarjobs" target="_blank" rel="noopener noreferrer" className="hover:underline">
          Open source
        </a>
      </nav>
      <p className="mt-2">
        Independent project. Not affiliated with Washington State University.
      </p>
      <p className="mt-1">© {new Date().getFullYear()} Cougar Jobs</p>
    </footer>
  );
}
