"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import {
  Award,
  Bookmark,
  BriefcaseBusiness,
  Check,
  ExternalLink,
  Heart,
  Lightbulb,
  Link2,
  MessageCircle,
  MessagesSquare,
  Share,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { useSession } from "@/components/auth/SessionProvider";
import { LogoMark } from "@/components/Logo";
import { PersonAvatar } from "@/components/feed/PersonAvatar";
import { useAccountGate } from "@/components/shell/AccountGate";
import { useEngagement } from "@/components/shell/EngagementProvider";
import { Button } from "@/components/shadcn/button";
import { Textarea } from "@/components/shadcn/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/shadcn/tooltip";
import { cn } from "@/lib/cn";
import type { CommunityPost, FeedItem, SourceLink } from "@/lib/sample-stories";
import { shareLink, storyUrl } from "@/lib/share";

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

const postTypeIcon: Record<CommunityPost["topic"], typeof Award> = {
  Hired: BriefcaseBusiness,
  Certifications: Award,
  Tips: Lightbulb,
  General: MessagesSquare,
};

/** Links in sample data point nowhere yet; keep them inert but visible. */
function SampleLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const placeholder = href === "#";
  return (
    <a
      href={href}
      target={placeholder ? undefined : "_blank"}
      rel={placeholder ? undefined : "noopener noreferrer"}
      title={placeholder ? "Sample link — real sources are added when a story is published" : undefined}
      onClick={(event: MouseEvent) => {
        if (placeholder) event.preventDefault();
      }}
      className={cn(
        "inline-flex items-center gap-1 rounded-sm font-medium text-ink-muted underline-offset-4 transition-colors hover:text-crimson-text hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50",
        className,
      )}
    >
      {children}
    </a>
  );
}

function Sources({ sources, extra }: { sources: SourceLink[]; extra?: ReactNode }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px]">
      <span className="text-ink-faint">Sources</span>
      {sources.map((source) => (
        <SampleLink key={source.label} href={source.href}>
          {source.label}
          <ExternalLink className="size-3" aria-hidden />
        </SampleLink>
      ))}
      {extra}
    </div>
  );
}

function TopicPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-6 items-center gap-1 rounded-full bg-crimson-muted px-2.5 text-xs font-semibold text-crimson-text">
      {children}
    </span>
  );
}

function ActionButton({
  label,
  icon: Icon,
  count,
  active,
  activeClass,
  onClick,
}: {
  label: string;
  icon: typeof Heart;
  count?: number;
  active?: boolean;
  activeClass?: string;
  onClick: () => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          aria-label={label}
          aria-pressed={active}
          className={cn(
            "group/action -ml-2 inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-[13px] font-medium tabular-nums text-ink-faint transition-colors",
            "hover:text-crimson-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50",
            active && activeClass,
          )}
        >
          <span className="flex size-8 items-center justify-center rounded-full transition-colors group-hover/action:bg-crimson-muted">
            <Icon className={cn("size-[18px]", active && "fill-current")} aria-hidden />
          </span>
          {count !== undefined && <span className="-ml-1">{compact.format(count)}</span>}
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
}

function CommentPanel({ itemId }: { itemId: string }) {
  const { session } = useSession();
  const { comments, addComment } = useEngagement();
  const [text, setText] = useState("");
  const list = comments[itemId] ?? [];
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const value = text.trim();
    if (!value || !session) return;
    addComment(itemId, { id: crypto.randomUUID(), author: session.displayName, text: value });
    setText("");
  }

  return (
    <div className="mt-2 rounded-xl border border-border bg-surface-muted/70 p-3">
      {list.length > 0 && (
        <ul className="mb-3 space-y-3">
          {list.map((comment) => (
            <li key={comment.id} className="flex gap-2.5">
              <PersonAvatar name={comment.author} className="size-7 text-[0.65rem]" />
              <div className="min-w-0 text-sm">
                <p className="font-semibold text-ink">{comment.author}</p>
                <p className="whitespace-pre-line break-words text-ink-muted">{comment.text}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={onSubmit} className="flex items-end gap-2">
        <Textarea
          ref={inputRef}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add a comment"
          rows={1}
          maxLength={500}
          className="min-h-9 resize-none rounded-lg border-border bg-surface text-sm"
        />
        <Button type="submit" size="sm" disabled={!text.trim()} className="rounded-full px-4">
          Reply
        </Button>
      </form>
      <p className="mt-2 text-[11px] text-ink-faint">Preview: comments are saved on this device only.</p>
    </div>
  );
}

export function FeedCard({ item, highlighted }: { item: FeedItem; highlighted?: boolean }) {
  const { requireAccount } = useAccountGate();
  const { liked, saved, requested, comments, toggle } = useEngagement();
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [shareState, setShareState] = useState<"idle" | "copied">("idle");

  const isLiked = liked.includes(item.id);
  const isSaved = saved.includes(item.id);
  const localComments = comments[item.id]?.length ?? 0;
  const title = item.kind === "post" ? `${item.author.name} on Cougar Jobs` : item.headline;

  useEffect(() => {
    if (shareState !== "copied") return;
    const timer = window.setTimeout(() => setShareState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [shareState]);

  async function onShare() {
    const result = await shareLink({ title, url: storyUrl(item.id) });
    if (result === "copied") setShareState("copied");
  }

  const actions = (
    <div className="mt-2 flex items-center justify-between pr-2 sm:max-w-md">
      <ActionButton
        label="Comment"
        icon={MessageCircle}
        count={item.comments + localComments}
        active={commentsOpen}
        onClick={() => requireAccount("to comment") && setCommentsOpen((open) => !open)}
      />
      <ActionButton
        label={isLiked ? "Unlike" : "Like"}
        icon={Heart}
        count={item.likes + (isLiked ? 1 : 0)}
        active={isLiked}
        activeClass="text-crimson-text"
        onClick={() => requireAccount("to like stories") && toggle("liked", item.id)}
      />
      <ActionButton
        label={isSaved ? "Saved" : "Save"}
        icon={Bookmark}
        active={isSaved}
        activeClass="text-crimson-text"
        onClick={() => requireAccount("to save stories for later") && toggle("saved", item.id)}
      />
      <ActionButton
        label={shareState === "copied" ? "Link copied" : "Share"}
        icon={shareState === "copied" ? Link2 : Share}
        active={shareState === "copied"}
        activeClass="text-crimson-text"
        onClick={onShare}
      />
    </div>
  );

  return (
    <article
      id={`story-${item.id}`}
      className={cn(
        "flex scroll-mt-40 gap-3 border-b border-border px-4 pb-2 pt-4 transition-colors duration-500 sm:px-5",
        highlighted ? "bg-crimson-muted/60" : "hover:bg-surface-muted/40",
      )}
    >
      {item.kind === "news" ? (
        <span className="mt-0.5 block size-10 shrink-0">
          <LogoMark />
        </span>
      ) : (
        <PersonAvatar name={item.kind === "post" ? item.author.name : item.person.name} className="mt-0.5" />
      )}

      <div className="min-w-0 flex-1">
        {item.kind === "coug-story" && (
          <>
            <Byline name={item.person.name} detail={`${item.person.headline} · ${item.person.campus}`} time={item.time} />
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <TopicPill>{item.topic}</TopicPill>
              <span className="text-xs text-ink-faint">{item.readMinutes} min read</span>
            </div>
            <h3 className="font-display mt-2 text-balance text-[17px] font-bold leading-snug tracking-[-0.015em] text-ink">
              {item.headline}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{item.summary}</p>
            <Sources
              sources={item.sources}
              extra={
                <SampleLink href={item.person.profileHref}>
                  LinkedIn
                  <ExternalLink className="size-3" aria-hidden />
                </SampleLink>
              }
            />
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-ink-faint">
              <Sparkles className="size-3.5 text-crimson-text" aria-hidden />
              Researched with AI · Reviewed by CougarJobs
            </p>
          </>
        )}

        {item.kind === "news" && (
          <>
            <Byline name="CougarJobs Journal" detail="Weekly roundup" time={item.time} verified />
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <TopicPill>{item.topic}</TopicPill>
              <span className="text-xs text-ink-faint">{item.readMinutes} min read</span>
            </div>
            <h3 className="font-display mt-2 text-balance text-[17px] font-bold leading-snug tracking-[-0.015em] text-ink">
              {item.headline}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{item.summary}</p>
            <Sources sources={item.sources} />
          </>
        )}

        {item.kind === "post" && <PostBody post={item} requested={requested.includes(item.id)} onConnect={() => requireAccount("to connect with Cougs") && toggle("requested", item.id)} />}

        {actions}
        {commentsOpen && <CommentPanel itemId={item.id} />}
      </div>
    </article>
  );
}

function Byline({ name, detail, time, verified }: { name: string; detail: string; time: string; verified?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="flex min-w-0 items-center gap-1 text-[15px] leading-5">
        <span className="truncate font-bold text-ink">{name}</span>
        {verified && (
          <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-crimson text-white" title="CougarJobs editorial">
            <Check className="size-2.5" strokeWidth={3.5} aria-hidden />
          </span>
        )}
        <span className="shrink-0 text-ink-faint">· {time}</span>
      </p>
      <p className="truncate text-[13px] leading-5 text-ink-faint">{detail}</p>
    </div>
  );
}

function PostBody({ post, requested, onConnect }: { post: CommunityPost; requested: boolean; onConnect: () => void }) {
  const Icon = postTypeIcon[post.topic];
  const own = post.id.startsWith("local-");
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <Byline
          name={post.author.name}
          detail={[post.author.headline, post.author.campus].filter(Boolean).join(" · ")}
          time={post.time}
        />
        {!own && (
          <Button
            type="button"
            size="sm"
            variant={requested ? "outline" : "default"}
            onClick={onConnect}
            aria-pressed={requested}
            className={cn(
              "h-8 shrink-0 rounded-full px-3.5 text-[13px] font-semibold",
              requested ? "border-border-strong bg-transparent text-ink-muted" : "bg-ink text-page hover:bg-ink/90",
            )}
          >
            {requested ? (
              "Requested"
            ) : (
              <>
                <UserPlus aria-hidden />
                Connect
              </>
            )}
          </Button>
        )}
      </div>
      <div className="mt-2">
        <TopicPill>
          <Icon className="size-3.5" aria-hidden />
          {post.topic}
        </TopicPill>
      </div>
      <p className="mt-2 whitespace-pre-line break-words text-[15px] leading-relaxed text-ink">{post.body}</p>
    </>
  );
}
