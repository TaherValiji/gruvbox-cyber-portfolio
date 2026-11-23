import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { CommandLine } from "@/components/terminal/CommandLine";
import { Output, Prompt, typeTime } from "@/components/terminal/Prompt";
import { neofetch, owner } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Taher V — ~/home · CS & Cyber Security Portfolio" },
      {
        name: "description",
        content: "Taher V is a computer science and cyber security student building tools for pentesting, networks and systems.",
      },
      { property: "og:title", content: "Taher V — CS & Cyber Security Portfolio" },
      {
        property: "og:description",
        content: "A terminal-themed portfolio: pentesting, network security and systems projects by Taher V.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const lock = String.raw`
       .--------.
      / .------. \
     / /        \ \
     | |        | |
    _| |________| |_
  .' |_|        |_| '.
  '._____ ____ _____.'
  |     .'____'.     |
  '.__.'.'    '.'.__.'
  '.__  | TV |  __.'
  |   '.'.____.'.'   |
  '.____'.____.'____.'
  '.________________.'`;

const swatches = [
  "bg-gb-bg1", "bg-gb-red", "bg-gb-green", "bg-gb-yellow",
  "bg-gb-blue", "bg-gb-purple", "bg-gb-aqua", "bg-gb-fg4",
];

const c1 = "neofetch";
const c2 = "cat motd.txt";
const c3 = "ls";

function Index() {
  const t1 = 0.3;
  const o1 = t1 + typeTime(c1) + 0.15;
  const t2 = o1 + 0.5;
  const o2 = t2 + typeTime(c2) + 0.15;
  const t3 = o2 + 0.4;
  const o3 = t3 + typeTime(c3) + 0.1;

  return (
    <div>
      <p className="mb-4 text-gb-gray">
        Last login: {"Mon Nov 23 09:41:07"} on ttys001 — type <span className="text-gb-yellow">help</span> to explore.
      </p>

      <Prompt command={c1} typed delay={t1} />
      <Output delay={o1}>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
          <pre aria-hidden className="glow-yellow shrink-0 text-[11px] leading-tight text-gb-yellow sm:text-xs">
            {lock}
          </pre>
          <div className="min-w-0">
            <p>
              <span className="font-bold text-gb-yellow">{owner.user}</span>
              <span className="text-gb-fg4">@</span>
              <span className="font-bold text-gb-yellow">{owner.host}</span>
            </p>
            <p className="text-gb-bg3">{"-".repeat(owner.user.length + owner.host.length + 1)}</p>
            <h1 className="my-1 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">{owner.name}</h1>
            <p className="mb-3 text-gb-orange">{owner.tagline}</p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3">
              {neofetch.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-bold text-gb-yellow">{k}:</dt>
                  <dd className="text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex" aria-hidden>
              {swatches.map((s) => (
                <span key={s} className={`h-4 w-7 ${s}`} />
              ))}
            </div>
          </div>
        </div>
      </Output>

      <Prompt command={c2} typed delay={t2} />
      <Output delay={o2} className="max-w-3xl">
        <p>
          Hi, I'm <span className="text-gb-yellow">Taher</span>. I break things to learn how to protect them —
          from web apps and networks down to kernels and crypto.
        </p>
        <p className="mt-2 text-gb-fg4">
          Currently hunting for <span className="text-gb-green">internships &amp; junior security roles</span> where I
          can do offensive testing, detection engineering or secure systems work.
        </p>
      </Output>

      <Prompt command={c3} typed delay={t3} />
      <Output delay={o3}>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <Link to="/about" className="font-bold text-gb-blue underline-offset-4 hover:underline">about/</Link>
          <Link to="/projects" className="font-bold text-gb-blue underline-offset-4 hover:underline">projects/</Link>
          <Link to="/contact" className="font-bold text-gb-blue underline-offset-4 hover:underline">contact/</Link>
          <a href={`mailto:${owner.email}?subject=Resume%20request`} className="text-gb-green underline-offset-4 hover:underline">
            resume.pdf*
          </a>
        </div>
      </Output>

      <div className="reveal" style={{ "--reveal-delay": `${o3 + 0.2}s` } as CSSProperties}>
        <CommandLine path="~" />
      </div>
    </div>
  );
}
