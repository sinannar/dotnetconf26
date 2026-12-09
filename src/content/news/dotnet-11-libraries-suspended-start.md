---
title: Suspended starts and process lookup
summary: '`StartSuspended` leaves time for setup before `Resume`, and `TryGetProcessById`, `Open` and `TryOpen` find existing processes.'
category: Process
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - libraries
  - Process
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L34-L48@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: Suspended starts and process lookup
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#suspended-starts-and-process-lookup
reveals:
  - '`System.Diagnostics.Process` adds finer control over starting and finding processes.'
  - '`ProcessStartInfo.StartSuspended` starts a process in a suspended state on Windows and macOS. Pair it with `SafeProcessHandle.Resume()` to let it run once you’ve finished any setup, such as attaching a debugger or configuring job objects.'
  - '`Process.TryGetProcessById(Int32, Process)` returns false instead of throwing when no process with the given ID exists.'
  - '`Open(Int32)` and `TryOpen(Int32, SafeProcessHandle)` open a handle to an existing process by ID.'
speakerNotes:
  talkingPoints:
    - A suspended start leaves a window to attach a profiler or configure job objects before the process runs.
    - TryGetProcessById avoids exceptions when the process is gone.
  technicalDetails:
    - StartSuspended works on Windows and macOS and is paired with SafeProcessHandle.Resume().
  transition: 'Next: Wrap in-memory data as a Stream.'
---

## Suspended starts and process lookup

`System.Diagnostics.Process` adds finer control over starting and finding processes:
- `ProcessStartInfo.StartSuspended` starts a process in a suspended state on Windows and macOS. Pair it with `SafeProcessHandle.Resume()` to let it run once you've finished any setup, such as attaching a debugger or configuring job objects.
- `Process.TryGetProcessById(Int32, Process)` returns false instead of throwing when no process with the given ID exists.
- `Open(Int32)` and `TryOpen(Int32, SafeProcessHandle)` open a handle to an existing process by ID.

```csharp
var startInfo = new ProcessStartInfo("worker.exe") { StartSuspended = true };
using var process = Process.Start(startInfo)!;

// Attach diagnostics or configure job objects while the process is suspended,
// then call Resume to start execution once your setup is complete.
AttachProfiler(process);
process.SafeHandle.Resume();
```
