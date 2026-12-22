"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const errorId = useId();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const wrapper = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function dismiss(restoreFocus = false) {
    clearTimeout(timer.current);
    setStatus("idle");
    if (restoreFocus) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }

  useEffect(() => {
    if (status !== "error") return;
    const startY = window.scrollY;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        clearTimeout(timer.current);
        setStatus("idle");
        triggerRef.current?.focus({ preventScroll: true });
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (wrapper.current && !wrapper.current.contains(event.target as Node)) {
        clearTimeout(timer.current);
        setStatus("idle");
      }
    }
    function onScroll() {
      if (Math.abs(window.scrollY - startY) > 80) {
        clearTimeout(timer.current);
        setStatus("idle");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [status]);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
    }
  }

  const liveMessage =
    status === "copied"
      ? `Copied ${email}`
      : status === "error"
        ? `Couldn't copy — email directly: ${email}`
        : "";

  return (
    <span ref={wrapper} className="group/copy relative inline-flex">
      <Button
        ref={triggerRef}
        type="button"
        variant="ghost"
        size="icon"
        aria-label={`Copy ${email}`}
        aria-expanded={status === "error" ? true : undefined}
        aria-controls={status === "error" ? errorId : undefined}
        onClick={copy}
        className="size-[44px] text-muted-foreground hover:bg-transparent hover:text-foreground focus-visible:-outline-offset-2 dark:hover:bg-transparent"
      >
        {status === "copied" ? (
          <Check aria-hidden="true" className="size-4 text-primary sm:size-4.5" />
        ) : (
          <Mail aria-hidden="true" className="size-4 sm:size-4.5" />
        )}
      </Button>
      <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {liveMessage}
      </span>
      {status === "idle" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[calc(100%+0.25rem)] right-0 z-40 hidden rounded border border-foreground/20 bg-[#141414] px-2 py-0.5 font-mono text-xs whitespace-nowrap text-muted-foreground opacity-0 shadow-md transition-opacity sm:block sm:group-hover/copy:opacity-100 sm:group-focus-within/copy:opacity-100"
        >
          Copy {email}
        </span>
      )}
      {status === "copied" && (
        <span
          aria-hidden="true"
          className="pointer-events-none fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 rounded border border-foreground/20 bg-[#141414] px-2.5 py-1 font-mono text-xs whitespace-nowrap text-foreground shadow-md sm:absolute sm:top-[calc(100%+0.25rem)] sm:right-0 sm:bottom-auto"
        >
          Copied {email}
        </span>
      )}
      {status === "error" && (
        <span
          id={errorId}
          role="group"
          aria-label="Email fallback"
          className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 grid grid-cols-[1fr_auto] items-center gap-x-3 rounded-md border border-foreground/20 bg-[#141414] px-3 py-1 shadow-lg md:absolute md:inset-x-auto md:top-[calc(100%+0.25rem)] md:right-0 md:bottom-auto md:w-max md:max-w-[calc(100vw-2rem)]"
        >
          <span className="col-start-1 row-start-1 font-mono text-xs leading-snug text-muted-foreground md:whitespace-nowrap">
            Couldn&apos;t copy — email directly:
          </span>
          <a
            href={`mailto:${email}`}
            onClick={() => dismiss(false)}
            className="col-span-2 row-start-2 -mb-1 inline-flex min-h-[44px] items-center justify-self-start font-mono text-xs whitespace-nowrap text-primary underline underline-offset-4 focus-visible:-outline-offset-2"
          >
            {email}
          </a>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => dismiss(true)}
            className="col-start-2 row-start-1 -mt-1 -mr-2 inline-flex size-[44px] shrink-0 items-center justify-center rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:-outline-offset-2"
          >
            <X aria-hidden="true" className="size-3.5" />
          </button>
        </span>
      )}
    </span>
  );
}
