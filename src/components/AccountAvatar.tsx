import { initials, type Session } from "@/lib/session";
import { cn } from "@/lib/cn";

export function AccountAvatar({
  session,
  className,
}: {
  session: Pick<Session, "displayName" | "image">;
  className?: string;
}) {
  if (session.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={session.image} alt="" className={cn("object-cover", className)} />
    );
  }

  return (
    <span className={cn("flex items-center justify-center bg-crimson font-bold text-white", className)}>
      {initials(session.displayName)}
    </span>
  );
}
