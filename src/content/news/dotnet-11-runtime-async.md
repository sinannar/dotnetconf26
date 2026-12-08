---
title: Runtime-native async in .NET 11
summary: Runtime Async V2 shifts async suspension and resumption into the runtime instead of relying only on compiler-generated state machines.
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, runtime, async]
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L3-L12@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - The runtime manages async suspension and resumption.
  - A net11.0 project opts in with Features.
  - The supplied notes say EnablePreviewFeatures is no longer required.
speakerNotes:
  talkingPoints:
    - Runtime Async V2 moves away from compiler-generated async state machines toward runtime-managed async execution.
    - The source connects that shift to cleaner stack traces, improved debugging, and lower overhead.
    - "Keep the takeaway concrete: this is a change in where async execution machinery lives."
  technicalDetails:
    - Enable Runtime Async in a net11.0 project with <Features>runtime-async=on</Features>.
    - The supplied notes state that EnablePreviewFeatures is no longer required for Runtime Async.
  transition: The runtime change becomes visible in a live stack trace.
---

## Enable Runtime Async

For a project that targets `net11.0`, the supplied update uses this project property:

```xml
<PropertyGroup>
  <Features>runtime-async=on</Features>
</PropertyGroup>
```

The update states that a `net11.0` project no longer needs `EnablePreviewFeatures` for this Runtime Async configuration.

## Why it matters

Instead of the compiler emitting state-machine classes for async methods, Runtime Async V2 lets the runtime track suspension and resumption. The supplied notes connect that model to cleaner stack traces, better debuggability, and lower overhead.
