---
title: Let control flow prove checks away
summary: The JIT removes bounds checks, branch tests, and duplicate conditions already implied by surrounding control flow.
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, JIT, control flow, performance]
sourceRefs:
  - sources/news/dotnet-news.md#L138-L163@sha256:a59beda1a07e634ebd409f314be7a404f563fa3d0d34f1bdd1644cc12f91d614
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - A non-empty span proves its first access is safe.
  - An outer condition implied by an inner branch is removed.
  - A test after a ternary assignment is routed directly to each branch.
speakerNotes:
  talkingPoints:
    - The JIT combines facts from nearby guards and branches.
    - Readable source can retain defensive checks that become redundant in the compiled body.
    - The compiler preserves the meaning while removing work it has already proved unnecessary.
  technicalDetails:
    - The source specifically covers span.IsEmpty, nested predicates, and a condition tested immediately after a ternary assignment.
    - These opportunities are especially visible after inlining.
  transition: With the runtime chapter complete, switch to Aspire's resource-centered developer experience.
---

## Prove the access

```csharp
if (!span.IsEmpty && span[0] == value)
{
    // The bounds check on span[0] is eliminated.
}
```

## Remove redundant decisions

```csharp
if (x > 0)
{
    if (x > 1) S();
}

int y = condition ? 1 : 2;
if (y == 1) A(); else B();
```
