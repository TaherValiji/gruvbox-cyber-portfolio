import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { pathForPrompt } from "@/lib/commands";
import { owner } from "@/lib/portfolio";

const windows = [
  { to: "/", label: "home" },
  { to: "/about", label: "about" },
  { to: "/projects", label: "projects" },
  { to: "/contact", label: "contact" },
] as const;

function Clock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "short",
        year: "2-digit",
      });
    setNow(fmt());
    const id = window.setInterval(() => setNow(fmt()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{now}</span>;
}

export function TerminalWindow({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const path = pathForPrompt(pathname);

  return (
    <div className="flex h-dvh items-stretch justify-center p-0 sm:p-6 lg:p-10">
      <div className="flex h-full w-full max-w-6xl flex-col overflow-hidden bg-term-window shadow-window sm:rounded-lg">
        {/* Title bar */}
        <header className="relative flex h-9 shrink-0 items-center justify-center border-b border-gb-bg1 bg-term-titlebar px-3 text-xs text-gb-fg4">
          <span className="absolute left-3 flex items-center gap-2 text-gb-gray">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
              <path d="M8 1 L15 15 H1 Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M8 7 L10.5 12 H5.5 Z" fill="currentColor" />
            </svg>
            <span className="hidden sm:inline">Alacritty</span>
          </span>
          <span className="truncate">
            {owner.user}@{owner.host}: {path}
          </span>
          <span className="absolute right-3 flex items-center gap-2" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-gb-bg3" />
            <span className="h-3 w-3 rounded-full bg-gb-bg3" />
            <span className="h-3 w-3 rounded-full bg-gb-red" />
          </span>
        </header>

        {/* Terminal body */}
        <main id="terminal-body" className="flex-1 overflow-y-auto px-4 py-5 text-[13px] leading-relaxed sm:px-6 sm:text-sm">
          {children}
        </main>

        {/* tmux status bar */}
        <nav aria-label="Pages" className="flex h-7 shrink-0 items-center justify-between bg-gb-bg1 text-xs">
          <div className="flex h-full items-center">
            <span className="flex h-full items-center bg-gb-yellow px-3 font-bold text-primary-foreground">
              [portfolio]
            </span>
            {windows.map((w, i) => {
              const active = w.to === "/" ? pathname === "/" : pathname.startsWith(w.to);
              return (
                <Link
                  key={w.to}
                  to={w.to}
                  className={
                    active
                      ? "flex h-full items-center bg-gb-bg2 px-3 font-bold text-gb-yellow"
                      : "flex h-full items-center px-3 text-gb-fg4 transition-colors hover:bg-gb-bg2 hover:text-foreground"
                  }
                >
                  {i}:{w.label}
                  {active ? "*" : ""}
                </Link>
              );
            })}
          </div>
          <div className="hidden h-full items-center sm:flex">
            <span className="px-3 text-gb-fg4">"{owner.user}@{owner.host}"</span>
            <span className="flex h-full items-center bg-gb-bg2 px-3 text-foreground">
              <Clock />
            </span>
          </div>
        </nav>
      </div>
    </div>
  );
}
