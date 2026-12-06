---
title: The .NET 11 JIT tightens everyday code
summary: JIT updates improve bounds checks, checked arithmetic, switch folding, numeric casts, vector intrinsics, and ARM64 scalable-vector code generation.
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, JIT, performance]
sourceRefs:
  - sources/news/dotnet-news.md#L82-L93@sha256:a59beda1a07e634ebd409f314be7a404f563fa3d0d34f1bdd1644cc12f91d614
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - Common bounds checks and redundant checked contexts disappear.
  - Constant branches, casts, and numeric operations become more direct.
  - New x86 and Arm vector opportunities expand hardware-specific code generation.
speakerNotes:
  talkingPoints:
    - The supplied update lists a broad JIT pass rather than one isolated optimization.
    - Several improvements target redundant checks and branches common in collection and span code.
    - Other entries specialize casts, numeric operations, and vector intrinsics for supported hardware.
  technicalDetails:
    - Bounds-check elimination covers index-plus-constant and index-from-end patterns.
    - AVX-VNNI-512 exposes 512-bit multiply-add forms on CPUs with AVX512-VNNI support.
    - ARM64 Vector<T> values pass by reference when the runtime is compiled with SVE support.
  transition: The JIT changes set the runtime foundation for the Aspire 17 development-experience recap.
---

## Less work around the useful work

The JIT can remove common bounds checks, redundant checked-arithmetic contexts, small multi-target switch expressions, and repeated constant selections.

Examples in the supplied notes include:

- An index plus a constant compared with a collection length.
- Index-from-end checks such as `values[^1]`.
- `x is 0 or 1 or 2 or 3 or 4`.
- A conditional select whose branches return the same value.

## More direct numeric and hardware paths

The update also lists:

- Faster `uint` to `float` or `double` casts on pre-AVX-512 x86 hardware.
- SVE2 `ShiftRightLogicalNarrowingSaturate` intrinsics on supporting Arm hardware.
- A direct `MUL` instruction for the high half of `Math.BigMul(long, long, out long)` on x64.
- AVX-VNNI-512 multiply-add intrinsics.
- Saturating conversions from floating point to small integer types.
- Reference passing for ARM64 `Vector<T>` when the runtime is compiled with SVE support.

The single-instruction-group prolog restriction is also removed, avoiding fallback paths for complex prologs, large stack allocations, and runtime-async state setup.
