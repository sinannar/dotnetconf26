---
title: Remove interface dispatch when the type is known
summary: Generic virtual calls, generic interface default methods, and Activator-created types can be devirtualized and optimized downstream.
category: Runtime
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, JIT, interfaces, performance]
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L103-L135@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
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
caller.DefaultImpl(obj, "test"); // Can be optimized down to Console.WriteLine("test")

interface Iface
{
    void GenericMethod<T>(T value);
}

interface IfaceGeneric<T>
{
    void DefaultImpl(Iface obj, T value) => obj.GenericMethod(value);
}

class Impl : Iface
{
    public void GenericMethod<T>(T value) => Console.WriteLine(value);
}

class Caller<T> : IfaceGeneric<T>
{
}
```
