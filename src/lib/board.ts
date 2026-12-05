/**
 * Pipeline board (Huntr-style). Preview only: saved to this browser's
 * localStorage per signed-in session until the private database exists.
 * Seed companies, roles, and organizations are fictional samples.
 */

export const STAGES = [
  { id: "wishlist", label: "Wishlist", dot: "bg-ink-faint" },
  { id: "applied", label: "Applied", dot: "bg-sky-500" },
  { id: "interview", label: "Interview", dot: "bg-amber-500" },
  { id: "offer", label: "Offer", dot: "bg-emerald-500" },
  { id: "rejected", label: "Rejected", dot: "bg-crimson" },
] as const;

export type StageId = (typeof STAGES)[number]["id"];

export type BoardJob = {
  id: string;
  role: string;
  company: string;
  location: string;
  stage: StageId;
  /** YYYY-MM-DD */
  added: string;
  link?: string;
};

export type WatchItem = { id: string; name: string; detail: string };

export type BoardState = {
  jobs: BoardJob[];
  companies: WatchItem[];
  organizations: WatchItem[];
};

export const sampleBoard: BoardState = {
  jobs: [
    { id: "j1", role: "Product Design Intern", company: "Evergreen Analytics", location: "Seattle, WA", stage: "wishlist", added: "2026-12-01" },
    { id: "j2", role: "Junior Data Analyst", company: "Cascade Health", location: "Spokane, WA", stage: "wishlist", added: "2026-11-29" },
    { id: "j3", role: "Software Engineer I", company: "Palouse Robotics", location: "Pullman, WA", stage: "applied", added: "2026-11-24" },
    { id: "j4", role: "Marketing Coordinator", company: "Rainier Outdoor Co.", location: "Portland, OR", stage: "applied", added: "2026-11-20" },
    { id: "j5", role: "Cloud Support Associate", company: "Northbank Cloud", location: "Remote · WA", stage: "applied", added: "2026-11-18" },
    { id: "j6", role: "Civil Engineer EIT", company: "Columbia Basin Partners", location: "Kennewick, WA", stage: "interview", added: "2026-11-12" },
    { id: "j7", role: "UX Research Intern", company: "Pike Street Labs", location: "Seattle, WA", stage: "interview", added: "2026-11-08" },
    { id: "j8", role: "Business Analyst", company: "Boise Fintech", location: "Boise, ID", stage: "offer", added: "2026-10-30" },
    { id: "j9", role: "Sales Development Rep", company: "Summit SaaS", location: "Bellevue, WA", stage: "rejected", added: "2026-10-22" },
  ],
  companies: [
    { id: "c1", name: "Evergreen Analytics", detail: "Data & AI · Seattle, WA" },
    { id: "c2", name: "Palouse Robotics", detail: "Hardware · Pullman, WA" },
    { id: "c3", name: "Cascade Health", detail: "Healthcare · Spokane, WA" },
    { id: "c4", name: "Rainier Outdoor Co.", detail: "Retail · Portland, OR" },
  ],
  organizations: [
    { id: "o1", name: "Coug Product Club", detail: "Student org · Pullman" },
    { id: "o2", name: "Women in Engineering Circle", detail: "Professional group · Online" },
    { id: "o3", name: "Seattle Coug Alumni Meetup", detail: "Alumni group · Seattle" },
  ],
};

export function boardKey(sessionId: string) {
  return `cougarjobs.board.v1.${sessionId}`;
}

export function loadBoard(sessionId: string): BoardState {
  if (typeof window === "undefined") return sampleBoard;
  try {
    const raw = localStorage.getItem(boardKey(sessionId));
    if (!raw) return sampleBoard;
    const parsed = JSON.parse(raw) as Partial<BoardState>;
    const stageIds = STAGES.map((stage) => stage.id as string);
    return {
      jobs: Array.isArray(parsed.jobs) ? parsed.jobs.filter((job) => stageIds.includes(job.stage)) : sampleBoard.jobs,
      companies: Array.isArray(parsed.companies) ? parsed.companies : sampleBoard.companies,
      organizations: Array.isArray(parsed.organizations) ? parsed.organizations : sampleBoard.organizations,
    };
  } catch {
    return sampleBoard;
  }
}

export function saveBoard(sessionId: string, state: BoardState) {
  try {
    localStorage.setItem(boardKey(sessionId), JSON.stringify(state));
  } catch {
    /* storage unavailable: changes last for this visit only */
  }
}

export function todayIso() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function formatAdded(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(y, m - 1, d));
}

/** Move a job to a stage, optionally placing it before another card. */
export function moveJob(jobs: BoardJob[], id: string, stage: StageId, beforeId?: string): BoardJob[] {
  const job = jobs.find((item) => item.id === id);
  if (!job || id === beforeId) return jobs;
  const rest = jobs.filter((item) => item.id !== id);
  const moved = { ...job, stage };
  const index = beforeId ? rest.findIndex((item) => item.id === beforeId) : -1;
  if (index === -1) {
    // Append after the last card in the target stage, keeping stage groups tidy.
    let last = -1;
    rest.forEach((item, i) => {
      if (item.stage === stage) last = i;
    });
    const at = last === -1 ? rest.length : last + 1;
    return [...rest.slice(0, at), moved, ...rest.slice(at)];
  }
  return [...rest.slice(0, index), moved, ...rest.slice(index)];
}
