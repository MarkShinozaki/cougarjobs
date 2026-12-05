"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CommunityPost } from "@/lib/sample-stories";

/**
 * Likes, saves, connection requests, comments, and posts made while signed in.
 * Preview only: everything is kept in this browser's localStorage until the
 * real database and gateway exist.
 */
const STORAGE_KEY = "cougarjobs.engagement.v1";

export type LocalComment = { id: string; author: string; text: string };

type EngagementState = {
  liked: string[];
  saved: string[];
  requested: string[];
  comments: Record<string, LocalComment[]>;
  posts: CommunityPost[];
};

const empty: EngagementState = { liked: [], saved: [], requested: [], comments: {}, posts: [] };

function load(): EngagementState {
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<EngagementState>;
    return {
      liked: Array.isArray(parsed.liked) ? parsed.liked : [],
      saved: Array.isArray(parsed.saved) ? parsed.saved : [],
      requested: Array.isArray(parsed.requested) ? parsed.requested : [],
      comments: parsed.comments && typeof parsed.comments === "object" ? parsed.comments : {},
      posts: Array.isArray(parsed.posts) ? parsed.posts : [],
    };
  } catch {
    return empty;
  }
}

type ListKey = "liked" | "saved" | "requested";

type EngagementContextValue = EngagementState & {
  toggle: (list: ListKey, id: string) => void;
  addComment: (itemId: string, comment: LocalComment) => void;
  addPost: (post: CommunityPost) => void;
};

const EngagementContext = createContext<EngagementContextValue | null>(null);

export function EngagementProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<EngagementState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }, [state]);

  const toggle = useCallback((list: ListKey, id: string) => {
    setState((current) => {
      const has = current[list].includes(id);
      return { ...current, [list]: has ? current[list].filter((x) => x !== id) : [...current[list], id] };
    });
  }, []);

  const addComment = useCallback((itemId: string, comment: LocalComment) => {
    setState((current) => ({
      ...current,
      comments: { ...current.comments, [itemId]: [...(current.comments[itemId] ?? []), comment] },
    }));
  }, []);

  const addPost = useCallback((post: CommunityPost) => {
    setState((current) => ({ ...current, posts: [post, ...current.posts] }));
  }, []);

  const value = useMemo(() => ({ ...state, toggle, addComment, addPost }), [state, toggle, addComment, addPost]);

  return <EngagementContext.Provider value={value}>{children}</EngagementContext.Provider>;
}

export function useEngagement() {
  const value = useContext(EngagementContext);
  if (!value) throw new Error("useEngagement must be used within EngagementProvider");
  return value;
}
