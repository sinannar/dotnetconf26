---
title: Remove interface dispatch when the type is known
summary: Generic virtual calls, generic interface default methods, and Activator-created types can be devirtualized and optimized downstream.
category: Runtime
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - JIT
  - interfaces
  - performance
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L103-L135@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - The JIT can now devirtualize generic virtual methods, including non-shared generic virtual methods and shared generic virtual methods that don’t require a runtime lookup.
  - Default interface methods declared on generic interfaces can now be devirtualized as well.
  - The result of `Activator.CreateInstance<T>()` is now treated as having an exact type, allowing the JIT to devirtualize subsequent calls made on the returned object.
  - These improvements unlock further downstream optimizations such as inlining and constant folding, reducing runtime dispatch overhead and improving performance.
  - In the example, the JIT can determine the exact implementation behind both interface calls, devirtualize them, inline through the call chain, and ultimately fold the code down to the equivalent of `Console.WriteLine("test")`.
speakerNotes:
  talkingPoints:
    - This example begins with generic interface indirection.
    - The JIT proves the exact implementation for both calls.
    - Devirtualization enables inlining and constant folding, turning the chain into direct output.
  technicalDetails:
    - Activator.CreateInstance<T>() is treated as having an exact type.
    - Both generic virtual methods and default interface methods on generic interfaces can now be devirtualized.
  transition: 'Next: Let control flow prove checks away.'
---

## Devirtualization improvements

The JIT can now devirtualize generic virtual methods, including non-shared generic virtual methods and shared generic virtual methods that don't require a runtime lookup. Default interface methods declared on generic interfaces can now be devirtualized as well.

In addition, the result of `Activator.CreateInstance<T>()` is now treated as having an exact type, allowing the JIT to devirtualize subsequent calls made on the returned object.

These improvements unlock further downstream optimizations such as inlining and constant folding, reducing runtime dispatch overhead and improving performance. For example:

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

Here the JIT can determine the exact implementation behind both interface calls, devirtualize them, inline through the call chain, and ultimately fold the code down to the equivalent of `Console.WriteLine("test")`.
