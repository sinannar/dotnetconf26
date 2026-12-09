---
title: See the real async call chain
summary: 'Live stack traces show what profilers, debuggers and `new StackTrace()` see during execution, using a three-method async sample.'
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - debugging
  - stack traces
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L14-L41@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - 'The most visible improvement is in live stack traces: what profilers, debuggers, and `new StackTrace()` see during execution.'
  - With compiler-generated async, each async method produces multiple frames from state-machine infrastructure.
  - With Runtime Async, the actual methods appear directly on the call stack.
speakerNotes:
  talkingPoints:
    - Live stack traces make the Runtime Async change visible rather than abstract.
    - 'The sample nests OuterAsync, MiddleAsync and InnerAsync and prints new StackTrace(fNeedFileInfo: true) from the innermost method.'
  technicalDetails:
    - The sample comments note that runtime async is enabled with the Features property in the .csproj.
  transition: 'Next: 13 frames versus 5.'
---

## Cleaner live stack traces

The most visible improvement is in live stack traces—what profilers, debuggers, and new StackTrace() see during execution. With compiler-generated async, each async method produces multiple frames from state-machine infrastructure. With Runtime Async, the actual methods appear directly on the call stack.

```csharp
// To enable runtime async, add the following to your .csproj:
//   <Features>runtime-async=on</Features>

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
