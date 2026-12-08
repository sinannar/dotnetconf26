---
title: Make browser-hosted .NET easier to run and debug
summary: WebCIL payload loading, better symbols, and direct float-buffer marshaling improve browser WebAssembly scenarios.
category: WebAssembly
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, WebAssembly, browser]
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L167-L170@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - The runtime can load WebCIL payloads directly.
  - Debugging symbols and stack traces improve for browser-hosted apps.
  - Float arrays, spans, and segments cross JavaScript boundaries more directly.
speakerNotes:
  talkingPoints:
    - This slide covers browser-facing WebAssembly improvements rather than CoreCLR build packaging.
    - Direct WebCIL loading broadens browser deployment compatibility.
    - Improved symbols and direct float-buffer marshaling target debugging and JavaScript interop.
  technicalDetails:
    - The source specifically names float[], Span<float>, and ArraySegment<float>.
  transition: The browser experience is paired with a stronger CoreCLR-on-WebAssembly build pipeline.
---

## Browser and interop improvements

- Direct WebCIL payload loading
- Better WebAssembly symbols and stack traces
- Direct marshaling for `float[]`, `Span<float>`, and `ArraySegment<float>`
