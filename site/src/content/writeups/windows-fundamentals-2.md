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

## Recon
- Overview of Windows fundamentals concepts covered in the room
- Key tools and commands introduced

## Vulnerability
N/A — introductory/fundamentals room

## Exploitation steps
N/A — fundamentals/conceptual room

## Tools
- Computer Management (`compmgmt.msc`) — centralized Microsoft Management Console for storage, device manager, disk management, event viewer, and more
- Run `control /name UserAccountControlSettings` to open User Account Control settings
- Run `C:\Windows\System32\control.exe /name Microsoft.Troubleshooting` to open the troubleshooting control panel
- Run `C:\Windows\System32\cmd.exe /k %windir%\system32\ipconfig.exe` to open IP configuration in a persistent command prompt

## Fix / detection
- Advanced Windows security concepts
- Windows permissions and sharing
- User Account Control (UAC)
- Run `control /name UserAccountControlSettings` to open User Account Control settings
- Basic firewall configuration
- Run `C:\Windows\System32\control.exe /name Microsoft.Troubleshooting` to open the troubleshooting control panel

## What confused me
- Key concepts to review before moving to more advanced Windows topics
- Networking fundamentals as they relate to Windows
- Differences between Fundamentals 1 and 2