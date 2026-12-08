---
title: Fold known comparisons into constants
summary: The JIT replaces compile-time string and span equality with a constant result instead of scanning the values.
category: Runtime
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - JIT
  - strings
  - performance
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L94-L101@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - The JIT can now fold a `string.Equals` or `ReadOnlySpan<T>.SequenceEqual` call whose operands are both compile-time constants, replacing the byte-by-byte comparison with the constant `true` or `false` result.
  - This matters most after inlining, when a caller passes another literal to a helper that compares against a known string.
  - When `IsAdmin` is inlined into a caller that passes "Guest", the JIT sees `"Guest" == "Admin"` and folds it to `false`.
  - The optimization applies to string literals, `const string` fields, and UTF-8 literals (for example, `"PNG"u8`).
speakerNotes:
  talkingPoints:
    - The JIT starts with ordinary readable helper code.
    - Inlining lets it see both constant operands together.
    - It can replace the entire equality operation with true or false.
  technicalDetails:
    - The fold applies to string.Equals and ReadOnlySpan<T>.SequenceEqual over string literals, const string fields and UTF-8 literals.
  transition: 'Next: Remove interface dispatch when the type is known.'
---

## Constant-folding SequenceEqual

The JIT can now fold a `string.Equals` or `ReadOnlySpan<T>.SequenceEqual` call whose operands are both compile-time constants, replacing the byte-by-byte comparison with the constant `true` or `false` result. This matters most after inlining, when a caller passes another literal to a helper that compares against a known string. When `IsAdmin` is inlined into a caller that passes "Guest", the JIT sees `"Guest" == "Admin"` and folds it to `false`:

```csharp
static bool IsAdmin(string role) => role == "Admin";
```

The optimization applies to string literals, `const string` fields, and UTF-8 literals (for example, `"PNG"u8`).
