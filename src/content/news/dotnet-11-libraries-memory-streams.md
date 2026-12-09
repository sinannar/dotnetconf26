---
title: 'Wrap in-memory data as a `Stream`'
summary: 'Four new `Stream` types expose existing memory, sequences and strings to `Stream`-based APIs without copying into a `MemoryStream` first.'
category: Streams
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - libraries
  - streams
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L50-L70@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: In-memory stream adapters
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#in-memory-stream-adapters
reveals:
  - Four new `Stream` types wrap common in-memory data so you can pass them to any API that expects a `Stream`, without copying into a `MemoryStream` first.
  - '`ReadOnlyMemoryStream` exposes a `ReadOnlyMemory<byte>` as a read-only stream.'
  - '`WritableMemoryStream` exposes a writable `Memory<byte>` as a fixed-size stream.'
  - '`ReadOnlySequenceStream` exposes a `ReadOnlySequence<byte>` (for example, buffers from System.IO.Pipelines) as a stream without flattening it.'
  - '`StringStream` reads a string or `ReadOnlyMemory<char>` as a stream using a specified encoding.'
  - '`ReadOnlySequenceStream` is especially useful with `System.IO.Pipelines`, because it streams directly over the segments of a `ReadOnlySequence<byte>` instead of allocating a contiguous copy.'
speakerNotes:
  talkingPoints:
    - Any API that expects a Stream can now take existing in-memory data directly.
    - The sample passes a string as a configuration stream and a buffer as an HTTP request body.
  technicalDetails:
    - ReadOnlySequenceStream avoids allocating a contiguous copy of a ReadOnlySequence<byte>.
  transition: 'Next: Text, Unicode and serialization updates.'
---

## In-memory stream adapters

Four new `Stream` types wrap common in-memory data so you can pass them to any API that expects a `Stream`, without copying into a `MemoryStream` first:
- `ReadOnlyMemoryStream` exposes a `ReadOnlyMemory<byte>` as a read-only stream.
- `WritableMemoryStream` exposes a writable `Memory<byte>` as a fixed-size stream.
- `ReadOnlySequenceStream` exposes a `ReadOnlySequence<byte>` (for example, buffers from System.IO.Pipelines) as a stream without flattening it.
- `StringStream` reads a string or `ReadOnlyMemory<char>` as a stream using a specified encoding.

```csharp
using System.IO;
using System.Text;

// Pass a string to an API that takes a Stream, with no intermediate byte[] needed.
using Stream config = new StringStream(yamlText, Encoding.UTF8);
var settings = ParseConfiguration(config);

// Expose an existing buffer as a read-only stream, for example as an HTTP request body.
ReadOnlyMemory<byte> payload = GetPayload();
using Stream body = new ReadOnlyMemoryStream(payload);
await httpClient.PostAsync(uri, new StreamContent(body));
```
`ReadOnlySequenceStream` is especially useful with `System.IO.Pipelines`, because it streams directly over the segments of a `ReadOnlySequence<byte>` instead of allocating a contiguous copy.
