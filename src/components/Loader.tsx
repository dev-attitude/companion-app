import { useEffect, useState } from "react";

interface LoaderProps {
  progress: number;
  done: boolean;
}

export function Loader({ progress, done }: LoaderProps) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setHidden(true), 700);
      return () => clearTimeout(t);
    }
  }, [done]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative flex flex-col items-center gap-8 px-6">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-md bg-primary flex items-center justify-center accent-glow">
            <span className="text-primary-foreground font-black text-lg">O</span>
          </div>
          <span className="display-font text-2xl tracking-tight text-foreground">
            OpenMind
          </span>
        </div>

        <div className="w-[280px] sm:w-[420px]">
          <div className="h-[2px] w-full bg-border overflow-hidden rounded-full">
            <div
              className="h-full bg-primary transition-[width] duration-200 ease-out"
              style={{ width: `${Math.min(100, Math.round(progress))}%` }}
            />
          </div>
          <div className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>Loading sequence</span>
            <span className="text-primary font-medium tabular-nums">
              {Math.min(100, Math.round(progress))}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
