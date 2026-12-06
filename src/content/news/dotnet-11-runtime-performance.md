---
title: Runtime Async gets a faster path
summary: .NET 11 adds JIT, suspension, continuation, task-factory, tiering, and tail-await optimizations around Runtime Async.
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, runtime, async, performance]
sourceRefs:
  - sources/news/dotnet-news.md#L71-L80@sha256:a59beda1a07e634ebd409f314be7a404f563fa3d0d34f1bdd1644cc12f91d614
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - The JIT produces a dedicated runtime-async path.
  - Suspension points, continuations, and factories get optimized.
  - Tiered compilation and tail-await paths continue the async optimization.
speakerNotes:
  talkingPoints:
    - Runtime Async is more than a stack-trace presentation change; the supplied source also lists optimizations across the JIT and runtime.
    - Smaller generated code, reused continuations, and direct factory paths reduce async machinery around the application work.
    - Async versions now participate in tiered compilation, allowing hot paths to receive stronger optimization after warm-up.
  technicalDetails:
    - The JIT can turn task-returning method tail calls into runtime-async calls instead of routing through an additional thunk.
    - Cached continuation thunks are reused, while already-pooled methods opt out.
    - Recognized Task and ValueTask factories can be folded into faster async paths.
  transition: Runtime Async improvements connect directly to the broader JIT work in .NET 11.
---

## Dedicated async paths

The JIT can compile a dedicated runtime-async version of a synchronous, task-returning method. Tail calls become runtime-async calls, and the JIT awaits the task that would otherwise be returned, removing an additional indirection layer.

## Smaller and reusable machinery

- Async suspension points are tail-merged to produce smaller generated code.
- Continuations used by runtime-async callable task thunks are cached and reused.
- Methods that are already pooled opt out of runtime-async to avoid redundant work.

## Optimized hot paths

Async versions now flow through tiered compilation, so hot methods can receive tier 1 optimizations after warm-up. The JIT also recognizes common task factories such as `Task.FromResult`, `Task.CompletedTask`, and `ValueTask.FromResult`, and enables implicit tail calls and allocation-avoiding `Task.Yield()` paths where applicable.
