---
title: 'LINQ adds `FullJoin` alongside `LeftJoin` and `RightJoin`'
summary: 'LINQ gains a new `FullJoin`, and the three outer-join operators return tuples that work with deconstruction and pattern matching.'
category: LINQ
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - libraries
  - LINQ
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L128-L174@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: LINQ join improvements
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#linq-join-improvements
reveals:
  - LINQ adds join enhancements, including a new `FullJoin` operation and tuple-returning overloads for the existing `Join` and `GroupJoin` methods.
  - These APIs are available on `Enumerable`, `Queryable`, and `AsyncEnumerable`.
  - Because the three outer-join operations return tuples directly, you can work with them easily using pattern matching and deconstruction.
  - '`Enumerable.LeftJoin` — Returns all elements from the left (outer) sequence. When there’s no matching element in the right (inner) sequence, the inner element is `default` (typically `null` for reference types).'
  - '`Enumerable.RightJoin` — Returns all elements from the right (inner) sequence. When there’s no matching element in the left (outer) sequence, the outer element is `default` (typically `null` for reference types).'
  - '`Enumerable.FullJoin` — Returns all elements from both sequences, using `default` on either side when there’s no match.'
speakerNotes:
  talkingPoints:
    - The sample joins products to categories; one product has no category and one category has no product.
    - LeftJoin keeps every product; FullJoin also surfaces the unmatched Furniture category.
  technicalDetails:
    - FullJoin is new; the tuple-returning overloads extend Join and GroupJoin.
    - The default value is typically null for reference types.
  transition: 'Next: Join and GroupJoin without a result selector.'
---

## LINQ join improvements

LINQ adds join enhancements, including a new `FullJoin` operation and tuple-returning overloads for the existing `Join` and `GroupJoin` methods. These APIs are available on `Enumerable`, `Queryable`, and `AsyncEnumerable`.

### LeftJoin, RightJoin, and FullJoin
Because the three outer-join operations return tuples directly, you can work with them easily using pattern matching and deconstruction:
- `Enumerable.LeftJoin` — Returns all elements from the left (outer) sequence. When there's no matching element in the right (inner) sequence, the inner element is `default` (typically `null` for reference types).
- `Enumerable.RightJoin` — Returns all elements from the right (inner) sequence. When there's no matching element in the left (outer) sequence, the outer element is `default` (typically `null` for reference types).
- `Enumerable.FullJoin` — Returns all elements from both sequences, using `default` on either side when there's no match.
```csharp
var products = new List<(int Id, string Name, string? Category)>
{
    (1, "Laptop", "Electronics"),
    (2, "Mouse", "Electronics"),
    (3, "Orphan", null), // No matching category
};
var categories = new List<(string Name, string Description)>
{
    ("Electronics", "Electronic devices"),
    ("Furniture", "Office furniture"), // No matching product
};

// LeftJoin: all products, matched categories (null if none)
var leftJoined = products.LeftJoin(
    categories,
    p => p.Category,
    c => c.Name);

foreach (var (product, category) in leftJoined)
    Console.WriteLine($"{product.Name}: {category.Description ?? "(none)"}");
// Laptop: Electronic devices
// Mouse: Electronic devices
// Orphan: (none)

// FullJoin: all products and categories, paired where they match
var fullJoined = products.FullJoin(
    categories,
    p => p.Category,
    c => c.Name);

foreach (var (product, category) in fullJoined)
    Console.WriteLine(
        $"{product.Name ?? "(none)"}: {category.Description ?? "(none)"}");
// Laptop: Electronic devices
// Mouse: Electronic devices
// Orphan: (none)
// (none): Office furniture
```
