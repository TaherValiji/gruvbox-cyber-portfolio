import { owner, projects } from "./portfolio";

export type Tone = "fg" | "muted" | "yellow" | "green" | "red" | "aqua" | "blue" | "orange" | "purple";
export type Line = { text: string; tone?: Tone };

export type CommandResult =
  | { kind: "navigate"; to: "/" | "/about" | "/projects" | "/contact" }
  | { kind: "output"; lines: Line[] }
  | { kind: "clear" };

const pages = {
  home: "/",
  "~": "/",
  about: "/about",
  projects: "/projects",
  contact: "/contact",
} as const;

type PageKey = keyof typeof pages;

function isPage(x: string): x is PageKey {
  return Object.prototype.hasOwnProperty.call(pages, x);
}

export const helpLines: Line[] = [
  { text: "available commands:", tone: "yellow" },
  { text: "  about        who I am, skills & certs" },
  { text: "  projects     things I've built and broken" },
  { text: "  contact      get in touch" },
  { text: "  cd <dir>     jump to a page (cd projects)" },
  { text: "  ls           list pages" },
  { text: "  whoami       print the current user" },
  { text: "  clear        clear the screen" },
];

export function runCommand(raw: string): CommandResult {
  const input = raw.trim().replace(/\s+/g, " ");
  if (!input) return { kind: "output", lines: [] };
  const [cmd = "", ...args] = input.split(" ");
  const arg = (args[0] ?? "").replace(/^~\//, "").replace(/\/$/, "").toLowerCase();
  const c = cmd.toLowerCase();

  if (isPage(c) && c !== "~") return { kind: "navigate", to: pages[c] };

  switch (c) {
    case "help":
    case "?":
      return { kind: "output", lines: helpLines };
    case "cd": {
      if (!arg || arg === ".." || arg === "~") return { kind: "navigate", to: "/" };
      if (isPage(arg)) return { kind: "navigate", to: pages[arg] };
      return { kind: "output", lines: [{ text: `cd: no such file or directory: ${args[0]}`, tone: "red" }] };
    }
    case "ls":
      return {
        kind: "output",
        lines: [{ text: "about/  projects/  contact/  resume.pdf", tone: "blue" }],
      };
    case "whoami":
      return { kind: "output", lines: [{ text: owner.user }] };
    case "clear":
    case "cls":
      return { kind: "clear" };
    case "sudo":
      return {
        kind: "output",
        lines: [{ text: `${owner.user} is not in the sudoers file. This incident will be reported.`, tone: "red" }],
      };
    case "nmap":
      return {
        kind: "output",
        lines: [
          { text: "PORT     STATE  SERVICE", tone: "yellow" },
          { text: "22/tcp   open   curiosity", tone: "green" },
          { text: "443/tcp  open   hire-me", tone: "green" },
          { text: "1337/tcp open   ctf", tone: "green" },
        ],
      };
    case "echo":
      return { kind: "output", lines: [{ text: args.join(" ") }] };
    case "git":
      return { kind: "output", lines: projects.map((p) => ({ text: `* ${p.name}`, tone: "aqua" as Tone })) };
    case "exit":
      return { kind: "output", lines: [{ text: "nice try. there is no escape from this shell.", tone: "orange" }] };
    default:
      return {
        kind: "output",
        lines: [{ text: `zsh: command not found: ${cmd} — try 'help'`, tone: "red" }],
      };
  }
}

export function pathForPrompt(pathname: string): string {
  if (pathname === "/" || pathname === "") return "~";
  return `~${pathname.replace(/\/$/, "")}`;
}
