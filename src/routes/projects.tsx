import { createFileRoute } from "@tanstack/react-router";
import { CommandLine } from "@/components/terminal/CommandLine";
import { Output, Prompt } from "@/components/terminal/Prompt";
import { ctfLog, projects } from "@/lib/portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Taher V · Security & Systems Work" },
      {
        name: "description",
        content: "Security and systems projects by Taher V: packet sniffer, web vuln scanner, home SOC, crypto attacks and a hobby kernel.",
      },
      { property: "og:title", content: "Projects by Taher V" },
      { property: "og:description", content: "Things Taher V has built and broken across security, networking and systems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

const langTone: Record<string, string> = {
  Rust: "text-gb-orange",
  Python: "text-gb-blue",
  C: "text-gb-aqua",
  Docker: "text-gb-blue",
  Markdown: "text-gb-fg4",
};

function Projects() {
  const path = "~/projects";
  return (
    <div>
      <Prompt path={path} command="ls -la" typed delay={0.15} />
      <Output delay={0.55}>
        <h1 className="sr-only">Projects</h1>
        <p className="text-gb-gray">total {projects.length}</p>
        <div className="overflow-x-auto">
          <table className="border-collapse text-left">
            <tbody>
              {projects.map((p) => (
                <tr key={p.slug} className="group">
                  <td className="pr-4 text-gb-gray">drwxr-xr-x</td>
                  <td className="pr-4 text-gb-yellow">taher</td>
                  <td className="pr-4 text-right text-gb-green">{p.size}</td>
                  <td className="pr-4 text-gb-purple">{p.date}</td>
                  <td>
                    <a href={`#${p.slug}`} className="font-bold text-gb-blue underline-offset-4 group-hover:underline">
                      {p.name}/
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Output>

      <Prompt path={path} command="cat */README.md" />
      <Output>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.slug}
              id={p.slug}
              className="group scroll-mt-6 border border-gb-bg2 bg-gb-bg0 p-4 transition-colors hover:border-gb-yellow"
            >
              <header className="mb-2 flex items-baseline justify-between gap-3">
                <h2 className="font-bold text-gb-yellow">
                  <span className="text-gb-gray">##</span> {p.name}
                </h2>
                <span className={`text-xs ${langTone[p.lang] ?? "text-gb-fg4"}`}>● {p.lang}</span>
              </header>
              <p className="text-foreground">{p.summary}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2 text-xs">
                  {p.tags.map((t) => (
                    <span key={t} className="text-gb-aqua">#{t}</span>
                  ))}
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-gb-green underline-offset-4 hover:underline"
                >
                  git clone →
                </a>
              </div>
            </article>
          ))}
        </div>
      </Output>

      <Prompt path={path} command="tail ctf_results.log" />
      <Output>
        <ul>
          {ctfLog.map((c) => (
            <li key={c.event}>
              <span className="text-gb-green">[+]</span> <span className="text-foreground">{c.event}</span>
              <span className="text-gb-gray"> :: </span>
              <span className="text-gb-yellow">{c.result}</span>
            </li>
          ))}
        </ul>
      </Output>

      <CommandLine path={path} />
    </div>
  );
}
