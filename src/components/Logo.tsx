import { cn } from "@/lib/cn";

const sizes = {
  sm: "text-[1.05rem]",
  md: "text-[1.2rem]",
  lg: "text-[1.9rem]",
  xl: "text-[3rem]",
} as const;

export type LogoSize = keyof typeof sizes;

type LogoMarkProps = {
  reversed?: boolean;
  /** The mouth detail disappears at small sizes, so the favicon variant omits it. */
  mouth?: boolean;
  className?: string;
};

/** The cougar-head icon. Sized by its parent (defaults to filling 1em height). */
export function LogoMark({ reversed = false, mouth = true, className }: LogoMarkProps) {
  const tile = reversed ? "#FFFFFF" : "#981E32";
  const head = reversed ? "#981E32" : "#FFFFFF";
  const feature = reversed ? "#FFFFFF" : "#981E32";

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn("block h-full w-full shrink-0", className)}
    >
      <rect width="100" height="100" rx="24" fill={tile} />
      <path
        d="M18 14 L40 30 Q50 27 60 30 L82 14 L87 46 Q87 64 71 76 L58 87 Q50 91 42 87 L29 76 Q13 64 13 46 Z"
        fill={head}
        stroke={head}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M22 44 L44 50 L41 56 L26 53 Z M78 44 L56 50 L59 56 L74 53 Z"
        fill={feature}
        stroke={feature}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M43 61 H57 L50 70 Z"
        fill={feature}
        stroke={feature}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {mouth && (
        <path
          d="M50 75 Q44 80 38 75 M50 75 Q56 80 62 75 M50 70 V75"
          fill="none"
          stroke={feature}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

type LogoProps = {
  /** "full" = icon + wordmark, "icon" = icon only. */
  variant?: "full" | "icon";
  /** White-on-crimson version for use on crimson backgrounds. */
  reversed?: boolean;
  size?: LogoSize;
  className?: string;
  /** Extra classes for the wordmark, e.g. to hide it on very narrow screens. */
  wordmarkClassName?: string;
};

/**
 * Cougar Jobs logo. Everything scales with the font-size of the size preset:
 * icon height = 1.667em, wordmark = 1em (matching the master lockup).
 */
export function Logo({
  variant = "full",
  reversed = false,
  size = "md",
  className,
  wordmarkClassName,
}: LogoProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-[0.3em] leading-none", sizes[size], className)}
    >
      <span className="block h-[1.667em] w-[1.667em] shrink-0">
        <LogoMark reversed={reversed} mouth={size !== "sm"} />
      </span>
      {variant === "full" && (
        <span
          className={cn(
            "whitespace-nowrap tracking-[-0.035em]",
            reversed ? "text-white" : "text-ink",
            wordmarkClassName,
          )}
        >
          <span className={cn("font-extrabold", !reversed && "text-crimson-text")}>Cougar</span>
          <span className="font-normal">Jobs</span>
        </span>
      )}
      {variant === "icon" && <span className="sr-only">Cougar Jobs</span>}
    </span>
  );
}
