"use client";

import { useMemo, useState } from "react";
import { BookOpen, ExternalLink, FileText, Video, Wrench } from "lucide-react";
import { resources } from "@/lib/data";
import type { Resource } from "@/types";

const typeIcons = {
  Article: FileText,
  Video: Video,
  Course: BookOpen,
  Tool: Wrench,
};

export default function ResourcesPage() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(resources.map((resource) => resource.category)))],
    []
  );
  const [category, setCategory] = useState("All");
  const visible = category === "All" ? resources : resources.filter((resource) => resource.category === category);

  return (
    <>
      <div className="px-5 pt-5 lg:hidden">
        <p className="text-sm text-cougar-cream/50">{visible.length} guides</p>
        <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm ${
                category === item ? "bg-cougar-crimson text-white" : "bg-white/10 text-cougar-cream/70"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-4 overflow-hidden rounded-3xl border border-white/10">
          {visible.map((resource) => {
            const Icon = typeIcons[resource.type];
            return (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border-b border-white/10 px-4 py-4 last:border-b-0"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cougar-crimson/20 text-cougar-crimson">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{resource.title}</span>
                  <span className="mt-0.5 block truncate text-sm text-cougar-cream/45">{resource.category}</span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-cougar-cream/30" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="hidden px-10 py-10 lg:block">
        <div className="max-w-6xl">
          <p className="text-sm uppercase tracking-[0.18em] text-cougar-gold">Library</p>
          <div className="mt-2 flex items-end justify-between gap-6">
            <h1 className="font-display text-5xl font-bold">Job resources</h1>
            <p className="text-sm text-cougar-cream/45">{visible.length} showing</p>
          </div>
        </div>

        <div className="mt-10 flex max-w-6xl items-start gap-8">
          <aside className="sticky top-8 w-56 shrink-0">
            <p className="text-xs uppercase tracking-[0.16em] text-cougar-cream/40">Category</p>
            <div className="mt-3 flex flex-col gap-1">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-xl px-3 py-2.5 text-left text-sm ${
                    category === item ? "bg-cougar-crimson text-white" : "text-cougar-cream/70 hover:bg-white/5"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </aside>

          <div className="grid min-w-0 flex-1 grid-cols-2 gap-4">
            {visible.map((resource) => (
              <ResourceTile key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function ResourceTile({ resource }: { resource: Resource }) {
  const Icon = typeIcons[resource.type];
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cougar-crimson/20 text-cougar-crimson">
          <Icon className="h-6 w-6" />
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-cougar-cream/50">{resource.type}</span>
      </div>
      <h2 className="mt-5 font-display text-2xl font-semibold group-hover:text-cougar-gold">{resource.title}</h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-cougar-cream/55">{resource.description}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm text-cougar-cream/40">
        {resource.category}
        <ExternalLink className="h-4 w-4" />
      </span>
    </a>
  );
}
