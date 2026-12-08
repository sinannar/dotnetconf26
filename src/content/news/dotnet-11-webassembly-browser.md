---
title: Make browser-hosted .NET easier to run and debug
summary: WebCIL payload loading, better symbols, and direct float-buffer marshaling improve browser WebAssembly scenarios.
category: WebAssembly
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - WebAssembly
  - browser
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L167-L170@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - '**WebCIL payload loading:** The runtime can now load WebCIL payloads directly, improving compatibility with browser-based deployment scenarios.'
  - '**Better debugging symbols:** Symbol and stack trace quality for WebAssembly debugging has improved, making it easier to diagnose issues in browser-hosted .NET apps.'
  - '`float[]`, `Span<float>`, and `ArraySegment<float>` marshaling: `float[]`, `Span<float>`, and `ArraySegment<float>` are now marshaled more directly across JavaScript boundaries, reducing overhead for interop-heavy code.'
speakerNotes:
  talkingPoints:
    - This slide covers browser-facing WebAssembly improvements rather than CoreCLR build packaging.
    - Direct WebCIL loading broadens browser deployment compatibility.
    - Improved symbols and direct float-buffer marshaling target debugging and JavaScript interop.
  technicalDetails:
    - The source specifically names float[], Span<float>, and ArraySegment<float>.
  transition: 'Next: Strengthen CoreCLR on WebAssembly.'
---

## Browser and WebAssembly improvements

- **WebCIL payload loading:** The runtime can now load WebCIL payloads directly, improving compatibility with browser-based deployment scenarios.
- **Better debugging symbols:** Symbol and stack trace quality for WebAssembly debugging has improved, making it easier to diagnose issues in browser-hosted .NET apps.
- **`float[]`, `Span<float>`, and `ArraySegment<float>` marshaling:** `float[]`, `Span<float>`, and `ArraySegment<float>` are now marshaled more directly across JavaScript boundaries, reducing overhead for interop-heavy code.
