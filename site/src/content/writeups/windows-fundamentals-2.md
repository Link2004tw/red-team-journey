---
title: Windows Fundamentals 2
type: writeup
platform: tryhackme
machine: windows-fundamentals-2
difficulty: easy
phase: Jan
date: 2026-12-31
tags:
  - writeups
  - tryhackme
  - foundations
status: published
---

<h2>Recon</h2>
- Overview of Windows fundamentals concepts covered in the room
- Key tools and commands introduced

<h2>Vulnerability</h2>
N/A — introductory/fundamentals room

<h2>Exploitation steps</h2>
N/A — fundamentals/conceptual room

<h2>Tools</h2>
- Computer Management (`compmgmt.msc`) — centralized Microsoft Management Console for storage, device manager, disk management, event viewer, and more
- Run `control /name UserAccountControlSettings` to open User Account Control settings
- Run `C:\Windows\System32\control.exe /name Microsoft.Troubleshooting` to open the troubleshooting control panel
- Run `C:\Windows\System32\cmd.exe /k %windir%\system32\ipconfig.exe` to open IP configuration in a persistent command prompt

<h2>Fix / detection</h2>
- Advanced Windows security concepts
- Windows permissions and sharing
- User Account Control (UAC)
- Run `control /name UserAccountControlSettings` to open User Account Control settings
- Basic firewall configuration
- Run `C:\Windows\System32\control.exe /name Microsoft.Troubleshooting` to open the troubleshooting control panel

<h2>What confused me</h2>
- Key concepts to review before moving to more advanced Windows topics
- Networking fundamentals as they relate to Windows
- Differences between Fundamentals 1 and 2