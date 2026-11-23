import type { CSSProperties, ReactNode } from "react";
import { owner } from "@/lib/portfolio";

type Props = {
  path?: string;
  command?: string;
  /** Animate the command as if typed. */
  typed?: boolean;
  delay?: number;
  children?: ReactNode;
};

export function PromptPrefix({ path = "~" }: { path?: string }) {
  return (
    <span className="select-none">
      <span className="font-bold text-gb-green">{owner.user}</span>
      <span className="text-gb-fg4">@</span>
      <span className="font-bold text-gb-aqua">{owner.host}</span>
      <span className="text-gb-fg4">:</span>
      <span className="font-bold text-gb-blue">{path}</span>
      <span className="text-gb-orange">{"$\u00a0"}</span>
    </span>
  );
}

export function Prompt({ path = "~", command = "", typed = false, delay = 0, children }: Props) {
  const style = {
    "--type-chars": command.length,
    "--type-duration": `${Math.max(0.35, command.length * 0.045)}s`,
    "--type-delay": `${delay}s`,
  } as CSSProperties;

  return (
    <div className="flex flex-wrap items-baseline break-all">
      <PromptPrefix path={path} />
      {typed ? (
        <span className="typed text-foreground" style={style}>
          {command}
        </span>
      ) : (
        <span className="text-foreground">{command}</span>
      )}
      {children}
    </div>
  );
}

/** Output block that fades in after its command has been "typed". */
export function Output({ delay = 0, children, className = "" }: { delay?: number; children: ReactNode; className?: string }) {
  return (
    <div className={`reveal mt-1 mb-5 ${className}`} style={{ "--reveal-delay": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Seconds needed to type a command, used to chain animations. */
export function typeTime(command: string) {
  return Math.max(0.35, command.length * 0.045);
}
