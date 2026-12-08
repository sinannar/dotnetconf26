---
title: Find exactly where UTF input is invalid
summary: New System.Text.Unicode methods validate UTF-16 and return the position of the first ill-formed sequence in UTF-8 or UTF-16.
category: Text
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, libraries, Unicode, UTF-8]
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L103-L111@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
reveals:
  - Utf16.IsValid(ReadOnlySpan<char>) answers whether a sequence is well-formed UTF-16 without scanning twice.
  - Utf8.IndexOfInvalidSubsequence and Utf16.IndexOfInvalidSubsequence return the position of the first ill-formed code-unit sequence, or -1 for valid input.
  - Parsers, validators and serializers can report precise errors instead of generic encoding-error messages.
speakerNotes:
  talkingPoints:
    - The two features are complementary, one answering whether input is valid and one locating the problem.
    - The sample finds invalid UTF-8 at index 0 and confirms a valid UTF-16 string.
  technicalDetails:
    - IndexOfInvalidSubsequence returns -1 for valid input.
  transition: Next, reuse a JSON writer for another document.
---

## Validate and locate

`System.Text.Unicode` has two new complementary features. `Utf16.IsValid(ReadOnlySpan<Char>)` answers whether a sequence is well-formed UTF-16 without scanning twice, and `Utf8.IndexOfInvalidSubsequence(ReadOnlySpan<Byte>)` and `Utf16.IndexOfInvalidSubsequence(ReadOnlySpan<Char>)` return the position of the first ill-formed code-unit sequence, or -1 for valid input. Together, these methods let parsers, validators, and serializers report precise errors instead of generic encoding-error messages.

```csharp
ReadOnlySpan<byte> bytes = [0xC3, 0x28]; // invalid UTF-8
int badIndex = Utf8.IndexOfInvalidSubsequence(bytes); // 0

ReadOnlySpan<char> chars = "valid \uD83D\uDC4D end"; // valid UTF-16 (👍 emoji)
bool ok = Utf16.IsValid(chars); // true
```
