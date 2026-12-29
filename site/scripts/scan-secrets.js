#!/usr/bin/env node
/**
 * scan-secrets.js
 * Scans the site content directory for secrets that must never be published.
 * Exits non-zero if any match is found, blocking the CI deploy.
 *
 * Patterns flagged:
 *   - HTB flags / flags in general: flag{...}, HTB{...}, flag{...}
 *   - Private keys: -----BEGIN ... PRIVATE KEY-----, .pem, .key, .ovpn
 *   - AWS keys: AKIA..., aws_secret_access_key, AWS_ACCESS_KEY_ID
 *   - GitHub / generic tokens: ghp_, github_pat_, xoxb-, sk- (OpenAI), etc.
 *   - Passwords / secrets in env-like lines: PASSWORD=, SECRET=, TOKEN=
 *   - VPN / config files: *.ovpn, *.pem, *.key
 *
 * Usage: node scan-secrets.js [directory]
 *   Defaults to src/content (the published source of truth).
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.argv[2] ?? path.join(process.cwd(), 'src', 'content');

const PATTERNS = [
  // Flags (CTF / HTB / lab flags)
  { name: 'CTF flag', re: /flag\{[^}]+\}/i },
  { name: 'HTB flag', re: /HTB\{[^}]+\}/i },
  // Private keys / VPN
  { name: 'Private key block', re: /-----BEGIN\s+[A-Z\s]*PRIVATE\s+KEY-----/ },
  { name: 'VPN / key file', re: /\.(ovpn|pem|key)\b/i },
  // AWS credentials
  { name: 'AWS access key ID', re: /AKIA[0-9A-Z]{16}/ },
  { name: 'AWS secret key', re: /aws_secret_access_key/i },
  { name: 'AWS access key id env', re: /AWS_ACCESS_KEY_ID/i },
  // Tokens
  { name: 'GitHub token', re: /(ghp_|github_pat_)[A-Za-z0-9_]{20,}/ },
  { name: 'Slack token', re: /xox[bapr]-[0-9A-Za-z-]{10,}/ },
  { name: 'OpenAI key', re: /sk-[A-Za-z0-9]{20,}/ },
  { name: 'Generic token env', re: /(PASSWORD|SECRET|TOKEN|API_KEY)\s*=\s*\S+/i },
  // Generic "password" assignments
  { name: 'Password assignment', re: /password\s*[:=]\s*\S+/i },
];

const EXTENSIONS = ['.md', '.mdx', '.astro', '.ts', '.js', '.json', '.yaml', '.yml', '.txt', '.html'];
const SKIP_DIRS = ['node_modules', '.astro', 'dist', '.git'];

let findings = 0;
let filesScanned = 0;

function scanFile(filePath) {
  let content;
  try {
    content = fs.readFileSync(filePath, 'utf8');
  } catch {
    return; // unreadable: skip
  }
  filesScanned++;
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const { name, re } of PATTERNS) {
      if (re.test(line)) {
        console.error(`  [!] ${name}: ${filePath}:${i + 1}`);
        findings++;
      }
    }
  }
}

function walk(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.includes(entry.name)) continue;
      walk(full);
    } else if (entry.isFile() && EXTENSIONS.includes(path.extname(entry.name))) {
      scanFile(full);
    }
  }
}

console.log(`Scanning ${ROOT} ...`);
const stat = fs.statSync(ROOT);
if (stat.isFile()) {
  scanFile(ROOT);
} else {
  walk(ROOT);
}

if (findings > 0) {
  console.error(`\n✗ ${findings} secret(s) found across ${filesScanned} file(s). Deploy blocked.`);
  process.exit(1);
}

console.log(`✓ No secrets found (${filesScanned} file(s) scanned).`);
