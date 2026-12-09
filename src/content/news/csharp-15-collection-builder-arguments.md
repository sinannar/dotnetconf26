---
title: 'Builder arguments for `CollectionBuilder` types'
summary: '`with` arguments are passed to the `Create` method of a `CollectionBuilder` type, ahead of the `ReadOnlySpan<T>` parameter.'
category: Collections
published: 2026-12-06
draft: false
featured: false
tags:
  - C# 15
  - language
  - Collections
sourceRefs:
  - sources/news/csharp15-news.md#L48-L65@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Collection builder arguments
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/language-reference/operators/collection-expressions#collection-builder-arguments
reveals:
  - A type with the `CollectionBuilder` attribute can receive a comparer through `with(...)`.
  - The comparer argument is passed before the `ReadOnlySpan<T>` parameter.
  - 'In the example, `mySet` contains only two elements: "A" and "B".'
speakerNotes:
  talkingPoints:
    - Builder types get the same with(...) support, so the factory method can take extra arguments.
    - The Create overload takes an IEqualityComparer followed by the ReadOnlySpan of items.
  technicalDetails:
    - MySetBuilder defines Create overloads with and without a comparer.
  transition: 'Next: Union types represent one of several cases.'
---

## Collection builder arguments

```csharp
internal static class MySetBuilder
{
    internal static MySet<T> Create<T>(ReadOnlySpan<T> items) => new MySet<T>(items);
    internal static MySet<T> Create<T>(IEqualityComparer<T> comparer, ReadOnlySpan<T> items) => 
        new MySet<T>(items, comparer);
}

public void CollectionBuilderArgumentsExample()
{
    // Pass comparer to a type with CollectionBuilder attribute
    // The comparer argument is passed before the ReadOnlySpan<T> parameter
    MySet<string> mySet = [with(StringComparer.OrdinalIgnoreCase), "A", "a", "B"];
    // mySet contains only two elements: "A" and "B"
}
```
