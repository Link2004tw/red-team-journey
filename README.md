---
tags:
  - red-team
  - roadmap
---

# red-team-journey

A public log of my 2027 red team roadmap: web hacking first, then networks and Active Directory, then AWS attacks. Built as I go — labs, writeups, and my own tools.

The full month-by-month plan is in my "Red Team Roadmap 2027" notes.

## Progress

Live progress is tracked in my Obsidian vault with TaskNotes: a kanban grouped by roadmap phase, plus a daily check list driven by my weekly study routine. The plan itself:

| Month | Focus | Done when |
| --- | --- | --- |
| Jan | Foundations: TryHackMe Cyber Security 101, networking, HTTP | Explain a full TCP/HTTP exchange, scan a box with Nmap |
| Feb–Mar | Web: PortSwigger Apprentice labs (SQLi, XSS, access control, auth, SSRF) | Labs solved, 4 writeups published |
| Apr | AWS Cloud Practitioner (CLF-C02) | Exam passed |
| May–Jun | TryHackMe Jr Penetration Tester, first HTB machines, privesc | 10 machines rooted |
| Jul | eJPT exam | Certified |
| Aug | Active Directory: HTB Academy modules and lab rooms | Low-priv user → domain admin in a lab |
| Sep–Oct | AWS Solutions Architect Associate (SAA-C03) | Exam passed |
| Nov–Dec | AWS red teaming: flaws.cloud, flaws2.cloud, CloudGoat, Pacu | 5 CloudGoat scenarios written up |

## Profiles

- TryHackMe: [linktw626](https://tryhackme.com/p/linktw626)
- Hack The Box: linktw626 *([TODO: verify] grab your profile URL from https://app.hackthebox.com and paste it here)*
- PortSwigger Web Security Academy: [link626](https://portswigger.net/researchers/link626)

## Repo layout

- `notes/` — study notes: networking, web, linux, active-directory, aws
- `writeups/` — lab and machine writeups (retired machines only), one template in `_template.md`
- `tools/` — my own scripts, each with a README
- `certs/` — study notes for CLF-C02, eJPT, SAA-C03
- `private/` — unpublished solutions, ignored by git

## Rules

See [AGENTS.md](AGENTS.md). Short version: labs and authorized systems only, no flags/passwords/keys/VPN files in tracked files, publish only retired machines and labs that allow it.