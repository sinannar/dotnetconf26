---
title: dotnet test gets faster, clearer feedback
summary: Microsoft Testing Platform mode adds dependency skipping, runner selection, exclude patterns, live progress and gentler cancellation.
category: Testing
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, SDK, dotnet test, testing]
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L106-L116@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - --no-dependencies skips building project-to-project references, and --use-current-runtime (--ucr) targets the current runtime during restore and build.
  - The DOTNET_TEST_RUNNER environment variable selects VSTest or Microsoft.Testing.Platform without changing global.json.
  - --test-modules patterns that start with ! are excludes, and whitespace between semicolons is trimmed so YAML-folded CI expressions work.
  - Output improves with per-assembly test counts, a live display of in-flight tests, and live stdout and stderr forwarding when the test host supports protocol 1.1.0.
  - Ctrl+C is two-stage, with a first press that stops scheduling new test apps and a second that force-kills all child test processes.
speakerNotes:
  talkingPoints:
    - These changes apply when dotnet test runs through Microsoft Testing Platform.
    - Several options match what dotnet build and dotnet publish already offer.
  technicalDetails:
    - Terminal logger arguments --tl, --terminallogger and --tlp are now forwarded to MSBuild instead of the test application.
    - The in-flight tests panel is enabled only for interactive ANSI terminals.
  transition: Next, dotnet test for mobile apps.
---

## New capabilities in Microsoft Testing Platform mode

- `--no-dependencies` skips building project-to-project references, matching the existing `dotnet build --no-dependencies` behavior.
- The `DOTNET_TEST_RUNNER` environment variable selects the test runner without requiring a `global.json` change. Set it to `VSTest` or `Microsoft.Testing.Platform` to override `global.json` for the current session.
- `--use-current-runtime` / `--ucr` targets the current runtime during restore and build, matching the option already available on `dotnet build` and `dotnet publish`.
- `--test-modules` exclusion patterns: patterns starting with `!` are now treated as excludes, and whitespace between semicolons is trimmed, making YAML-folded CI expressions work correctly.
- Per-assembly test counts: the summary line for multi-assembly runs now includes per-assembly counts.
- Terminal logger arguments: `--tl`, `--terminallogger`, and `--tlp` are now forwarded to MSBuild instead of being passed as test application arguments.
- Live display of in-flight tests: the progress area shows tests that are running, using a new `TestInProgressMessages` IPC event. The panel keeps per-assembly trimming for large parallel runs and is enabled only for interactive ANSI terminals.
- Two-stage Ctrl+C cancellation: the first press stops scheduling new test apps and shows a hint; the second press force-kills all child test processes.
- Protocol 1.1.0 output forwarding: when the test host supports protocol 1.1.0, stdout/stderr and `IOutputDevice` messages are streamed live through the terminal reporter instead of being shown only on failure.
