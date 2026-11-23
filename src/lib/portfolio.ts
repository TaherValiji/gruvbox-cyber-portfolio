// Portfolio content lives here so it can be edited in one place.
export const owner = {
  name: "Taher V",
  user: "taher",
  host: "kali",
  tagline: "Computer Science · Cyber Security",
  status: "Open to internships & junior security roles",
  email: "taher@example.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

export const neofetch: Array<[string, string]> = [
  ["OS", "Kali GNU/Linux Rolling x86_64"],
  ["Host", owner.name],
  ["Kernel", "cs-sec 6.9.0-portfolio"],
  ["Shell", "zsh 5.9"],
  ["Terminal", "alacritty"],
  ["Theme", "gruvbox-dark [hard]"],
  ["Focus", "Pentesting, Network Security, Systems"],
  ["Langs", "Python, C, Rust, Go, Bash, SQL"],
  ["Status", owner.status],
];

export const skills: Array<{ name: string; level: number }> = [
  { name: "Web App Pentesting", level: 85 },
  { name: "Network Security", level: 80 },
  { name: "Python / Scripting", level: 90 },
  { name: "Linux Internals", level: 75 },
  { name: "Reverse Engineering", level: 60 },
  { name: "Cryptography", level: 65 },
];

export const tools = [
  "nmap", "burpsuite", "wireshark", "metasploit", "ghidra", "gdb",
  "docker", "wazuh", "splunk", "git", "neovim", "tmux",
];

export const certs: Array<{ name: string; status: "done" | "progress" }> = [
  { name: "CompTIA Security+", status: "done" },
  { name: "eJPT — Junior Penetration Tester", status: "done" },
  { name: "OSCP — Offensive Security Certified Professional", status: "progress" },
];

export const history: Array<{ when: string; what: string; where: string }> = [
  { when: "2025 —", what: "Security Analyst Intern", where: "Blue-team SOC, alert triage & detection rules" },
  { when: "2024", what: "Top 3% on TryHackMe", where: "200+ rooms, King of the Hill regular" },
  { when: "2023 —", what: "B.Sc. Computer Science", where: "Specialising in security & networks" },
  { when: "2022", what: "First CTF", where: "Got hooked after a 3am buffer overflow" },
];

export type Project = {
  slug: string;
  name: string;
  lang: string;
  summary: string;
  tags: string[];
  url: string;
  size: string;
  date: string;
};

export const projects: Project[] = [
  {
    slug: "netsniff-rs",
    name: "netsniff-rs",
    lang: "Rust",
    summary: "Packet sniffer and protocol decoder for TCP/UDP/DNS/HTTP with a live TUI and pcap export.",
    tags: ["networking", "rust", "tui"],
    url: "https://github.com/",
    size: "4.2K",
    date: "Oct 12",
  },
  {
    slug: "vulnscan",
    name: "vulnscan",
    lang: "Python",
    summary: "Automated web vulnerability scanner that crawls apps and tests for XSS, SQLi and open redirects.",
    tags: ["web", "appsec", "automation"],
    url: "https://github.com/",
    size: "3.8K",
    date: "Aug 03",
  },
  {
    slug: "homelab-soc",
    name: "homelab-soc",
    lang: "Docker",
    summary: "Home SOC with Wazuh, Suricata and an ELK stack — custom detection rules mapped to MITRE ATT&CK.",
    tags: ["blue-team", "siem", "detection"],
    url: "https://github.com/",
    size: "2.1K",
    date: "Jun 21",
  },
  {
    slug: "cipherlab",
    name: "cipherlab",
    lang: "Python",
    summary: "Hands-on implementations of classic crypto attacks: padding oracle, RSA small-e, ECB byte-at-a-time.",
    tags: ["crypto", "education"],
    url: "https://github.com/",
    size: "1.6K",
    date: "Mar 09",
  },
  {
    slug: "tinykern",
    name: "tinykern",
    lang: "C",
    summary: "Hobby x86 kernel with paging, a round-robin scheduler and a tiny shell — built to learn OS internals.",
    tags: ["systems", "os", "low-level"],
    url: "https://github.com/",
    size: "5.4K",
    date: "Jan 17",
  },
  {
    slug: "ctf-writeups",
    name: "ctf-writeups",
    lang: "Markdown",
    summary: "Detailed writeups from HackTheBox, TryHackMe and university CTFs — pwn, web, forensics.",
    tags: ["ctf", "writeups"],
    url: "https://github.com/",
    size: "9.9K",
    date: "Nov 02",
  },
];

export const ctfLog: Array<{ event: string; result: string }> = [
  { event: "University CTF 2025", result: "1st place · team lead" },
  { event: "HackTheBox Cyber Apocalypse", result: "Top 5% of 8,000+ teams" },
  { event: "picoCTF", result: "Top 2% global" },
];
