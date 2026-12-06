---
title: Strengthen CoreCLR on WebAssembly
summary: WebCIL V1 defaults, native re-linking, minified release JavaScript, and preserved package satellites improve CoreCLR WASM output.
category: WebAssembly
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, WebAssembly, CoreCLR]
sourceRefs:
  - sources/news/dotnet-news.md#L173-L177@sha256:a59beda1a07e634ebd409f314be7a404f563fa3d0d34f1bdd1644cc12f91d614
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - WebCIL V1 becomes the default for CoreCLR WASM builds.
  - Emscripten native re-linking supports custom native code.
  - Release JavaScript is minified and NativeAOT preserves package satellites.
speakerNotes:
  talkingPoints:
    - This slide moves from browser compatibility to the build and packaging pipeline.
    - WebCIL V1 and native re-linking improve the CoreCLR WebAssembly artifact.
    - Minified JavaScript and retained package satellites improve release output and localization.
  technicalDetails:
    - The shared WebCIL header adds TableBase, increasing from 28 to 32 bytes.
    - V0 and V1 remain readable by Mono and CoreCLR.
    - NativeFileReference can now include custom native code in the re-link pipeline.
  transition: That closes the .NET runtime chapter and opens Aspire's resource-centered tooling.
---

## CoreCLR WASM output

- WebCIL V1 is the default for CoreCLR WASM builds.
- Native re-linking uses a full Emscripten pipeline and supports `NativeFileReference`.
- Browser CoreCLR Release builds ship minified JavaScript.
- NativeAOT publish preserves NuGet package satellite assemblies needed for localization.
