import { Avatar, AvatarFallback } from "@/components/shadcn/avatar";
import { cn } from "@/lib/cn";
import { initials } from "@/lib/session";

/** Brand-safe gradients: crimson and slate tones only, no photos. */
const gradients = [
  "from-[#981e32] to-[#c2405a]",
  "from-[#3b4247] to-[#6b7a82]",
  "from-[#6d1524] to-[#a8243a]",
  "from-[#5e6a71] to-[#8f999f]",
  "from-[#861a2c] to-[#5e6a71]",
];

function hash(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
}

export function PersonAvatar({ name, className }: { name: string; className?: string }) {
  return (
    <Avatar className={cn("size-10", className)}>
      <AvatarFallback
        className={cn(
          "bg-gradient-to-br text-[0.8rem] font-bold tracking-wide text-white",
          gradients[hash(name) % gradients.length],
        )}
      >
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
