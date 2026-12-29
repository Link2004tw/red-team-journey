# red-team-journey

## Repo structure

```text
red-team-journey/
├── README.md              # goal, progress table, profile links
├── files.md               # this file
├── AGENTS.md              # rules for the agent
├── .gitignore             # .env, *.ovpn, *.pem, *.key, loot/, private/
├── notes/                 # networking/ web/ linux/ active-directory/ aws/
├── writeups/
│   ├── _template.md
│   ├── portswigger/
│   ├── tryhackme/
│   ├── hackthebox/        # retired machines only
│   └── cloudgoat/
├── tools/                 # your own scripts, each with a README
│   ├── port-scanner/
│   ├── dir-buster/
│   ├── sqli-blind/
│   ├── privesc-check/
│   └── iam-auditor/
├── certs/                 # study notes: clf-c02/ ejpt/ saa-c03/
└── private/               # ignored by git: unpublished solutions
```

## AGENTS.md (copy into its own file)

```markdown
- Act as a tutor. Ask what I tried before helping.
- Give hints in steps. Show a full solution only if I ask.
- Let me write the core logic; review it afterwards.
- Work only on labs and systems I am authorized to test.
- Never store flags, passwords, keys or VPN files in tracked files.
- When a task is done, update its checkbox and draft the writeup outline.
```

## writeups/_template.md

```markdown
# Name
Platform: | Difficulty: | Date: | Tags:

## Recon
## Vulnerability
## Exploitation steps
## Fix / detection
## What confused me
```

## Tasks

### January: foundations
- [ ] Create the repo, .gitignore, AGENTS.md and template
- [ ] Sign up for AWS Student Rewards
- [ ] Finish TryHackMe Cyber Security 101
- [ ] Build `port-scanner`: TCP connect scan with threads

### February to March: web
- [ ] Solve Apprentice labs: SQLi, XSS, access control, auth, SSRF
- [ ] Publish 4 writeups
- [ ] Build `dir-buster`: wordlist discovery with rate limiting
- [ ] Build `sqli-blind`: extract data from a PortSwigger lab
- [ ] Earn 21 Builder Center badges

### April: AWS
- [ ] Write IAM, S3, EC2 and VPC notes
- [ ] Pass CLF-C02

### May to July: pentesting
- [ ] Finish the Jr Penetration Tester path
- [ ] Root 10 machines
- [ ] Build `privesc-check`: list SUID files, sudo rights, writable cron jobs
- [ ] Pass eJPT

### August: Active Directory
- [ ] Get from low-privilege user to domain admin in a lab
- [ ] Write an attack path note with detections

### September to October: AWS architecture
- [ ] Pass SAA-C03

### November to December: cloud red team
- [ ] Finish flaws.cloud and flaws2.cloud
- [ ] Write up 5 CloudGoat scenarios
- [ ] Build `iam-auditor`: flag risky IAM policies with boto3
