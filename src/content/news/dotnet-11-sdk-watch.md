---
title: A sturdier dotnet watch loop
summary: dotnet watch integrates with Aspire, recovers from crashes, picks devices for mobile projects and fixes long-standing issues.
category: Dev loop
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, SDK, dotnet watch, Aspire]
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L52-L69@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - dotnet watch can integrate with Aspire app hosts, enabling hot-reload workflows across the full Aspire application model.
  - When the app crashes, dotnet watch relaunches it on the next relevant file change.
  - Ctrl+C handling improves for Windows desktop apps such as Windows Forms and WPF.
  - For MAUI and mobile projects it lists available devices, auto-selects a single device, and offers a searchable picker for several.
  - Fixes include browser refresh for static SSR pages in Blazor Web apps, a framework prompt that looked stuck, spurious WebSocket errors on Ctrl+C and Ctrl+R, and an iOS Hot Reload deadlock.
speakerNotes:
  talkingPoints:
    - The Aspire integration connects this chapter to the Aspire section that follows.
    - Device selection flows through to dotnet build and the launched dotnet run subprocess.
  technicalDetails:
    - After you pick a target framework, dotnet watch calls the ComputeAvailableDevices MSBuild target.
    - Pre-select a device with dotnet watch --device followed by the device ID.
  transition: Next, dotnet reference works from the current directory and with file-based apps.
---

## Long-running local development loops

- **Aspire integration:** `dotnet watch` can now integrate with Aspire app hosts, enabling hot-reload workflows across the full Aspire application model.
- **Crash recovery:** When the app crashes, `dotnet watch` automatically relaunches it on the next relevant file change.
- **Windows desktop support:** Ctrl+C handling is improved for Windows desktop apps such as Windows Forms and WPF.

## Device selection

.NET 11 adds device selection for MAUI and mobile projects. After picking a target framework, `dotnet watch` calls the `ComputeAvailableDevices` MSBuild target, auto-selects when there's a single device, and shows an interactive picker with search when there are several. The chosen device flows through to `dotnet build` and the launched `dotnet run` subprocess, including a re-restore when the device requires a `RuntimeIdentifier` not present in the original restore.

To pre-select a device from the command line:

```sh
dotnet watch --device <device-id>
```

## Fixed issues

- Automatic browser refresh works for static server-side rendered (SSR) pages in Blazor Web apps that use WebAssembly or Auto interactivity.
- The framework selection prompt no longer appears stuck due to two readers both calling `Console.ReadKey()`.
- `Ctrl+C` and `Ctrl+R` no longer surface a spurious `WebSocketException` or `ObjectDisposedException` when the WebSocket transport tears down.
- Hot Reload no longer deadlocks on iOS when `UIKitSynchronizationContext` is installed before the startup hook runs.
