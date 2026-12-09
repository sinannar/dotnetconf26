---
title: '`dotnet test`: clearer live output and cancellation'
summary: Per-assembly counts, live in-flight tests, protocol 1.1.0 output forwarding and two-stage Ctrl+C.
category: Testing
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - dotnet test
  - testing
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L112-L116@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - '**Per-assembly test counts:** The summary line for multi-assembly runs now includes per-assembly counts.'
  - '**Terminal logger arguments:** `--tl`, `--terminallogger`, and `--tlp` are now forwarded to MSBuild instead of being passed as test application arguments.'
  - '**Live display of in-flight tests:** The progress area shows tests that are running, using a new `TestInProgressMessages` IPC event. The panel keeps per-assembly trimming for large parallel runs and is enabled only for interactive ANSI terminals.'
  - '**Two-stage Ctrl+C cancellation:** The first press stops scheduling new test apps and shows a hint; the second press force-kills all child test processes.'
  - '**Protocol 1.1.0 output forwarding:** When the test host supports protocol 1.1.0, stdout/stderr and `IOutputDevice` messages are streamed live through the terminal reporter instead of being shown only on failure.'
speakerNotes:
  talkingPoints:
    - The first Ctrl+C stops scheduling new test apps; the second force-kills child test processes.
  technicalDetails:
    - The in-flight panel is enabled only for interactive ANSI terminals.
  transition: 'Next: Test mobile apps with dotnet test.'
---

## dotnet test output and cancellation

- Per-assembly test counts: The summary line for multi-assembly runs now includes per-assembly counts.
- Terminal logger arguments: --tl, --terminallogger, and --tlp are now forwarded to MSBuild instead of being passed as test application arguments.
- Live display of in-flight tests: The progress area shows tests that are running, using a new TestInProgressMessages IPC event. The panel keeps per-assembly trimming for large parallel runs and is enabled only for interactive ANSI terminals.
- Two-stage Ctrl+C cancellation: The first press stops scheduling new test apps and shows a hint; the second press force-kills all child test processes.
- Protocol 1.1.0 output forwarding: When the test host supports protocol 1.1.0, stdout/stderr and IOutputDevice messages are streamed live through the terminal reporter instead of being shown only on failure.
