---
title: Let control flow prove checks away
summary: The JIT removes bounds checks, branch tests, and duplicate conditions already implied by surrounding control flow.
category: Runtime
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - JIT
  - control flow
  - performance
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L137-L161@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - The JIT now picks up the `length != 0` assertion from an empty-span check and uses it to prove the bounds check on the first element succeeds.
  - When an outer predicate is already implied by an inner branch, the JIT now removes the redundant outer check.
  - Similarly, when code assigns a value in a conditional and then immediately tests it, the second test is eliminated.
  - These optimizations are most visible after inlining, where guards from different methods land in the same compiled body.
speakerNotes:
  talkingPoints:
    - The JIT combines facts from nearby guards and branches.
    - Readable source can retain defensive checks that become redundant in the compiled body.
    - The compiler preserves the meaning while removing work it has already proved unnecessary.
  technicalDetails:
    - The source specifically covers span.IsEmpty, nested predicates, and a condition tested immediately after a ternary assignment.
    - These opportunities are especially visible after inlining.
  transition: 'Next: Make browser-hosted .NET easier to run and debug.'
---

## Eliminate checks the code already proves

The JIT now picks up the `length != 0` assertion from an empty-span check and uses it to prove the bounds check on the first element succeeds:

```csharp
if (!span.IsEmpty && span[0] == value)
{
    // The bounds check on span[0] is now eliminated.
}
```

### Redundant branch and test elimination
When an outer predicate is already implied by an inner branch, the JIT now removes the redundant outer check. Similarly, when code assigns a value in a conditional and then immediately tests it, the second test is eliminated:

```csharp
if (x > 0)
{
    if (x > 1) S();  // The outer x > 0 check is folded away.
}

int y = condition ? 1 : 2;
if (y == 1) A(); else B();  // The y == 1 test is eliminated;
                             // each branch of the ternary goes directly to A() or B().
```

These optimizations are most visible after inlining, where guards from different methods land in the same compiled body.
