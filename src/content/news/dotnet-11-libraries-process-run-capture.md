---
title: Run a process and capture its output in one call
summary: 'New one-shot `Process` APIs launch a child process and return its exit status and output without manual setup.'
category: Process
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - libraries
  - Process
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L5-L21@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: Run-and-capture helpers
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#run-and-capture-helpers
reveals:
  - New one-shot APIs let you launch a process and get its result without manual setup.
  - '`Process.Run` and `Process.RunAsync` — launch a process and return an exit-status result.'
  - '`Process.RunAndCaptureText` and `Process.RunAndCaptureTextAsync` — launch and capture stdout/stderr together with exit code.'
  - '`Process.ReadAllText(Nullable<TimeSpan>)`, `Process.ReadAllBytes(Nullable<TimeSpan>)`, and their async variants — read a child process’s standard output in a single call.'
  - '`Process.ReadAllLines(Nullable<TimeSpan>)` — synchronously reads all lines of output from a child process, returning a sequence of `ProcessOutputLine` values that distinguish stdout from stderr.'
  - '`Process.ReadAllLinesAsync(CancellationToken)` — returns a stream of `ProcessOutputLine` values that distinguish stdout from stderr without string parsing.'
speakerNotes:
  talkingPoints:
    - Launching a process and reading its result no longer needs manual setup.
    - The sample runs git status --porcelain and prints the output and the exit code.
  technicalDetails:
    - ProcessOutputLine values distinguish stdout from stderr without string parsing.
  transition: 'Next: Start processes you don’t wait for.'
---

## Run-and-capture helpers

New one-shot APIs let you launch a process and get its result without manual setup:
```csharp
// One-shot capture: stdout and stderr together, plus exit code.
ProcessTextOutput result = await Process.RunAndCaptureTextAsync(
    "git", ["status", "--porcelain"]);

Console.WriteLine(result.StandardOutput);
Console.WriteLine($"Exit code: {result.ExitStatus.ExitCode}");
```

The full set of helpers includes:
- `Process.Run` and `Process.RunAsync` — launch a process and return an exit-status result.
- `Process.RunAndCaptureText` and `Process.RunAndCaptureTextAsync` — launch and capture stdout/stderr together with exit code.
- `Process.ReadAllText(Nullable<TimeSpan>)`, `Process.ReadAllBytes(Nullable<TimeSpan>)`, and their async variants — read a child process's standard output in a single call.
- `Process.ReadAllLines(Nullable<TimeSpan>)` — synchronously reads all lines of output from a child process, returning a sequence of `ProcessOutputLine` values that distinguish stdout from stderr.
- `Process.ReadAllLinesAsync(CancellationToken)` — returns a stream of `ProcessOutputLine` values that distinguish stdout from stderr without string parsing.
