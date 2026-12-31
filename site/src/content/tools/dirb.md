---
title: Dirb
description: Directory brute-forcing tool for web content discovery
category: web
repoPath: tools/dirb
status: published
---

Dirb is a web content scanner. It looks for existing web pages and web content on web/application servers. This tool is used for:

- Web application security testing
- Content enumeration
- Directory and file discovery
- Web server assessment

Basic usage:
- `dirb http://example.com/ wordlist.txt` - Basic scan with wordlist
- `dirb http://example.com/ -r` - Recursive scanning
- `dirb http://example.com/ -s` - Skip mirroring

Common flags:
- `-r` / `--recursive` - Recursive mode
- `-s` / `--no-recursive` - Don't recurse into found items
- `-z` / `--time` - Set time limit
- `-S` / `--status` - Filter by HTTP status codes
- `-X` / `--extensions` - Specify file extensions to search for