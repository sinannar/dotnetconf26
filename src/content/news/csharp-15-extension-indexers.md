---
title: Extension indexers
summary: An extension block can declare an indexer, so you index into a receiver as though the indexer were declared on its type.
category: Extensions
published: 2026-12-06
draft: false
featured: true
tags:
  - C# 15
  - language
  - Extensions
sourceRefs:
  - sources/news/csharp15-news.md#L140-L157@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Extension indexers
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#extension-indexers
reveals:
  - Starting with C# 15, you can declare indexers in an `extension` block.
  - Extension indexers let you index into a receiver as though the indexer were declared on the receiver type.
  - Because indexers are always instance members, an extension block that declares an indexer must provide a named receiver parameter.
  - The example declares a get-only indexer on `IEnumerable<int>` that returns the element at a specified position, used as `numbers[2]`.
speakerNotes:
  talkingPoints:
    - The indexer is declared in an extension block on IEnumerable of int.
    - Calling numbers[2] on Enumerable.Range(1, 10) returns the third element.
  technicalDetails:
    - The receiver parameter must be named because indexers are instance members.
  transition: 'Next: Labeled break and continue.'
---

## Extension indexers

Starting with C# 15, you can declare indexers in an `extension` block. Extension indexers let you index into a receiver as though the indexer were declared on the receiver type. Because indexers are always instance members, an extension block that declares an indexer must provide a named receiver parameter.

The following example declares a get-only indexer on `IEnumerable<int>` that returns the element at a specified position:
```csharp
public static class SequenceIndexer
{
    extension(IEnumerable<int> sequence)
    {
        public int this[int index] => sequence.ElementAt(index);
    }
}
```
You index into the receiver as though the indexer were a member of the receiver type:
```csharp
IEnumerable<int> numbers = Enumerable.Range(1, 10);
int third = numbers[2];
```
