"use client";

import { useState, type FormEvent } from "react";
import { Award, BriefcaseBusiness, Lightbulb, MessagesSquare } from "lucide-react";
import { AccountAvatar } from "@/components/AccountAvatar";
import { useSession } from "@/components/auth/SessionProvider";
import { PersonAvatar } from "@/components/feed/PersonAvatar";
import { useAccountGate } from "@/components/shell/AccountGate";
import { useEngagement } from "@/components/shell/EngagementProvider";
import { Button } from "@/components/shadcn/button";
import { Textarea } from "@/components/shadcn/textarea";
import { cn } from "@/lib/cn";
import type { CommunityPost } from "@/lib/sample-stories";

const postTypes: { id: CommunityPost["topic"]; label: string; icon: typeof Award }[] = [
  { id: "Hired", label: "Got hired", icon: BriefcaseBusiness },
  { id: "Certifications", label: "Certification", icon: Award },
  { id: "Tips", label: "Tip", icon: Lightbulb },
  { id: "General", label: "General", icon: MessagesSquare },
];

const MAX = 600;

export function Composer() {
  const { session } = useSession();
  const { requireAccount } = useAccountGate();
  const { addPost } = useEngagement();
  const [text, setText] = useState("");
  const [topic, setTopic] = useState<CommunityPost["topic"]>("Hired");

  if (!session) {
    return (
      <div className="flex gap-3 border-b border-border px-4 py-4 sm:px-5">
        <PersonAvatar name="You" className="opacity-80" />
        <button
          type="button"
          onClick={() => requireAccount("to post in Community")}
          className="flex h-11 flex-1 items-center rounded-full border border-border bg-surface-muted px-4 text-left text-[15px] text-ink-faint transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50"
        >
          Share a win, a certification, or a tip…
        </button>
      </div>
    );
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const body = text.trim();
    if (!body || !session) return;
    const detail = [session.affiliation, session.campus].filter(Boolean).join(" · ");
    addPost({
      id: `local-${crypto.randomUUID()}`,
      kind: "post",
      topic,
      author: {
        name: session.displayName,
        headline: detail || "Cougar Jobs member",
        campus: session.campus ?? "",
        profileHref: "#",
      },
      body,
      time: "now",
      likes: 0,
      comments: 0,
    });
    setText("");
  }

  return (
    <form onSubmit={onSubmit} className="flex gap-3 border-b border-border px-4 py-4 sm:px-5">
      <AccountAvatar session={session} className="size-10 shrink-0 rounded-full text-[0.8rem]" />
      <div className="min-w-0 flex-1">
        <Textarea
          id="composer-input"
          value={text}
          onChange={(event) => setText(event.target.value.slice(0, MAX))}
          placeholder="Share a win, a certification, or a tip…"
          rows={2}
          className="min-h-12 resize-none border-0 bg-transparent px-0 py-2 text-[17px] shadow-none md:text-[17px] placeholder:text-ink-faint focus-visible:ring-0 dark:bg-transparent"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
          <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1" role="radiogroup" aria-label="Post type">
            {postTypes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={topic === id}
                onClick={() => setTopic(id)}
                className={cn(
                  "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50",
                  topic === id
                    ? "border-crimson/40 bg-crimson-muted text-crimson-text"
                    : "border-border text-ink-muted hover:text-ink",
                )}
              >
                <Icon className="size-3.5" aria-hidden />
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {text.length > MAX - 100 && (
              <span className="text-xs tabular-nums text-ink-faint">{MAX - text.length}</span>
            )}
            <Button type="submit" disabled={!text.trim()} className="h-9 rounded-full px-5 font-semibold">
              Post
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
