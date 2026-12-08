---
title: Fold known comparisons into constants
summary: The JIT replaces compile-time string and span equality with a constant result instead of scanning the values.
category: Runtime
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, JIT, strings, performance]
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L94-L101@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - Inlining exposes the literal argument to the JIT.
  - The JIT proves "Guest" differs from "Admin".
  - The byte-by-byte comparison becomes the constant false.
speakerNotes:
  talkingPoints:
    - The JIT starts with ordinary readable helper code.
    - Inlining lets it see both constant operands together.
    - It can replace the entire equality operation with true or false.
  technicalDetails:
    - The source covers string.Equals, ReadOnlySpan<T>.SequenceEqual, string literals, const strings, and UTF-8 literals.
  transition: The next optimization removes dispatch after proving the concrete type.
---

## Prove the result once

```csharp
static bool IsAdmin(string role) => role == "Admin";
```

After inlining a call such as `IsAdmin("Guest")`, the JIT can fold the comparison to `false`.
