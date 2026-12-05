"use client";

import { useEffect, useState, type DragEvent, type FormEvent } from "react";
import {
  Building2,
  ExternalLink,
  Lock,
  MoreHorizontal,
  Plus,
  SquareKanban,
  Trash2,
  UsersRound,
} from "lucide-react";
import { useSession } from "@/components/auth/SessionProvider";
import { useAccountGate } from "@/components/shell/AccountGate";
import { Button } from "@/components/shadcn/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/shadcn/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/shadcn/dropdown-menu";
import { Input } from "@/components/shadcn/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shadcn/tabs";
import { cn } from "@/lib/cn";
import {
  STAGES,
  formatAdded,
  loadBoard,
  moveJob,
  sampleBoard,
  saveBoard,
  todayIso,
  type BoardJob,
  type BoardState,
  type StageId,
  type WatchItem,
} from "@/lib/board";

type BoardTab = "pipeline" | "companies" | "organizations";

const tabs: { id: BoardTab; label: string }[] = [
  { id: "pipeline", label: "Pipeline" },
  { id: "companies", label: "Companies" },
  { id: "organizations", label: "Organizations" },
];

function Monogram({ name, className }: { name: string; className?: string }) {
  const letters = name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-crimson-muted text-xs font-bold tracking-wide text-crimson-text",
        className,
      )}
      aria-hidden
    >
      {letters || "•"}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Pipeline                                                            */
/* ------------------------------------------------------------------ */

function JobCard({
  job,
  readOnly,
  dragging,
  dropTarget,
  onDragStart,
  onDragEnd,
  onDragOverCard,
  onDropOnCard,
  onMove,
  onDelete,
}: {
  job: BoardJob;
  readOnly?: boolean;
  dragging?: boolean;
  dropTarget?: boolean;
  onDragStart?: (event: DragEvent) => void;
  onDragEnd?: () => void;
  onDragOverCard?: (event: DragEvent) => void;
  onDropOnCard?: (event: DragEvent) => void;
  onMove?: (stage: StageId) => void;
  onDelete?: () => void;
}) {
  return (
    <div
      draggable={!readOnly}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOverCard}
      onDrop={onDropOnCard}
      className={cn(
        "group relative rounded-xl border border-border bg-surface p-3 shadow-xs transition-[box-shadow,opacity,transform,border-color] duration-150",
        !readOnly && "cursor-grab hover:border-border-strong hover:shadow-sm active:cursor-grabbing",
        dragging && "opacity-40",
        dropTarget && "before:absolute before:inset-x-2 before:-top-[7px] before:h-0.5 before:rounded-full before:bg-crimson",
      )}
    >
      <div className="flex items-center gap-2">
        <Monogram name={job.company} className="size-7 rounded-lg text-[10px]" />
        <p className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink-muted">{job.company}</p>
        {!readOnly && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label={`Options for ${job.role}`}
                className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-md bg-surface text-ink-faint opacity-100 shadow-xs ring-1 ring-border transition hover:bg-surface-muted hover:text-ink focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50 md:opacity-0 md:group-hover:opacity-100 data-[state=open]:opacity-100"
              >
                <MoreHorizontal className="size-4" aria-hidden />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44 rounded-xl">
              <DropdownMenuLabel className="text-xs font-medium text-ink-faint">Move to</DropdownMenuLabel>
              {STAGES.filter((stage) => stage.id !== job.stage).map((stage) => (
                <DropdownMenuItem key={stage.id} onSelect={() => onMove?.(stage.id)}>
                  <span className={cn("size-2 rounded-full", stage.dot)} aria-hidden />
                  {stage.label}
                </DropdownMenuItem>
              ))}
              {job.link && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href={job.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink aria-hidden />
                      Open posting
                    </a>
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={onDelete}>
                <Trash2 aria-hidden />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <p className="mt-2 text-sm font-semibold leading-snug text-ink">{job.role}</p>
      <div className="mt-3 flex items-center justify-between gap-2 text-xs text-ink-faint">
        <span className="truncate">{job.location}</span>
        <span className="shrink-0 tabular-nums">{formatAdded(job.added)}</span>
      </div>
    </div>
  );
}

function Pipeline({
  jobs,
  readOnly,
  onChange,
  onAdd,
}: {
  jobs: BoardJob[];
  readOnly?: boolean;
  onChange?: (jobs: BoardJob[]) => void;
  onAdd?: (stage: StageId) => void;
}) {
  const [dragId, setDragId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<StageId | null>(null);
  const [overCard, setOverCard] = useState<string | null>(null);

  function reset() {
    setDragId(null);
    setOverStage(null);
    setOverCard(null);
  }

  function drop(stage: StageId, beforeId?: string) {
    if (dragId && onChange) onChange(moveJob(jobs, dragId, stage, beforeId));
    reset();
  }

  return (
    <div className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 xl:overflow-visible">
      <div className="grid min-w-max auto-cols-[min(272px,78vw)] grid-flow-col gap-3 xl:min-w-0 xl:grid-flow-row xl:grid-cols-5 xl:gap-2.5">
        {STAGES.map((stage) => {
          const cards = jobs.filter((job) => job.stage === stage.id);
          const isOver = overStage === stage.id && dragId !== null;
          return (
            <section
              key={stage.id}
              aria-label={stage.label}
              onDragOver={(event) => {
                if (readOnly || !dragId) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                if (overStage !== stage.id) setOverStage(stage.id);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setOverStage(null);
                  setOverCard(null);
                }
              }}
              onDrop={(event) => {
                event.preventDefault();
                drop(stage.id);
              }}
              className={cn(
                "flex min-h-[420px] min-w-0 flex-col rounded-2xl border border-border bg-surface-muted/60 p-2 transition-colors",
                isOver && "border-crimson/40 bg-crimson-muted/40",
              )}
            >
              <header className="flex items-center justify-between px-1.5 pb-2.5 pt-1">
                <div className="flex items-center gap-2">
                  <span className={cn("size-2 rounded-full", stage.dot)} aria-hidden />
                  <h3 className="text-sm font-semibold text-ink">{stage.label}</h3>
                  <span className="rounded-full bg-surface px-1.5 text-xs font-semibold tabular-nums text-ink-faint">
                    {cards.length}
                  </span>
                </div>
                {!readOnly && (
                  <button
                    type="button"
                    onClick={() => onAdd?.(stage.id)}
                    aria-label={`Add a job to ${stage.label}`}
                    className="flex size-7 items-center justify-center rounded-md text-ink-faint transition-colors hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50"
                  >
                    <Plus className="size-4" aria-hidden />
                  </button>
                )}
              </header>
              <div className="flex flex-1 flex-col gap-2">
                {cards.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    readOnly={readOnly}
                    dragging={dragId === job.id}
                    dropTarget={overCard === job.id && dragId !== job.id}
                    onDragStart={(event) => {
                      event.dataTransfer.effectAllowed = "move";
                      event.dataTransfer.setData("text/plain", job.id);
                      setDragId(job.id);
                    }}
                    onDragEnd={reset}
                    onDragOverCard={(event) => {
                      if (!dragId) return;
                      event.preventDefault();
                      if (overCard !== job.id) setOverCard(job.id);
                    }}
                    onDropOnCard={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      drop(stage.id, job.id);
                    }}
                    onMove={(next) => onChange?.(moveJob(jobs, job.id, next))}
                    onDelete={() => onChange?.(jobs.filter((item) => item.id !== job.id))}
                  />
                ))}
                {cards.length === 0 && (
                  <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-border-strong/70 px-3 py-8 text-center text-xs text-ink-faint">
                    {readOnly ? "Nothing here yet" : "Drag a card here"}
                  </div>
                )}
                {!readOnly && cards.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onAdd?.(stage.id)}
                    className="mt-0.5 flex h-9 items-center gap-1.5 rounded-lg px-2 text-[13px] font-medium text-ink-faint transition-colors hover:bg-surface hover:text-ink"
                  >
                    <Plus className="size-3.5" aria-hidden />
                    Add job
                  </button>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function AddJobDialog({
  open,
  stage,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  stage: StageId;
  onOpenChange: (open: boolean) => void;
  onSave: (job: Omit<BoardJob, "id" | "added">) => void;
}) {
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [link, setLink] = useState("");
  const [selected, setSelected] = useState<StageId>(stage);

  useEffect(() => {
    if (!open) return;
    setRole("");
    setCompany("");
    setLocation("");
    setLink("");
    setSelected(stage);
  }, [open, stage]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!role.trim() || !company.trim()) return;
    const url = link.trim();
    onSave({
      role: role.trim(),
      company: company.trim(),
      location: location.trim() || "Location TBD",
      stage: selected,
      link: /^https?:\/\//i.test(url) ? url : undefined,
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-md">
        <form onSubmit={onSubmit} className="space-y-5">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold tracking-[-0.02em] text-ink">Add a job</DialogTitle>
            <DialogDescription>Track a role you&rsquo;re interested in or have applied to.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3.5">
            <Field label="Role" required>
              <Input value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Software Engineer I" autoFocus />
            </Field>
            <Field label="Company" required>
              <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Evergreen Analytics" />
            </Field>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field label="Location">
                <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Seattle, WA" />
              </Field>
              <Field label="Posting link">
                <Input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://" inputMode="url" />
              </Field>
            </div>
            <fieldset>
              <legend className="mb-1.5 text-sm font-medium text-ink">Stage</legend>
              <div className="flex flex-wrap gap-1.5">
                {STAGES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected === item.id}
                    onClick={() => setSelected(item.id)}
                    className={cn(
                      "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-colors",
                      selected === item.id
                        ? "border-ink bg-ink text-page"
                        : "border-border text-ink-muted hover:border-border-strong hover:text-ink",
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full", item.dot)} aria-hidden />
                    {item.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} className="rounded-full">
              Cancel
            </Button>
            <Button type="submit" disabled={!role.trim() || !company.trim()} className="rounded-full px-5 font-semibold">
              Add to board
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-crimson-text"> *</span>}
      </span>
      {children}
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Companies & organizations                                           */
/* ------------------------------------------------------------------ */

function WatchList({
  items,
  kind,
  openRoles,
  onChange,
}: {
  items: WatchItem[];
  kind: "companies" | "organizations";
  openRoles?: (name: string) => number;
  onChange: (items: WatchItem[]) => void;
}) {
  const [name, setName] = useState("");
  const [detail, setDetail] = useState("");
  const Icon = kind === "companies" ? Building2 : UsersRound;
  const noun = kind === "companies" ? "company" : "organization";

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) return;
    onChange([{ id: crypto.randomUUID(), name: name.trim(), detail: detail.trim() }, ...items]);
    setName("");
    setDetail("");
  }

  return (
    <div className="max-w-3xl">
      <form onSubmit={onSubmit} className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-3 sm:flex-row">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={kind === "companies" ? "Add a company you like" : "Add a club, group, or org"}
          aria-label={`${noun} name`}
          className="h-10 flex-1 border-border"
        />
        <Input
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder={kind === "companies" ? "Industry · City" : "Type · Where"}
          aria-label="Details"
          className="h-10 border-border sm:w-56"
        />
        <Button type="submit" disabled={!name.trim()} className="h-10 rounded-full px-5 font-semibold">
          <Plus aria-hidden />
          Add
        </Button>
      </form>

      {items.length === 0 ? (
        <p className="mt-8 text-center text-sm text-ink-faint">No {kind} yet. Add one above.</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {items.map((item) => {
            const roles = openRoles?.(item.name) ?? 0;
            return (
              <li key={item.id} className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xs">
                <Monogram name={item.name} className="size-11 rounded-xl text-sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink">{item.name}</p>
                  <p className="truncate text-[13px] text-ink-muted">{item.detail || <span className="text-ink-faint">No details</span>}</p>
                  {kind === "companies" && (
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink-faint">
                      <Icon className="size-3" aria-hidden />
                      {roles === 0 ? "Not on your pipeline yet" : `${roles} on your pipeline`}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onChange(items.filter((x) => x.id !== item.id))}
                  aria-label={`Remove ${item.name}`}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-ink-faint transition hover:bg-surface-muted hover:text-crimson-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function UnderlineTabsList({ active }: { active: BoardTab }) {
  return (
    <TabsList variant="line" className="h-auto w-full justify-start gap-0 border-b border-border p-0">
      {tabs.map((tab) => (
        <TabsTrigger
          key={tab.id}
          value={tab.id}
          className="h-11 flex-none rounded-none border-0 px-4 focus-visible:bg-surface-muted focus-visible:ring-0 focus-visible:outline-none text-[15px] font-semibold text-ink-faint after:hidden hover:text-ink data-[state=active]:text-ink dark:text-ink-faint dark:data-[state=active]:text-ink"
        >
          <span className="relative inline-flex h-full items-center">
            {tab.label}
            <span
              aria-hidden
              className={cn(
                "absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-crimson transition-opacity",
                active === tab.id ? "opacity-100" : "opacity-0",
              )}
            />
          </span>
        </TabsTrigger>
      ))}
    </TabsList>
  );
}

function PageTitle({ action }: { action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-crimson-text">
          <SquareKanban className="size-3.5" aria-hidden />
          Coug Toolkit
        </p>
        <h1 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
          My board
        </h1>
        <p className="mt-1 text-sm text-ink-muted">Every application, from wishlist to offer.</p>
      </div>
      {action}
    </div>
  );
}

function MemberBoard({ sessionId }: { sessionId: string }) {
  const [board, setBoard] = useState<BoardState>(() => loadBoard(sessionId));
  const [tab, setTab] = useState<BoardTab>("pipeline");
  const [addStage, setAddStage] = useState<StageId | null>(null);

  useEffect(() => {
    saveBoard(sessionId, board);
  }, [sessionId, board]);

  const update = (patch: Partial<BoardState>) => setBoard((current) => ({ ...current, ...patch }));

  return (
    <div className="px-4 pb-10 pt-6 sm:px-6">
      <PageTitle
        action={
          <Button onClick={() => setAddStage("wishlist")} className="h-10 rounded-full px-5 font-semibold">
            <Plus aria-hidden />
            Add job
          </Button>
        }
      />
      <Tabs value={tab} onValueChange={(value) => setTab(value as BoardTab)} className="mt-6 gap-5">
        <UnderlineTabsList active={tab} />
        <TabsContent value="pipeline">
          <Pipeline jobs={board.jobs} onChange={(jobs) => update({ jobs })} onAdd={setAddStage} />
          <p className="mt-1 text-xs text-ink-faint">
            Drag cards between columns, or use a card&rsquo;s menu. Saved on this device while in preview.
          </p>
        </TabsContent>
        <TabsContent value="companies">
          <WatchList
            kind="companies"
            items={board.companies}
            onChange={(companies) => update({ companies })}
            openRoles={(name) => board.jobs.filter((job) => job.company.toLowerCase() === name.toLowerCase()).length}
          />
        </TabsContent>
        <TabsContent value="organizations">
          <WatchList kind="organizations" items={board.organizations} onChange={(organizations) => update({ organizations })} />
        </TabsContent>
      </Tabs>

      <AddJobDialog
        open={addStage !== null}
        stage={addStage ?? "wishlist"}
        onOpenChange={(open) => !open && setAddStage(null)}
        onSave={(job) => {
          update({ jobs: [...board.jobs, { ...job, id: crypto.randomUUID(), added: todayIso() }] });
          setAddStage(null);
        }}
      />
    </div>
  );
}

function GuestBoard() {
  const { openSignup } = useAccountGate();
  return (
    <div className="px-4 pb-10 pt-6 sm:px-6">
      <PageTitle />
      <div className="relative mt-6">
        <div inert className="pointer-events-none select-none opacity-55 blur-[1.5px] saturate-50">
          <Pipeline jobs={sampleBoard.jobs} readOnly />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-page/10 via-page/60 to-page" aria-hidden />
        <div className="absolute inset-x-0 top-16 flex justify-center px-4">
          <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-6 text-center shadow-card-hover sm:p-7">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-crimson-muted text-crimson-text">
              <Lock className="size-5" aria-hidden />
            </span>
            <h2 className="font-display mt-4 text-xl font-bold tracking-[-0.02em] text-ink">Your job search, organized</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Create a free account to track applications on a pipeline board and keep a list of companies and
              organizations you like.
            </p>
            <Button onClick={() => openSignup("to build your pipeline board")} className="mt-5 h-11 w-full rounded-full font-semibold">
              Create free account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BoardPage() {
  const { session } = useSession();
  return session ? <MemberBoard key={session.id} sessionId={session.id} /> : <GuestBoard />;
}
