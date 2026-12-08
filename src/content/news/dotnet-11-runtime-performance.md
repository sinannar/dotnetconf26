---
title: Runtime Async gets a faster path
summary: .NET 11 adds JIT, suspension, continuation, task-factory, tiering, and tail-await optimizations around Runtime Async.
category: Runtime
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - runtime
  - async
  - performance
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L69-L77@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - '**JIT async support:** The JIT compiles a dedicated runtime-async version of a synchronous, task-returning method rather than delegating through a thunk. The JIT turns the method’s tail calls into runtime-async calls and awaits the task that would otherwise be returned, eliminating an extra layer of indirection.'
  - '**Tail-merged suspension points:** The JIT tail-merges async suspension points so generated code is smaller.'
  - '**Cached continuations:** Continuations used for runtime-async callable task thunks are cached and reused.'
  - '**Pooled methods opt out:** Methods that are already pooled opt out of runtime-async, avoiding redundant work.'
  - '**Tiered async compilation:** Async versions now flow through tiered compilation, so hot async methods get tier 1 optimizations after warm-up.'
  - '**Task and ValueTask factory intrinsics:** The JIT recognizes common factories, such as `Task.FromResult`, `Task.CompletedTask`, and `ValueTask.FromResult`, and folds them into faster async paths.'
  - '**Tail-await optimizations:** Implicit tailcalls from async methods are enabled again when the method directly returns another async result, and `await Task.Yield()` avoids extra allocations in runtime-async paths.'
speakerNotes:
  talkingPoints:
    - Runtime Async is more than a stack-trace presentation change; the supplied source also lists optimizations across the JIT and runtime.
    - Smaller generated code, reused continuations, and direct factory paths reduce async machinery around the application work.
    - Async versions now participate in tiered compilation, allowing hot paths to receive stronger optimization after warm-up.
  technicalDetails:
    - The JIT can turn task-returning method tail calls into runtime-async calls instead of routing through an additional thunk.
    - Cached continuation thunks are reused, while already-pooled methods opt out.
    - Recognized Task and ValueTask factories can be folded into faster async paths.
  transition: 'Next: The JIT removes checks and branches it can prove.'
---

## Runtime Async performance improvements

Runtime Async includes several performance improvements:
- **JIT async support:** The JIT compiles a dedicated runtime-async version of a synchronous, task-returning method rather than delegating through a thunk. The JIT turns the method's tail calls into runtime-async calls and awaits the task that would otherwise be returned, eliminating an extra layer of indirection.
- **Tail-merged suspension points:** The JIT tail-merges async suspension points so generated code is smaller.
- **Cached continuations:** Continuations used for runtime-async callable task thunks are cached and reused.
- **Pooled methods opt out:** Methods that are already pooled opt out of runtime-async, avoiding redundant work.
- **Tiered async compilation:** Async versions now flow through tiered compilation, so hot async methods get tier 1 optimizations after warm-up.
- **Task and ValueTask factory intrinsics:** The JIT recognizes common factories, such as Task.FromResult, Task.CompletedTask, and ValueTask.FromResult, and folds them into faster async paths.
- **Tail-await optimizations:** Implicit tailcalls from async methods are enabled again when the method directly returns another async result, and await Task.Yield() avoids extra allocations in runtime-async paths.
