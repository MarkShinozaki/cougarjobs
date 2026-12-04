import { PawPrint } from "lucide-react";

export function LoadingScreen({ message = "Loading your campus job board" }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-cougar-dark px-6 pt-[env(safe-area-inset-top)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(152,30,50,0.45),_transparent_55%)]" />
      <div className="relative flex flex-col items-center">
        <div className="relative mb-8">
          <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-cougar-crimson shadow-lg shadow-cougar-crimson/30">
            <PawPrint className="h-10 w-10 text-cougar-cream" />
          </div>
          <span className="loader-spin absolute -inset-3 rounded-[34px] border-2 border-cougar-gold/70 border-t-transparent" />
        </div>
        <h1 className="font-display text-5xl font-bold tracking-tight">
          <span className="text-gradient">Cougar</span>
          <span className="text-cougar-cream">Jobs</span>
        </h1>
        <p className="mt-3 text-center text-cougar-cream/55">{message}</p>
        <div className="mt-8 h-1 w-44 overflow-hidden rounded-full bg-white/10">
          <div className="loader-bar h-full w-1/2 rounded-full bg-cougar-gold" />
        </div>
      </div>
    </div>
  );
}
