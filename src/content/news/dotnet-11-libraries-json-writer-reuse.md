---
title: Reuse a JSON writer with new options
summary: Reset accepts new JsonWriterOptions and a Stream or IBufferWriter so one writer can serve several documents.
category: JSON
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - libraries
  - JSON
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L113-L126@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: Writer Reuse
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#polymorphic-hierarchy-support
reveals:
  - '`Reset` accepts a `JsonWriterOptions` together with either a `Stream` or `IBufferWriter<T>`.'
  - After you flush one JSON document, you can reuse or pool the writer with a different output target and different options instead of constructing another writer instance.
speakerNotes:
  talkingPoints:
    - The same writer produces an indented document first and a compact one next.
  technicalDetails:
    - The sample calls stream.SetLength(0) before Reset.
  transition: 'Next: LeftJoin, RightJoin and FullJoin arrive in LINQ.'
---

## Writer reuse

`Reset` accepts a `JsonWriterOptions` together with either a `Stream` or `IBufferWriter<T>`. After you flush one JSON document,you can reuse or pool the writer with a different output target and different options instead of constructing another writer instance:
```csharp
using var stream = new MemoryStream();
using var writer = new Utf8JsonWriter(stream, new JsonWriterOptions { Indented = true });
writer.WriteStartObject();
writer.WriteString("name", "example");
writer.WriteEndObject();
writer.Flush();

// Reset with different options for next use — no new allocation needed
stream.SetLength(0);
writer.Reset(stream, new JsonWriterOptions { Indented = false });
```
