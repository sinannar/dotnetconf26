---
title: Make browser-hosted .NET easier to run and debug
summary: WebCIL payload loading, better symbols, and direct float-buffer marshaling improve browser WebAssembly scenarios.
category: WebAssembly
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, WebAssembly, browser]
sourceRefs:
  - sources/news/dotnet-news.md#L168-L171@sha256:a59beda1a07e634ebd409f314be7a404f563fa3d0d34f1bdd1644cc12f91d614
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
