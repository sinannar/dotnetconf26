---
title: Detach, signal and suspend child processes
summary: Fire-and-forget starts, SafeProcessHandle lifecycle methods and suspended starts give finer control over child processes.
category: Process
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, libraries, Process]
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L23-L48@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
reveals:
  - Process.StartAndForget starts a child you do not intend to wait for, and ProcessStartInfo.StartDetached lets it outlive a terminal exit.
  - ProcessStartInfo.KillOnParentExit (Windows only) terminates the child when the parent process exits.
  - SafeProcessHandle can start, identify, kill, signal and wait for a process without going through Process.
  - ProcessStartInfo.StartSuspended (Windows and macOS) lets you finish setup, such as attaching a debugger, before calling SafeProcessHandle.Resume.
  - Process.TryGetProcessById returns false instead of throwing, and Open and TryOpen open a handle by process ID.
speakerNotes:
  talkingPoints:
    - Some child processes should outlive the caller; others should die with it.
    - Handle-based methods avoid going through Process itself.
    - Suspended starts leave a window to attach a profiler or configure job objects.
  technicalDetails:
    - StartDetached detaches from the parent's session or console.
    - StartSuspended is available on Windows and macOS; KillOnParentExit is Windows only.
  transition: Next, pass in-memory data to Stream-based APIs without copying.
---

## Fire-and-forget launches

- `Process.StartAndForget` starts a child process when you don't intend to wait for it; the runtime detaches the handle automatically.
- `ProcessStartInfo.StartDetached` detaches from the parent's session or console so the child can outlive a terminal exit.
- `ProcessStartInfo.KillOnParentExit` (Windows only) terminates the child when the parent process exits.

## SafeProcessHandle lifecycle methods

`SafeProcessHandle` provides a managed wrapper for a process handle and gains lifecycle methods for advanced scenarios:

- `SafeProcessHandle.Start(ProcessStartInfo)` and a new `SafeProcessHandle.ProcessId` property launch and identify processes without going through `Process` itself.
- `SafeProcessHandle.Kill()` and `SafeProcessHandle.Signal(PosixSignal)` terminate or signal a process by handle.
- `SafeProcessHandle.WaitForExit()` and `SafeProcessHandle.WaitForExitAsync(CancellationToken)` wait for a process to exit by handle.

## Suspended starts and process lookup

`ProcessStartInfo.StartSuspended` starts a process in a suspended state on Windows and macOS. Pair it with `SafeProcessHandle.Resume()` to let it run once setup, such as attaching a debugger or configuring job objects, is finished. `Process.TryGetProcessById(Int32, Process)` returns false instead of throwing when no process with the given ID exists, and `Open(Int32)` and `TryOpen(Int32, SafeProcessHandle)` open a handle to an existing process by ID.

```csharp
var startInfo = new ProcessStartInfo("worker.exe") { StartSuspended = true };
using var process = Process.Start(startInfo)!;

// Attach diagnostics or configure job objects while the process is suspended,
// then call Resume to start execution once your setup is complete.
AttachProfiler(process);
process.SafeHandle.Resume();
```
