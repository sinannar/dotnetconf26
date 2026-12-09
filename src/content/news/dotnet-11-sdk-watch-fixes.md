---
title: '`dotnet watch` fixes long-standing issues'
summary: Browser refresh for static SSR pages, a stuck prompt, spurious WebSocket errors and an iOS Hot Reload deadlock are fixed.
category: Dev loop
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - dotnet watch
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L65-L69@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - The following long-standing `dotnet watch` issues are fixed.
  - Automatic browser refresh works for static server-side rendered (SSR) pages in Blazor Web apps that use WebAssembly or Auto interactivity.
  - The framework selection prompt no longer appears stuck due to two readers both calling `Console.ReadKey()`.
  - '`Ctrl+C` and `Ctrl+R` no longer surface a spurious `WebSocketException` or `ObjectDisposedException` when the WebSocket transport tears down.'
  - Hot Reload no longer deadlocks on iOS when `UIKitSynchronizationContext` is installed before the startup hook runs.
speakerNotes:
  talkingPoints:
    - These are fixes rather than new features, aimed at long-running watch sessions.
  technicalDetails:
    - The stuck prompt came from two readers both calling Console.ReadKey().
  transition: 'Next: dotnet reference works from the current directory.'
---

## dotnet watch fixes

The following long-standing `dotnet watch` issues are fixed:
- Automatic browser refresh works for static server-side rendered (SSR) pages in Blazor Web apps that use WebAssembly or Auto interactivity.
- The framework selection prompt no longer appears stuck due to two readers both calling `Console.ReadKey()`.
- `Ctrl+C` and `Ctrl+R` no longer surface a spurious `WebSocketException` or `ObjectDisposedException` when the WebSocket transport tears down.
- Hot Reload no longer deadlocks on iOS when `UIKitSynchronizationContext` is installed before the startup hook runs.
