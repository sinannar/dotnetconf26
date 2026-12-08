---
title: 13 frames versus 5
summary: The same sample prints 13 frames without runtime-async and 5 frames with it, showing the real call chain.
category: Runtime
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - debugging
  - stack traces
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L43-L67@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - 'Without `runtime-async`: 13 frames, with state-machine infrastructure visible.'
  - 'With `runtime-async`: 5 frames, the real call chain.'
speakerNotes:
  talkingPoints:
    - Repeated AsyncMethodBuilderCore.Start frames disappear when the runtime tracks async execution.
    - The five remaining frames match the call chain in the code.
  technicalDetails:
    - The comparison is for this example and is not a general benchmark.
  transition: 'Next: Runtime Async gets a faster path.'
---

## Compare the traces

Without `runtime-async` 13 frames, state-machine infrastructure visible:
```log
   at Program.<<Main>$>g__InnerAsync|0_2() in Program.cs:line 24
   at System.Runtime.CompilerServices.AsyncMethodBuilderCore.Start[TStateMachine](...)
   at Program.<<Main>$>g__InnerAsync|0_2()
   at Program.<<Main>$>g__MiddleAsync|0_1() in Program.cs:line 14
   at System.Runtime.CompilerServices.AsyncMethodBuilderCore.Start[TStateMachine](...)
   at Program.<<Main>$>g__MiddleAsync|0_1()
   at Program.<<Main>$>g__OuterAsync|0_0() in Program.cs:line 8
   at System.Runtime.CompilerServices.AsyncMethodBuilderCore.Start[TStateMachine](...)
   at Program.<<Main>$>g__OuterAsync|0_0()
   at Program.<Main>$(String[] args) in Program.cs:line 3
   at System.Runtime.CompilerServices.AsyncMethodBuilderCore.Start[TStateMachine](...)
   at Program.<Main>$(String[] args)
   at Program.<Main>(String[] args)
```

With `runtime-async` 5 frames, the real call chain:
```log
   at Program.<<Main>$>g__InnerAsync|0_2() in Program.cs:line 24
   at Program.<<Main>$>g__MiddleAsync|0_1() in Program.cs:line 14
   at Program.<<Main>$>g__OuterAsync|0_0() in Program.cs:line 8
   at Program.<Main>$(String[] args) in Program.cs:line 3
   at Program.<Main>(String[] args)
```
