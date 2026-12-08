---
title: The JIT removes checks and branches it can prove
summary: Bounds checks, checked contexts, switch expressions, constant selects and complex prologs get cheaper in .NET 11.
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - JIT
  - performance
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L82-L84@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
  - sources/news/dotnet-runtime-news.md#L88-L89@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - '**Bounds check elimination:** The just-in-time (JIT) compiler now eliminates bounds checks for the common pattern where an index plus a constant is compared against a length, such as `i + cns < len`. It also eliminates more redundant bounds checks for index-from-end access (for example, `values[^1]`). These improvements reduce redundant checks in tight loops and improve throughput for array and span operations.'
  - '**Redundant checked context removal:** The JIT can now prove and remove redundant checked arithmetic contexts—for example, when a value is already known to be in range. This optimization eliminates unnecessary overflow checks in generated code.'
  - '**Switch expression folding:** Multi-target `switch` expressions now fold into simpler branchless checks when the targets are a small set of constants, for example `x is 0 or 1 or 2 or 3 or 4`.'
  - '**Single-IG prolog restriction removed:** The JIT no longer requires the function prolog to fit in a single instruction group (IG). Complex prologues with many saved registers, large stack allocations, or runtime-async state setup no longer trigger fallback paths.'
  - '**`SELECT(cond, cns, cns)` folding:** The JIT now folds conditional selects whose two branches both produce the same constant into just that constant—for example, `condition ? 42 : 42` becomes 42. This fold eliminates unnecessary comparisons that can appear after earlier optimizations unify branches.'
speakerNotes:
  talkingPoints:
    - 'These improvements remove work around the useful work: checks, contexts, branches and fallback paths.'
    - Several of them reduce overhead in tight loops over arrays and spans.
  technicalDetails:
    - A conditional select with identical constant branches folds to that constant.
  transition: 'Next: More direct numeric and hardware paths.'
---

## JIT improvements

- **Bounds check elimination:** The just-in-time (JIT) compiler now eliminates bounds checks for the common pattern where an index plus a constant is compared against a length, such as `i + cns < len`. It also eliminates more redundant bounds checks for index-from-end access (for example, `values[^1]`). These improvements reduce redundant checks in tight loops and improve throughput for array and span operations.
- **Redundant checked context removal:** The JIT can now prove and remove redundant checked arithmetic contexts—for example, when a value is already known to be in range. This optimization eliminates unnecessary overflow checks in generated code.
- **Switch expression folding:** Multi-target `switch` expressions now fold into simpler branchless checks when the targets are a small set of constants, for example `x is 0 or 1 or 2 or 3 or 4`.

- **Single-IG prolog restriction removed:** The JIT no longer requires the function prolog to fit in a single instruction group (IG). Complex prologues with many saved registers, large stack allocations, or runtime-async state setup no longer trigger fallback paths.
- **`SELECT(cond, cns, cns)` folding:** The JIT now folds conditional selects whose two branches both produce the same constant into just that constant—for example, `condition ? 42 : 42` becomes 42. This fold eliminates unnecessary comparisons that can appear after earlier optimizations unify branches.
