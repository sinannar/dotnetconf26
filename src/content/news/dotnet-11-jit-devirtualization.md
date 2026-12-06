---
title: Remove interface dispatch when the type is known
summary: Generic virtual calls, generic interface default methods, and Activator-created types can be devirtualized and optimized downstream.
category: Runtime
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, JIT, interfaces, performance]
sourceRefs:
  - sources/news/dotnet-news.md#L104-L136@sha256:a59beda1a07e634ebd409f314be7a404f563fa3d0d34f1bdd1644cc12f91d614
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - The JIT recognizes the concrete implementation behind interface calls.
  - It follows the call chain instead of dispatching through virtual methods.
  - The supplied example can reduce to one Console.WriteLine call.
speakerNotes:
  talkingPoints:
    - This example begins with generic interface indirection.
    - The JIT proves the exact implementation for both calls.
    - Devirtualization enables inlining and constant folding, turning the chain into direct output.
  technicalDetails:
    - Activator.CreateInstance<T>() is treated as having an exact type.
    - Generic virtual methods and generic interface default methods are covered by the supplied source.
  transition: Other improvements let the JIT prove that checks and branches are redundant.
---

## Follow the concrete call chain

```csharp
IfaceGeneric<string> caller = new Caller<string>();
Iface obj = Activator.CreateInstance<Impl>();
caller.DefaultImpl(obj, "test");
// Optimizes toward Console.WriteLine("test")
```
