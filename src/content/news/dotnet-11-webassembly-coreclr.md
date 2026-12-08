---
title: Strengthen CoreCLR on WebAssembly
summary: WebCIL V1 defaults, native re-linking, minified release JavaScript, and preserved package satellites improve CoreCLR WASM output.
category: WebAssembly
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - WebAssembly
  - CoreCLR
sourceRefs:
  - sources/news/dotnet-runtime-news.md#L172-L176@sha256:8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c
links:
  - label: .NET 11 runtime news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime
reveals:
  - '**WebCIL V1 is the default for CoreCLR WASM builds:** The shared WebCIL header gains a `TableBase` field (28 → 32 bytes). Both Mono and CoreCLR readers accept V0 and V1. Crossgen2’s `WasmObjectWriter` produces V1 directly, and CoreCLR-flavored WASM SDK builds default `WasmWebcilVersion` to `V1`.'
  - '**Native re-link works for CoreCLR WASM apps:** A full Emscripten-based pipeline replaces the previous stub targets. Re-linking `dotnet.native.wasm` from the runtime pack and including custom native code via `NativeFileReference` now works.'
  - '**JavaScript minification in Release builds:** Browser CoreCLR Release builds ship minified JavaScript.'
  - '**NativeAOT publish for WASM no longer drops package satellites:** Satellite assemblies from NuGet packages are now passed to ILC and pruned from the publish output, fixing localization for AOT-published apps that depend on packages such as `System.CommandLine`.'
speakerNotes:
  talkingPoints:
    - This slide moves from browser compatibility to the build and packaging pipeline.
    - WebCIL V1 and native re-linking improve the CoreCLR WebAssembly artifact.
    - Minified JavaScript and retained package satellites improve release output and localization.
  technicalDetails:
    - The shared WebCIL header adds TableBase, increasing from 28 to 32 bytes.
    - V0 and V1 remain readable by Mono and CoreCLR.
    - NativeFileReference can now include custom native code in the re-link pipeline.
  transition: 'Next: Run a process and capture its output in one call.'
---

## CoreCLR-on-WebAssembly improvements

- **WebCIL V1 is the default for CoreCLR WASM builds:** The shared WebCIL header gains a `TableBase` field (28 → 32 bytes). Both Mono and CoreCLR readers accept V0 and V1. Crossgen2's `WasmObjectWriter` produces V1 directly, and CoreCLR-flavored WASM SDK builds default `WasmWebcilVersion` to `V1`.
- **Native re-link works for CoreCLR WASM apps:** A full Emscripten-based pipeline replaces the previous stub targets. Re-linking `dotnet.native.wasm` from the runtime pack and including custom native code via `NativeFileReference` now works.
- **JavaScript minification in Release builds:** Browser CoreCLR Release builds ship minified JavaScript.
- **NativeAOT publish for WASM no longer drops package satellites:** Satellite assemblies from NuGet packages are now passed to ILC and pruned from the publish output, fixing localization for AOT-published apps that depend on packages such as `System.CommandLine`.
