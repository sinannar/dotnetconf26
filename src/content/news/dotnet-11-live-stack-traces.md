---
title: See the real async call chain
summary: The Runtime Async example reduces visible live stack-trace infrastructure from 13 frames to five frames showing the actual call chain.
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, debugging, stack traces]
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L14-L67@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - A nested async call chain calls StackTrace.
  - Without Runtime Async, state-machine infrastructure adds frames.
  - With Runtime Async, the supplied trace shows the real five-method chain.
speakerNotes:
  talkingPoints:
    - Live stack traces make the Runtime Async change visible rather than abstract.
    - In the supplied example, runtime-native async removes the repeated state-machine builder frames.
    - The comparison is intentionally scoped to this example; it is not a universal performance benchmark.
  technicalDetails:
    - The sample opt-in is <Features>runtime-async=on</Features>.
    - The methods in the sample are Main, OuterAsync, MiddleAsync, and InnerAsync, with InnerAsync creating the stack trace.
  transition: The runtime work is concrete; now shift from execution diagnostics to the Aspire development experience.
---

## The sample call chain

```csharp
await OuterAsync();

static async Task OuterAsync()
{
    await Task.CompletedTask;
    await MiddleAsync();
}

static async Task MiddleAsync()
{
    await Task.CompletedTask;
    await InnerAsync();
}

static async Task InnerAsync()
{
    await Task.CompletedTask;
    Console.WriteLine(new StackTrace(fNeedFileInfo: true));
}
```

## Without Runtime Async

The supplied trace contains 13 frames. Repeated `AsyncMethodBuilderCore.Start<TStateMachine>` frames expose the compiler-generated state-machine infrastructure.

## With Runtime Async

The supplied trace contains five frames: `InnerAsync`, `MiddleAsync`, `OuterAsync`, `Main`, and the entry point. Those frames match the actual call chain in the sample.
