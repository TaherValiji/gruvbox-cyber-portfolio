import { createFileRoute } from "@tanstack/react-router";
import { CommandLine } from "@/components/terminal/CommandLine";
import { Output, Prompt } from "@/components/terminal/Prompt";
import { certs, history, skills, tools } from "@/lib/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Taher V — Skills, Certs & Experience" },
      {
        name: "description",
        content: "Skills, certifications and experience of Taher V in pentesting, network security, Linux and cryptography.",
      },
      { property: "og:title", content: "About Taher V — Skills & Certs" },
      { property: "og:description", content: "Security skills, tooling, certifications and timeline of Taher V." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function bar(level: number) {
  const filled = Math.round(level / 5);
  return { on: "█".repeat(filled), off: "░".repeat(20 - filled) };
}

function About() {
  const path = "~/about";
  return (
    <div>
      <Prompt path={path} command="cat about.md" typed delay={0.15} />
      <Output delay={0.8} className="max-w-3xl">
        <h1 className="mb-2 text-xl font-bold text-gb-yellow"># About me</h1>
        <p>
          Computer science student with a security mindset. I like understanding systems end to end — how packets
          move, how memory is laid out, and where the assumptions crack.
        </p>
        <p className="mt-2 text-gb-fg4">
          I split my time between <span className="text-gb-red">red team</span> work (web &amp; network pentesting,
          CTFs) and <span className="text-gb-blue">blue team</span> work (SIEM, detection rules, incident triage).
        </p>
      </Output>

      <Prompt path={path} command="./skills.sh --verbose" />
      <Output>
        <ul className="space-y-0.5">
          {skills.map((s) => {
            const b = bar(s.level);
            return (
              <li key={s.name} className="flex flex-wrap items-baseline gap-x-3">
                <span className="w-56 shrink-0 text-foreground">{s.name}</span>
                <span aria-hidden className="tracking-tighter">
                  <span className="text-gb-green">{b.on}</span>
                  <span className="text-gb-bg2">{b.off}</span>
                </span>
                <span className="text-gb-yellow">{s.level}%</span>
              </li>
            );
          })}
        </ul>
      </Output>

      <Prompt path={path} command="which $(cat tools.txt)" />
      <Output>
        <div className="flex flex-wrap gap-2">
          {tools.map((t) => (
            <span key={t} className="border border-gb-bg2 bg-gb-bg0 px-2 py-0.5 text-gb-aqua">
              /usr/bin/{t}
            </span>
          ))}
        </div>
      </Output>

      <Prompt path={path} command="ls -1 ~/certs" />
      <Output>
        <ul>
          {certs.map((c) => (
            <li key={c.name}>
              {c.status === "done" ? (
                <span className="text-gb-green">[✓]</span>
              ) : (
                <span className="text-gb-orange">[~]</span>
              )}{" "}
              <span>{c.name}</span>
              {c.status === "progress" && <span className="text-gb-gray"> (in progress)</span>}
            </li>
          ))}
        </ul>
      </Output>

      <Prompt path={path} command="history | tail -n 4" />
      <Output>
        <ol className="space-y-1">
          {history.map((h, i) => (
            <li key={h.what} className="grid grid-cols-[3rem_6rem_1fr] gap-x-2 max-sm:grid-cols-[2.5rem_1fr]">
              <span className="text-gb-gray">{String(history.length - i).padStart(4, " ")}</span>
              <span className="text-gb-purple max-sm:hidden">{h.when}</span>
              <span>
                <span className="font-bold text-foreground">{h.what}</span>
                <span className="text-gb-fg4"> — {h.where}</span>
              </span>
            </li>
          ))}
        </ol>
      </Output>

      <CommandLine path={path} />
    </div>
  );
}
