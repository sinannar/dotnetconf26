---
title: Attach the debugger without restarting
summary: The Aspire VS Code extension can attach to running .NET and Go resources and gives coding agents safe, summarized inspection tools.
category: Developer tools
published: 2026-12-06
draft: false
featured: true
tags:
  - Aspire 17
  - VS Code
  - debugging
  - agents
sourceRefs:
  - sources/news/aspire-news.md#L197-L201@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: VS Code Extension
    url: https://aspire.dev/whats-new/aspire-17/#-visual-studio-code-extension
reveals:
  - The Aspire extension for VS Code can attach a debugger to resources that are already running, and it gives coding agents new tools to inspect your app.
  - '**Attach debugger:** Right-click a running .NET project or Go resource in the Aspire view and select **Attach debugger**. Attach works for resources started with **Run Without Debugging** or `aspire start`, and it doesn’t restart the resource. Agents can request the same action with the `aspire_resource_debug` language model tool. This feature requires extension v1.25.0 or later, and Go resources also require Aspire 17.0 hosting.'
  - '**Editor-assistance tools:** Six new language model tools let agents check debug session status, list the AppHosts that VS Code runs, explain the latest launch failure, and check whether Hot Reload applies to a resource. Agents can also open the dashboard and the Aspire output channel. These tools require extension v1.24.0 or later.'
  - '**Safe results:** The tools return summarized state instead of raw logs, compiler output, environment variables, or dashboard login URLs.'
speakerNotes:
  talkingPoints:
    - Debug attachment works for resources started with Run Without Debugging or aspire start.
    - Agents can inspect failures, AppHosts, dashboard state, Hot Reload, and extension output.
  technicalDetails:
    - Debug attachment requires extension v1.25.0 or later and Aspire 17.0 hosting for Go.
    - The broader editor tools require v1.24.0 or later.
  transition: 'Next: Let a parameter be optional.'
---

## VS Code extension

The Aspire extension for VS Code can attach a debugger to resources that are already running, and it gives coding agents new tools to inspect your app:
- **Attach debugger:** Right-click a running .NET project or Go resource in the Aspire view and select **Attach debugger**. Attach works for resources started with **Run Without Debugging** or `aspire start`, and it doesn’t restart the resource. Agents can request the same action with the `aspire_resource_debug` language model tool. This feature requires extension v1.25.0 or later, and Go resources also require Aspire 17.0 hosting.
- **Editor-assistance tools:** Six new language model tools let agents check debug session status, list the AppHosts that VS Code runs, explain the latest launch failure, and check whether Hot Reload applies to a resource. Agents can also open the dashboard and the Aspire output channel. These tools require extension v1.24.0 or later.
- **Safe results:** The tools return summarized state instead of raw logs, compiler output, environment variables, or dashboard login URLs.
