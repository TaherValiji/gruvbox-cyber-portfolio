import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { runCommand, type Line } from "@/lib/commands";
import { PromptPrefix } from "./Prompt";
import { toneClass } from "./tone";

type Entry = { command: string; lines: Line[] };

export function CommandLine({ path = "~", autoFocus = true }: { path?: string; autoFocus?: boolean }) {
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [past, setPast] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!autoFocus) return;
    const id = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 50);
    return () => window.clearTimeout(id);
  }, [autoFocus]);

  // Clicking anywhere in the terminal focuses the prompt (unless selecting text or clicking a link).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, input, textarea")) return;
      if (window.getSelection()?.toString()) return;
      inputRef.current?.focus({ preventScroll: true });
    };
    const el = document.getElementById("terminal-body");
    el?.addEventListener("click", onClick);
    return () => el?.removeEventListener("click", onClick);
  }, []);

  const submit = () => {
    const command = value;
    setValue("");
    setCursor(null);
    if (command.trim()) setPast((p) => [...p, command]);
    const result = runCommand(command);
    if (result.kind === "clear") return setEntries([]);
    if (result.kind === "navigate") {
      setEntries([]);
      void navigate({ to: result.to });
      return;
    }
    setEntries((e) => [...e, { command, lines: result.lines }]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") return submit();
    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      return setEntries([]);
    }
    if (e.key === "ArrowUp" && past.length) {
      e.preventDefault();
      const next = cursor === null ? past.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(past[next] ?? "");
    }
    if (e.key === "ArrowDown" && cursor !== null) {
      e.preventDefault();
      const next = cursor + 1;
      if (next >= past.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(next);
        setValue(past[next] ?? "");
      }
    }
  };

  return (
    <div>
      {entries.map((entry, i) => (
        <div key={i} className="mb-3">
          <div className="break-all">
            <PromptPrefix path={path} />
            <span>{entry.command}</span>
          </div>
          {entry.lines.map((l, j) => (
            <div key={j} className={`whitespace-pre-wrap ${toneClass[l.tone ?? "fg"]}`}>
              {l.text}
            </div>
          ))}
        </div>
      ))}
      <label className="flex items-baseline">
        <PromptPrefix path={path} />
        <span className="relative flex-1">
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Terminal command input. Type help for a list of commands."
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            className="peer absolute inset-0 w-full bg-transparent text-transparent caret-transparent outline-none"
          />
          <span aria-hidden className="whitespace-pre text-foreground">{value}</span>
          <span aria-hidden className="term-cursor opacity-40 peer-focus:opacity-100" />
        </span>
      </label>
    </div>
  );
}
