---
title: 'Manage processes by handle with `SafeProcessHandle`'
summary: '`SafeProcessHandle` can start, identify, kill, signal and wait for a process without going through `Process`.'
category: Process
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - libraries
  - Process
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L28-L32@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: SafeProcessHandle lifecycle methods
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#safeprocesshandle-lifecycle-methods
reveals:
  - '`SafeProcessHandle` provides a managed wrapper for a process handle, and gains lifecycle methods for advanced scenarios.'
  - '`SafeProcessHandle.Start(ProcessStartInfo)` and a new `SafeProcessHandle.ProcessId` property — launch and identify processes without going through Process itself.'
  - '`SafeProcessHandle.Kill()` and `SafeProcessHandle.Signal(PosixSignal)` — terminate or signal a process by handle.'
  - '`SafeProcessHandle.WaitForExit()` and `SafeProcessHandle.WaitForExitAsync(CancellationToken)` — wait for a process to exit by handle.'
speakerNotes:
  talkingPoints:
    - The handle becomes enough to start, identify, signal, terminate and wait for a process.
  technicalDetails:
    - Signal takes a PosixSignal value.
  transition: 'Next: Suspended starts and process lookup.'
---

## SafeProcessHandle lifecycle methods

`SafeProcessHandle` Provides a managed wrapper for a process handle. `SafeProcessHandle` gains lifecycle methods for advanced scenarios:
- `SafeProcessHandle.Start(ProcessStartInfo)` and a new `SafeProcessHandle.ProcessId` property — launch and identify processes without going through Process itself.
- `SafeProcessHandle.Kill()` and `SafeProcessHandle.Signal(PosixSignal)` — terminate or signal a process by handle.
- `SafeProcessHandle.WaitForExit()` and `SafeProcessHandle.WaitForExitAsync(CancellationToken)` — wait for a process to exit by handle.
