---
title: Microsoft Run App
description: Run Microsoft applications and troubleshooting tools from the Run dialog
category: windows
repoPath: tools/microsoft-run-app
status: published
---

## Overview

The Microsoft Run command (`rundll32.exe` and `control.exe`) allows you to quickly open Microsoft applications and troubleshooting tools from the Run dialog (Win+R).

## Common Microsoft Run Commands

- `control /name Microsoft.Troubleshooting` - Open Troubleshooting control panel
- `control /name UserAccountControlSettings` - Open User Account Control settings
- `compmgmt.msc` - Open Computer Management
- `msconfig` - Open System Configuration
- `services.msc` - Open Services manager
- `diskmgmt.msc` - Open Disk Management
- `devmgmt.msc` - Open Device Manager
- `appwiz.cpl` - Open Programs and Features
- `msinfo32` - Open System Information
- `rundll32.exe shell32.dll,Control_RunDLL hotplug.dll` - Open Hardware and Sound settings

## Usage

Press `Win + R` to open the Run dialog, then type any of the commands above to quickly open the corresponding Microsoft tool or settings page.

## Troubleshooting

If a Run command doesn't work:
- Ensure you're running Windows 10 or later
- Check that the Command Prompt isn't restricted by Group Policy
- Verify the command spelling is correct
- Some commands may require administrator privileges