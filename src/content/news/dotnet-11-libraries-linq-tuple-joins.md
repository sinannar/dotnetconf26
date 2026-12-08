---
title: Join and GroupJoin without a result selector
summary: New tuple-returning Join and GroupJoin overloads drop the result selector and accept an optional equality comparer.
category: LINQ
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, libraries, LINQ]
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L128-L129@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
  - sources/news/dotnet-libraries-news.md#L176-L187@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
reveals:
  - New Enumerable.Join and Enumerable.GroupJoin overloads return tuples directly, without a result selector.
  - They accept an optional IEqualityComparer<T> parameter.
  - The optional comparer overload is also available on FullJoin, LeftJoin and RightJoin.
speakerNotes:
  talkingPoints:
    - The sample joins products to orders and deconstructs each result tuple in the foreach.
  technicalDetails:
    - The overloads are available on Enumerable, Queryable and AsyncEnumerable.
  transition: That completes the libraries chapter; the SDK chapter starts with solution filters.
---

## Tuples by default

New overloads of `Enumerable.Join` and `Enumerable.GroupJoin` return tuples directly without requiring a result selector, and accept an optional `IEqualityComparer<T>` parameter. The optional comparer overload is also available on the `FullJoin`, `LeftJoin`, and `RightJoin` operations.

```csharp
var products = new[] { (Id: 1, Name: "Laptop"), (Id: 2, Name: "Mouse") };
var orders = new[] { (ProductId: 1, Qty: 3), (ProductId: 1, Qty: 1) };

var result = products.Join(orders, p => p.Id, o => o.ProductId);
foreach (var (product, order) in result)
    Console.WriteLine($"{product.Name}: qty={order.Qty}");
// Laptop: qty=3
// Laptop: qty=1
```
