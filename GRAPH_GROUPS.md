# Graph Groups

Obsidian graph view groups for the red-team-journey vault. Configure these in the graph view settings (Group by tag or Group by property) to color-code and cluster your nodes.

## Groups by Tag

| Tag | Color | What it groups |
|-----|-------|----------------|
| `#writeups` | Green | All lab/machine writeups |
| `#tools` | Purple | Your own red team scripts |
| `#cert` | Blue | Certification study notes |
| `#pentest` | Orange | Penetration testing content |
| `#web` | Red | Web application security |
| `#active-directory` | Red | Active Directory / Windows |
| `#aws` | Blue | AWS cloud |
| `#linux` | Yellow | Linux |
| `#networking` | Yellow | Networking |
| `#foundations` | Yellow | Foundations (Jan roadmap) |
| `#flashcards` | Yellow | Spaced repetition cards |
| `#tryhackme` | Cyan | TryHackMe rooms |
| `#hackthebox` | Cyan | Hack The Box machines |
| `#portswigger` | Cyan | PortSwigger labs |
| `#cloudgoat` | Cyan | AWS flaws/CloudGoat |
| `#red-team` | Magenta | Top-level roadmap |
| `#roadmap` | Magenta | Roadmap tracking |
| `#rules` | Magenta | AGENTS.md rules |

## Groups by Property (YAML frontmatter)

### `type`
| Value | Groups |
|-------|--------|
| `note` | Study notes |
| `writeup` | Lab/machine writeups |
| `tool` | Your own scripts |
| `cert` | Certification notes |
| `note-section` | Folder section READMEs |
| `writeup-section` | Writeup platform folders |

### `platform`
| Value | Groups |
|-------|--------|
| `tryhackme` | TryHackMe |
| `hackthebox` | Hack The Box |
| `portswigger` | PortSwigger |
| `cloudgoat` | AWS CloudGoat |

### `difficulty`
| Value | Groups |
|-------|--------|
| `easy` | Easy labs/machines |
| `medium` | Medium labs/machines |
| `hard` | Hard labs/machines |
| `insider` | Insider labs/machines |

### `status`
| Value | Groups |
|-------|--------|
| `draft` | Unpublished writeups |
| `published` | Published writeups |

### `phase`
| Value | Roadmap month |
|-------|---------------|
| `Jan` | Foundations (THM 101, networking, HTTP) |
| `Feb-Mar` | Web (PortSwigger Apprentice) |
| `Apr` | AWS Cloud Practitioner |
| `May-Jun` | THM Jr PT, first HTB machines |
| `Jul` | eJPT exam |
| `Aug` | Active Directory |
| `Sep-Oct` | AWS Solutions Architect |
| `Nov-Dec` | AWS red teaming |

### `category` (tools only)
| Value | Groups |
|-------|--------|
| `web` | Web tools |
| `networking` | Networking tools |
| `linux` | Linux tools |
| `aws` | AWS tools |

## Suggested Graph Configurations

### By Content Type
Group by `type` property → see notes vs writeups vs tools vs certs at a glance.

### By Roadmap Phase
Group by `phase` property → see how your progress maps to the 2027 roadmap.

### By Platform
Group by `platform` property → cluster all TryHackMe, HTB, PortSwigger, CloudGoat nodes.

### By Publish Status
Group by `status` property → quickly spot draft writeups that need sanitizing before publishing.

## How to Configure

1. Open the graph view in Obsidian
2. Click the graph settings (filter icon)
3. Under "Groups," choose "Tag" or a YAML property (e.g., `type`, `platform`, `phase`)
4. Assign colors to each group value
5. Save as a graph view preset if desired

## Notes

- All folder `README.md` files now have frontmatter so sections appear as nodes too.
- Writeups use `status: draft` by default — flip to `published` when ready to share publicly.
- The `private/` folder is excluded from the site and should not contain sensitive material.
