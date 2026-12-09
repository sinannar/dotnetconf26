---
title: 'Pass arguments with `with(...)` in collection expressions'
summary: 'A `with(...)` first element passes capacity, comparers or other arguments to the underlying collection’s constructor or factory method.'
category: Collections
published: 2026-12-06
draft: false
featured: true
tags:
  - C# 15
  - language
  - Collections
sourceRefs:
  - sources/news/csharp15-news.md#L4-L17@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Collection expression arguments
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#collection-expression-arguments
reveals:
  - Use a `with(...)` element as the first element in a collection expression to pass arguments to the underlying collection’s constructor or factory method.
  - You can specify capacity, comparers, or other constructor parameters directly within the collection expression syntax.
  - The example passes a capacity argument to a `List<T>` constructor and a comparer to a `HashSet<T>`.
  - The `HashSet<string>` contains only one element because all strings are equal with `OrdinalIgnoreCase`.
speakerNotes:
  talkingPoints:
    - A collection expression can now configure the collection it builds, not just fill it.
    - The sample sets a List capacity and gives a HashSet a case-insensitive comparer.
  technicalDetails:
    - with(...) must be the first element of the collection expression.
  transition: 'Next: Constructor arguments in practice.'
---

## Collection expression arguments

Use a `with(...)` element as the first element in a collection expression to pass arguments to the underlying collection's constructor or factory method. This feature enables you to specify capacity, comparers, or other constructor parameters directly within the collection expression syntax.

The following example shows how to pass a capacity argument to a `List<T>` constructor and a comparer to a `HashSet<T>`:
```csharp
string[] values = ["one", "two", "three"];

// Pass capacity argument to List<T> constructor
List<string> names = [with(capacity: values.Length * 2), .. values];

// Pass comparer argument to HashSet<T> constructor
HashSet<string> set = [with(StringComparer.OrdinalIgnoreCase), "Hello", "HELLO", "hello"];
// set contains only one element because all strings are equal with OrdinalIgnoreCase
```
