"use client";

import { useEffect, useMemo, useState } from "react";
import { FlaskConical, SearchX } from "lucide-react";
import { Composer } from "@/components/feed/Composer";
import { FeedCard } from "@/components/feed/FeedCard";
import { FeedSearch, RightRail } from "@/components/feed/RightRail";
import { useEngagement } from "@/components/shell/EngagementProvider";
import { Tabs, TabsList, TabsTrigger } from "@/components/shadcn/tabs";
import { cn } from "@/lib/cn";
import { COMPOSE_EVENT } from "@/lib/events";
import {
  allFeedItems,
  feedTabs,
  itemsForTab,
  searchText,
  type FeedItem,
  type FeedTab,
} from "@/lib/sample-stories";

export function HomeFeed() {
  const { posts } = useEngagement();
  const [tab, setTab] = useState<FeedTab>("coug-stories");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState<string | null>(null);

  const current = feedTabs.find((item) => item.id === tab) ?? feedTabs[0];

  // "Share a win" in the nav rail: open Community and focus the composer.
  useEffect(() => {
    function compose() {
      setTab("community");
      setFilter("All");
      setQuery("");
      window.setTimeout(() => document.getElementById("composer-input")?.focus(), 50);
    }
    if (new URLSearchParams(window.location.search).get("compose")) compose();
    document.addEventListener(COMPOSE_EVENT, compose);
    return () => document.removeEventListener(COMPOSE_EVENT, compose);
  }, []);

  // Shared links look like /?story=cs-1: open the right tab and point at the story.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("story");
    if (!id) return;
    const match = allFeedItems.find((item) => item.id === id);
    if (!match) return;
    setTab(match.kind === "coug-story" ? "coug-stories" : match.kind === "news" ? "wsu-news" : "community");
    setHighlight(id);
    const scroll = window.setTimeout(() => {
      document.getElementById(`story-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    const fade = window.setTimeout(() => setHighlight(null), 2600);
    return () => {
      window.clearTimeout(scroll);
      window.clearTimeout(fade);
    };
  }, []);

  const items = useMemo<FeedItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return [...posts, ...allFeedItems].filter((item) => searchText(item).toLowerCase().includes(q));
    }
    const base = tab === "community" ? [...posts, ...itemsForTab(tab)] : itemsForTab(tab);
    return filter === "All" ? base : base.filter((item) => item.topic === filter);
  }, [tab, filter, query, posts]);

  function changeTab(next: string) {
    setTab(next as FeedTab);
    setFilter("All");
    setQuery("");
    window.scrollTo({ top: 0 });
  }

  const searching = query.trim().length > 0;

  return (
    <div className="flex justify-center gap-8 lg:px-6">
      <section aria-label="Feed" className="min-h-screen w-full min-w-0 max-w-[640px] border-border bg-surface/70 sm:border-x">
        <div className="sticky top-14 z-20 border-b border-border bg-surface/85 backdrop-blur-xl backdrop-saturate-150 md:top-0">
          <div className="flex items-center justify-between gap-3 px-4 pb-1 pt-3 sm:px-5">
            <h1 className="font-display text-xl font-bold tracking-[-0.03em] text-ink">Home</h1>
            <span
              className="inline-flex items-center gap-1 rounded-full border border-sample-border bg-sample-bg px-2.5 py-0.5 text-[11px] font-semibold text-sample-fg"
              title="Every person and story here is a fictional placeholder"
            >
              <FlaskConical className="size-3" aria-hidden />
              Sample stories
            </span>
          </div>

          <div className="px-4 py-2 sm:px-5 lg:hidden">
            <FeedSearch query={query} onQueryChange={setQuery} />
          </div>

          <Tabs value={tab} onValueChange={changeTab} className="gap-0">
            <TabsList variant="line" className="h-auto w-full gap-0 p-0">
              {feedTabs.map((item) => (
                <TabsTrigger
                  key={item.id}
                  value={item.id}
                  className="h-[50px] flex-1 rounded-none border-0 px-1 focus-visible:bg-surface-muted focus-visible:ring-0 focus-visible:outline-none text-[15px] font-semibold text-ink-faint transition-colors after:hidden hover:bg-surface-muted/70 hover:text-ink data-[state=active]:text-ink dark:text-ink-faint dark:data-[state=active]:text-ink"
                >
                  <span className="relative inline-flex h-full items-center">
                    {item.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-crimson transition-opacity",
                        tab === item.id && !searching ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {searching ? (
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 text-sm sm:px-5">
            <p className="text-ink-muted">
              {items.length} {items.length === 1 ? "result" : "results"} for{" "}
              <span className="font-semibold text-ink">&ldquo;{query.trim()}&rdquo;</span> across all tabs
            </p>
            <button type="button" onClick={() => setQuery("")} className="font-semibold text-crimson-text hover:underline">
              Clear
            </button>
          </div>
        ) : (
          <div className="border-b border-border">
            <p className="px-4 pt-3 text-[13px] leading-relaxed text-ink-faint sm:px-5">{current.description}</p>
            <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 sm:px-5" role="group" aria-label="Filter">
              {current.filters.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={filter === name}
                  onClick={() => setFilter(name)}
                  className={cn(
                    "inline-flex h-8 shrink-0 items-center rounded-full border px-3.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50",
                    filter === name
                      ? "border-ink bg-ink text-page"
                      : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "community" && !searching && <Composer />}

        {items.length > 0 ? (
          <div>
            {items.map((item) => (
              <FeedCard key={item.id} item={item} highlighted={highlight === item.id} />
            ))}
            <p className="px-6 py-10 text-center text-sm text-ink-faint">You&rsquo;re all caught up.</p>
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-surface-muted text-ink-faint">
              <SearchX className="size-5" aria-hidden />
            </span>
            <p className="font-display mt-4 text-lg font-bold text-ink">Nothing here yet</p>
            <p className="mt-1 max-w-xs text-sm text-ink-muted">Try another filter or search term.</p>
          </div>
        )}
      </section>

      <aside className="hidden w-[330px] shrink-0 lg:block xl:w-[350px]">
        <div className="no-scrollbar sticky top-0 max-h-screen overflow-y-auto pt-3">
          <RightRail query={query} onQueryChange={setQuery} />
        </div>
      </aside>
    </div>
  );
}
