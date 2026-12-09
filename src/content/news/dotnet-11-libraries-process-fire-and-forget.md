---
title: Start processes you don’t wait for
summary: '`StartAndForget`, `StartDetached` and `KillOnParentExit` control whether a child outlives its parent.'
category: Process
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - libraries
  - Process
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L23-L26@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: Fire-and-forget launches
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#fire-and-forget-launches
reveals:
  - '`Process.StartAndForget` — starts a child process when you don’t intend to wait for it; the runtime detaches the handle automatically.'
  - '`ProcessStartInfo.StartDetached` — detaches from the parent’s session/console so the child can outlive a terminal exit.'
  - '`ProcessStartInfo.KillOnParentExit` (Windows only) — the child is terminated when the parent process exits.'
speakerNotes:
  talkingPoints:
    - Some child processes should outlive the caller; others should die with it.
    - StartDetached and KillOnParentExit express those two intents.
  technicalDetails:
    - KillOnParentExit is Windows only.
  transition: 'Next: Manage processes by handle with SafeProcessHandle.'
---

## Fire-and-forget launches

- `Process.StartAndForget` — starts a child process when you don't intend to wait for it; the runtime detaches the handle automatically.
- `ProcessStartInfo.StartDetached` — detaches from the parent's session/console so the child can outlive a terminal exit.
- `ProcessStartInfo.KillOnParentExit` (Windows only) — the child is terminated when the parent process exits.
