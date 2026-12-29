---
tags:
  - red-team
  - roadmap
---

# red-team-journey

[![Build and deploy site](https://github.com/Link2004tw/red-team-journey/actions/workflows/deploy.yml/badge.svg)](https://github.com/Link2004tw/red-team-journey/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Flink2004tw.github.io%2Fred-team-journey%2F&label=website)](https://link2004tw.github.io/red-team-journey/)
![Roadmap](https://img.shields.io/badge/roadmap-2027-7ee787)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)

A public log of my 2027 red team roadmap — web hacking first, then networks and Active Directory, then AWS attacks. Labs, writeups, and my own tools, built as I go.

**Live site:** [link2004tw.github.io/red-team-journey](https://link2004tw.github.io/red-team-journey/)

## Current status

January phase: foundations. TryHackMe Cyber Security 101 in progress, TCP/HTTP flashcard deck running, 2 writeups published.

## Roadmap

8–10 hours a week for 12 months. If university exams land in a month, I drop to 3–4 hours and shift dates.

| When | Focus | Done when | Status |
| --- | --- | --- | --- |
| Jan | Foundations: TryHackMe Cyber Security 101, networking, HTTP | Explain a full TCP/HTTP exchange, scan a box with Nmap | 🔄 In progress |
| Feb–Mar | Web: PortSwigger Apprentice labs (SQLi, XSS, access control, auth, SSRF) | Apprentice labs solved, 4 writeups published | ⬜ Planned |
| Apr | AWS Cloud Practitioner (CLF-C02) | Exam passed | ⬜ Planned |
| May–Jun | TryHackMe Jr Penetration Tester, first HTB machines, privilege escalation | 10 machines rooted | ⬜ Planned |
| Jul | eJPT exam | Certified | ⬜ Planned |
| Aug | Active Directory: HTB Academy modules and lab rooms | Low-priv user → domain admin in a lab | ⬜ Planned |
| Sep–Oct | AWS Solutions Architect Associate (SAA-C03) | Exam passed | ⬜ Planned |
| Nov–Dec | AWS red teaming: flaws.cloud, flaws2.cloud, CloudGoat, Pacu | 5 CloudGoat scenarios written up | ⬜ Planned |

## Published writeups

Latest writeups live on the [website](https://link2004tw.github.io/red-team-journey/writeups/). Highlights:

- [Offensive Security Intro](https://link2004tw.github.io/red-team-journey/writeups/thm-offensive-security-intro.md/) — TryHackMe, easy
- [Defensive Security Intro](https://link2004tw.github.io/red-team-journey/writeups/thm-defensive-security-intro.md/) — TryHackMe, easy

All tools live under [`tools/`](tools/) and on the [website tools page](https://link2004tw.github.io/red-team-journey/tools/).

## Repository structure

```text
red-team-journey/
├── site/                  # Astro website (published to GitHub Pages)
│   └── src/content/       # writeups + tools that render on the site
├── notes/                 # study notes: networking, web, linux, active-directory, aws
├── writeups/              # lab and machine writeups (retired machines only)
│   └── _template.md       # writeup template with frontmatter
├── tools/                 # my own scripts, one README each
├── certs/                 # CLF-C02, eJPT, SAA-C03 study notes
├── private/               # unpublished solutions (gitignored)
├── GRAPH_GROUPS.md        # Obsidian graph view group reference
└── AGENTS.md              # working rules
```

| Path | What lives here |
| --- | --- |
| `site/src/content/writeups/` | Site-rendered writeups (`status: published` only) |
| `site/src/content/tools/` | Site-rendered tool cards |
| `notes/` | Study notes per topic |
| `certs/` | Certification prep notes |
| `tools/` | Reusable scripts I build along the way |

## Methodology & rules

- Labs and authorized systems only — nothing touches production or systems I don't own.
- No flags, passwords, keys, or VPN files in tracked files. Ever.
- Only retired machines and labs that permit publishing get writeups.
- Every writeup passes a secret scan (CI-enforced) before the site deploys.
- Full rules: [AGENTS.md](AGENTS.md).

## Profiles

| Platform | Profile |
| --- | --- |
| TryHackMe | [linktw626](https://tryhackme.com/p/linktw626) |
| Hack The Box | [linktw626](https://profile.hackthebox.com/profile/01a2c24c-6dc0-7f85-9128-d15ec4eb772d) |
| PortSwigger Web Security Academy | [link626](https://portswigger.net/researchers/link626) |

## License

- **Code and tooling** (including `site/`): [MIT](LICENSE)
- **Writeups and notes** (`notes/`, `certs/`, writeup content): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) — share with attribution, no commercial use, adaptations under the same license.
