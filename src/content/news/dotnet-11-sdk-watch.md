---
title: A sturdier dotnet watch loop
summary: dotnet watch integrates with Aspire, recovers from crashes, improves Windows desktop Ctrl+C and selects mobile devices.
category: Dev loop
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - SDK
  - dotnet watch
  - Aspire
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L52-L63@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
  - label: dotnet watch improvements
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#dotnet-watch-improvements
reveals:
  - .NET 11 adds several `dotnet watch` improvements for long-running local development loops.
  - '**Aspire integration:** `dotnet watch` can now integrate with Aspire app hosts, enabling hot-reload workflows across the full Aspire application model.'
  - '**Crash recovery:** When the app crashes, `dotnet watch` automatically relaunches it on the next relevant file change.'
  - '**Windows desktop support:** Ctrl+C handling is improved for Windows desktop apps such as Windows Forms and WPF.'
  - .NET 11 also adds device selection for `MAUI` and mobile projects. After picking a target framework, `dotnet watch` calls the `ComputeAvailableDevices` MSBuild target, auto-selects when there’s a single device, and shows an interactive picker with search when there are several.
  - The chosen device flows through to `dotnet build` and the launched `dotnet run` subprocess, including a re-restore when the device requires a `RuntimeIdentifier` not present in the original restore.
  - To pre-select a device from the command line, use `dotnet watch --device <device-id>`.
speakerNotes:
  talkingPoints:
    - The Aspire integration connects this chapter to the Aspire section that follows.
    - Mobile and MAUI projects get a device picker that flows into build and run.
  technicalDetails:
    - The device selection step calls the ComputeAvailableDevices MSBuild target.
  transition: 'Next: dotnet watch fixes long-standing issues.'
---

## dotnet watch improvements

.NET 11 adds several `dotnet watch` improvements for long-running local development loops:
- Aspire integration: `dotnet watch` can now integrate with Aspire app hosts, enabling hot-reload workflows across the full Aspire application model.
- Crash recovery: When the app crashes, `dotnet watch` automatically relaunches it on the next relevant file change.
- Windows desktop support: Ctrl+C handling is improved for Windows desktop apps such as Windows Forms and WPF.

.NET 11 also adds device selection for `MAUI` and mobile projects. After picking a target framework, `dotnet watch` calls the `ComputeAvailableDevices` MSBuild target, auto-selects when there's a single device, and shows an interactive picker with search when there are several. The chosen device flows through to `dotnet build` and the launched `dotnet run` subprocess, including a re-restore when the device requires a `RuntimeIdentifier` not present in the original restore.

To pre-select a device from the command line, use:
```sh
dotnet watch --device <device-id>
```
