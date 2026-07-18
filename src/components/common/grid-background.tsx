import { cn } from "@/lib/utils";

export function GridBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_60%,transparent_100%)]",
        className
      )}
    />
  );
}

export function GlowOrb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-brand animate-glow-pulse pointer-events-none absolute -z-10 h-[32rem] w-[32rem] rounded-full opacity-20 blur-[120px]",
        className
      )}
    />
  );
}
