---
title: 'Move `StringBuilder` content without copying'
summary: '`StringBuilder.MoveChunks` transfers all content to a new `StringBuilder` and leaves the source empty.'
category: Text
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - libraries
  - StringBuilder
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L90-L101@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: StringBuilder.MoveChunks
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#stringbuildermovechunks
reveals:
  - To transfer content without copying characters, use the new static `StringBuilder.MoveChunks(StringBuilder)` method.
  - It moves all content from a source `StringBuilder` to a new `StringBuilder`.
  - After the call, the source `StringBuilder` has a length of 0.
speakerNotes:
  talkingPoints:
    - This is a transfer rather than a copy.
    - The sample prints Hello, World! from the destination and 0 for the source length.
  technicalDetails:
    - MoveChunks is static and takes the source StringBuilder.
  transition: 'Next: Find exactly where UTF input is invalid.'
---

## StringBuilder.MoveChunks

To transfer content without copying characters, use the new static `StringBuilder.MoveChunks(StringBuilder)` method, which moves all content from a source StringBuilder to a new StringBuilder. After the call, the source StringBuilder has a length of 0:
```csharp
var source = new StringBuilder("Hello, ");
source.Append("World!");

// MoveChunks transfers all content from source to a new StringBuilder.
// After the call, source contains no characters.
StringBuilder dest = StringBuilder.MoveChunks(source);
Console.WriteLine(dest);          // Hello, World!
Console.WriteLine(source.Length); // 0
```
