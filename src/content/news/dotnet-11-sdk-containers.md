---
title: Container and tooling updates
summary: Container publishing adds multi-architecture Podman builds, platform-native runtimes and reproducible digests, and Razor Class Libraries integrate TypeScript outputs.
category: Containers
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - containers
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L125-L129@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
  - label: Container and tooling updates
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#container-and-tooling-updates
reveals:
  - The SDK’s built-in container publishing now supports building multi-architecture container images when using `Podman` as the container engine.
  - 'Container publishing now prefers `platform-native local runtimes` when available: `wslc` on Windows, and `container` on macOS. `Docker` and `Podman` remain fallbacks.'
  - Publishing the same application more than once could previously produce different container image digests, because timestamps, archive headers, and directory enumeration order varied between builds. Set `SOURCE_DATE_EPOCH` to a stable Unix timestamp so independent publishes of the same inputs produce the same digest.
  - Projects that use `Microsoft.TypeScript.MSBuild` in Razor Class Libraries now properly integrate TypeScript compilation outputs with ASP.NET Core Static Web Assets.
speakerNotes:
  talkingPoints:
    - Repeated publishes previously varied in digest because of timestamps, archive headers and directory enumeration order.
  technicalDetails:
    - SOURCE_DATE_EPOCH fixes the timestamp input so digests become stable.
  transition: 'Next: C# 15 is the default for net11.0.'
---

## Container and tooling updates

- The SDK's built-in container publishing now supports building multi-architecture container images when using `Podman` as the container engine.
- Container publishing now prefers `platform-native local runtimes` when available: `wslc` on Windows, and `container` on macOS. `Docker` and `Podman` remain fallbacks
- Publishing the same application more than once could previously produce different container image digests, because timestamps, archive headers, and directory enumeration order varied between builds. Set `SOURCE_DATE_EPOCH` to a stable Unix timestamp so independent publishes of the same inputs produce the same digest
- Projects that use `Microsoft.TypeScript.MSBuild` in Razor Class Libraries now properly integrate TypeScript compilation outputs with ASP.NET Core Static Web Assets.
