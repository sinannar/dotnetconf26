---
title: Runtime-native async in .NET 11
summary: Runtime Async V2 shifts async suspension and resumption into the runtime instead of relying only on compiler-generated state machines.
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - runtime
  - async
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L3-L12@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - Runtime-native async (Runtime Async V2) is a significant step toward replacing compiler-generated async state machines with runtime-managed suspension and resumption.
  - Instead of the compiler emitting state-machine classes, the runtime itself tracks async execution, producing cleaner stack traces, better debuggability, and lower overhead.
  - To enable it in a project that targets `net11.0`, add `<Features>runtime-async=on</Features>` to a `PropertyGroup` in your project file.
  - A `net11.0` project no longer requires `<EnablePreviewFeatures>true</EnablePreviewFeatures>` to use Runtime Async.
speakerNotes:
  talkingPoints:
    - Runtime Async moves async suspension and resumption out of compiler-generated state machines and into the runtime.
    - The opt-in is a single project property, and net11.0 projects no longer need EnablePreviewFeatures.
  technicalDetails:
    - The property is Features set to runtime-async=on.
  transition: 'Next: See the real async call chain.'
---

## Runtime Async V2

.NET 11 introduces runtime-native async (Runtime Async V2), a significant step toward replacing compiler-generated async state machines with runtime-managed suspension and resumption. Instead of the compiler emitting state-machine classes, the runtime itself tracks async execution, producing cleaner stack traces, better debuggability, and lower overhead.

To enable Runtime Async in a project that targets net11.0, add the following property to your project file:
```xml
<PropertyGroup>
  <Features>runtime-async=on</Features>
</PropertyGroup>
```
A net11.0 project no longer requires `<EnablePreviewFeatures>true</EnablePreviewFeatures>` to use Runtime Async.
