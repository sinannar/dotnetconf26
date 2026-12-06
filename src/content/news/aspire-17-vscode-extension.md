---
title: Attach the debugger without restarting
summary: The Aspire VS Code extension can attach to running .NET and Go resources and gives coding agents safe, summarized inspection tools.
category: Developer tools
published: 2026-12-06
draft: false
featured: true
tags: [Aspire 17, VS Code, debugging, agents]
sourceRefs:
  - sources/news/aspire-news.md#L197-L201@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Attach to a running resource instead of restarting it.
  - Agents can use six new language model tools.
  - Tool results summarize state without exposing raw logs or secrets.
speakerNotes:
  talkingPoints:
    - Debug attachment works for resources started with Run Without Debugging or aspire start.
    - Agents can inspect failures, AppHosts, dashboard state, Hot Reload, and extension output.
  technicalDetails:
    - Debug attachment requires extension v1.25.0 or later and Aspire 17.0 hosting for Go.
    - The broader editor tools require v1.24.0 or later.
  transition: VS Code tooling becomes safer and more app-aware; AppHost parameters become less rigid.
---

## Attach and inspect

- **Attach debugger** to running .NET or Go resources without a restart.
- **ask the agent** to invoke `aspire_resource_debug`.
- **Inspect summarized state** for sessions, AppHosts, launch failures, Hot Reload, dashboard, and output.
