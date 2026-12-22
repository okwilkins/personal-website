"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";

type BackgroundViewState = {
  hidden: boolean;
  reducedMotion: boolean;
  toggle: () => void;
};

const BackgroundViewContext = createContext<BackgroundViewState | null>(null);

export function BackgroundView({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const floatingButton = useRef<HTMLButtonElement>(null);
  const wasHidden = useRef(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (hidden && !wasHidden.current) {
      floatingButton.current?.focus({ preventScroll: true });
    } else if (!hidden && wasHidden.current && window.matchMedia("(width < 1280px)").matches) {
      document.getElementById("mobile-background-toggle")?.focus({ preventScroll: true });
    }
    wasHidden.current = hidden;
  }, [hidden]);

  useEffect(() => {
    if (!hidden) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setHidden(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [hidden]);

  const showToggle = !reducedMotion || hidden;
  const toggle = useCallback(() => setHidden((previous) => !previous), []);

  return (
    <BackgroundViewContext.Provider value={{ hidden, reducedMotion, toggle }}>
      <div id="site-foreground" inert={hidden} style={{ visibility: hidden ? "hidden" : undefined }}>
        {children}
      </div>
      {showToggle && (
        <div
          className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 items-center gap-2 ${hidden ? "flex" : "hidden xl:flex"}`}
        >
          {hidden && (
            <span
              aria-hidden="true"
              className="hidden rounded border bg-background/85 px-2 py-1 font-mono text-xs text-muted-foreground backdrop-blur-md sm:inline"
            >
              Esc to return
            </span>
          )}
          <Button
            ref={floatingButton}
            type="button"
            variant="outline"
            size="default"
            className="h-11 gap-2 rounded-md bg-background/90 px-3 font-mono text-xs text-muted-foreground backdrop-blur-md hover:text-foreground"
            aria-controls="site-foreground"
            aria-pressed={hidden}
            onClick={toggle}
          >
            {hidden ? (
              <>
                <Eye aria-hidden="true" className="size-3.5 text-primary" />
                <span>Show content</span>
              </>
            ) : (
              <>
                <EyeOff aria-hidden="true" className="size-3.5" />
                <span>Hide content</span>
              </>
            )}
          </Button>
        </div>
      )}
    </BackgroundViewContext.Provider>
  );
}

export function MobileBackgroundToggle() {
  const context = useContext(BackgroundViewContext);
  if (!context || (context.reducedMotion && !context.hidden)) return null;

  return (
    <button
      id="mobile-background-toggle"
      type="button"
      className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap font-mono text-xs text-muted-foreground transition-colors hover:text-foreground xl:hidden"
      aria-controls="site-foreground"
      aria-pressed={context.hidden}
      onClick={context.toggle}
    >
      <EyeOff aria-hidden="true" className="size-3.5" />
      <span>Hide content</span>
    </button>
  );
}
