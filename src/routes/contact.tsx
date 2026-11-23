import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CommandLine } from "@/components/terminal/CommandLine";
import { Output, Prompt } from "@/components/terminal/Prompt";
import { owner } from "@/lib/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Taher V — Hire a Security-Minded Engineer" },
      {
        name: "description",
        content: "Get in touch with Taher V about internships, junior security roles or collaboration.",
      },
      { property: "og:title", content: "Contact Taher V" },
      { property: "og:description", content: "Email, GitHub and LinkedIn for Taher V — open to security roles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const path = "~/contact";
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const links = [
    { key: "email", value: owner.email, href: `mailto:${owner.email}` },
    { key: "github", value: owner.github.replace("https://", ""), href: owner.github },
    { key: "linkedin", value: owner.linkedin.replace("https://", ""), href: owner.linkedin },
  ];

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || "your portfolio"}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${owner.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div>
      <Prompt path={path} command="cat contact.json" typed delay={0.15} />
      <Output delay={0.75}>
        <h1 className="sr-only">Contact</h1>
        <pre className="whitespace-pre-wrap">
          <span className="text-gb-fg4">{"{"}</span>
          {"\n"}
          {links.map((l, i) => (
            <span key={l.key}>
              {"  "}
              <span className="text-gb-blue">"{l.key}"</span>
              <span className="text-gb-fg4">: </span>
              <a href={l.href} target="_blank" rel="noreferrer" className="text-gb-green underline-offset-4 hover:underline">
                "{l.value}"
              </a>
              {i < links.length - 1 ? <span className="text-gb-fg4">,</span> : null}
              {"\n"}
            </span>
          ))}
          {"  "}
          <span className="text-gb-blue">"status"</span>
          <span className="text-gb-fg4">: </span>
          <span className="text-gb-yellow">"{owner.status}"</span>
          {"\n"}
          <span className="text-gb-fg4">{"}"}</span>
        </pre>
      </Output>

      <Prompt path={path} command="./send_message.sh" />
      <Output>
        <form onSubmit={onSubmit} className="max-w-2xl space-y-3 border border-gb-bg2 bg-gb-bg0 p-4">
          <label className="block">
            <span className="text-gb-aqua">? </span>
            <span className="text-foreground">Your name:</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 block w-full border-b border-gb-bg3 bg-transparent py-1 text-gb-yellow caret-gb-yellow outline-none focus:border-gb-yellow"
              placeholder="Ada Lovelace"
            />
          </label>
          <label className="block">
            <span className="text-gb-aqua">? </span>
            <span className="text-foreground">Message:</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              className="mt-1 block w-full resize-y border-b border-gb-bg3 bg-transparent py-1 text-gb-yellow caret-gb-yellow outline-none focus:border-gb-yellow"
              placeholder="We'd love to talk about a security internship..."
            />
          </label>
          <button
            type="submit"
            className="bg-gb-yellow px-4 py-1.5 font-bold text-primary-foreground transition-shadow hover:shadow-[var(--glow-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            [ send ]
          </button>
          {sent && <p className="text-gb-green">[+] opening your mail client...</p>}
        </form>
      </Output>

      <Prompt path={path} command="gpg --list-keys taher" />
      <Output>
        <p><span className="text-gb-gray">pub</span>   ed25519 2025-01-01 [SC]</p>
        <p className="pl-6 text-gb-yellow">7A3F 91C2 0D4E B8A1 5F62  C9E0 4B17 3D8F A2C6 E519</p>
        <p><span className="text-gb-gray">uid</span>   [ultimate] {owner.name} &lt;{owner.email}&gt;</p>
      </Output>

      <CommandLine path={path} />
    </div>
  );
}
