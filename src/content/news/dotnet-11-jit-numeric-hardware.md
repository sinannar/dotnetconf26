---
title: More direct numeric and hardware paths
summary: 'Faster casts and multiplies, new SVE2 and AVX-VNNI-512 intrinsics, saturating conversions and SVE `Vector<T>` passing.'
category: Runtime
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - JIT
  - intrinsics
  - performance
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L85-L87@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
  - sources/news/dotnet-runtime-news.md#L90-L92@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - '**Faster uint-to-float/double casts:** Casting `uint` to `float` or `double` is faster on pre-AVX-512 x86 hardware.'
  - '**SVE2 intrinsics:** New Arm SVE2 (Scalable Vector Extension 2) intrinsics are available: `ShiftRightLogicalNarrowingSaturate(Even|Odd)`. These expand the set of vectorized operations available on Arm hardware that supports SVE2.'
  - '**`Math.BigMul` on x64:** `Math.BigMul(long, long, out long)` is now significantly faster on x64. The JIT generates a single `MUL r/m64` instruction when both operands are 64-bit values and the caller requests the high half of the result, eliminating the previous helper call.'
  - '**AVX-VNNI-512 intrinsics:** [System.Runtime.Intrinsics.X86.AvxVnni.V512](https://learn.microsoft.com/en-us/dotnet/api/system.runtime.intrinsics.x86.avxvnni.v512) exposes 512-bit forms of the `AVX-VNNI` multiply-add intrinsics on CPUs with `AVX512-VNNI` support.'
  - '**Saturating floating-point conversions:** Unchecked float and double conversions to small integer types now saturate to type bounds instead of wrapping through intermediate truncation.'
  - '**ARM64 `Vector<T>` by reference for SVE:** When the runtime is compiled with ARM SVE support, `Vector<T>` values are passed by reference rather than by value, aligning with the ARM calling convention for scalable types and enabling better code generation for SVE-intensive code.'
speakerNotes:
  talkingPoints:
    - This group is about hardware-specific code generation on x86, x64 and Arm.
    - Some items change generated instructions; others add new intrinsics to call.
  technicalDetails:
    - Math.BigMul uses a single MUL r/m64 instruction when the high half of a 64-bit multiply is requested.
  transition: 'Next: Fold known comparisons into constants.'
---

## Numeric and hardware improvements

- **Faster uint-to-float/double casts:** Casting `uint` to `float` or `double` is faster on pre-AVX-512 x86 hardware.
- **SVE2 intrinsics:** New Arm SVE2 (Scalable Vector Extension 2) intrinsics are available: `ShiftRightLogicalNarrowingSaturate(Even|Odd)`. These expand the set of vectorized operations available on Arm hardware that supports SVE2.
- **`Math.BigMul` on x64:** `Math.BigMul(long, long, out long)` is now significantly faster on x64. The JIT generates a single `MUL r/m64` instruction when both operands are 64-bit values and the caller requests the high half of the result, eliminating the previous helper call.

- **AVX-VNNI-512 intrinsics:** [System.Runtime.Intrinsics.X86.AvxVnni.V512](https://learn.microsoft.com/en-us/dotnet/api/system.runtime.intrinsics.x86.avxvnni.v512) exposes 512-bit forms of the `AVX-VNNI` multiply-add intrinsics on CPUs with `AVX512-VNNI` support.
- **Saturating floating-point conversions:** Unchecked float and double conversions to small integer types now saturate to type bounds instead of wrapping through intermediate truncation.
- **ARM64 `Vector<T>` by reference for SVE:** When the runtime is compiled with ARM SVE support, `Vector<T>` values are passed by reference rather than by value, aligning with the ARM calling convention for scalable types and enabling better code generation for SVE-intensive code.
