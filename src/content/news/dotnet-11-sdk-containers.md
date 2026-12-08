---
title: Container publishing updates
summary: Built-in container publishing adds multi-architecture Podman builds, platform-native runtimes, reproducible digests and TypeScript integration.
category: Containers
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, SDK, containers]
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L125-L129@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - The SDK's built-in container publishing supports multi-architecture images when Podman is the container engine.
  - It prefers platform-native local runtimes when available, wslc on Windows and container on macOS, with Docker and Podman as fallbacks.
  - Setting SOURCE_DATE_EPOCH to a stable Unix timestamp makes independent publishes of the same inputs produce the same image digest.
  - Projects using Microsoft.TypeScript.MSBuild in Razor Class Libraries now integrate TypeScript outputs with ASP.NET Core Static Web Assets.
speakerNotes:
  talkingPoints:
    - Repeated publishes previously varied in digest because of timestamps, archive headers and directory enumeration order.
  technicalDetails:
    - SOURCE_DATE_EPOCH fixes the timestamp input so digests become stable.
  transition: That completes the main SDK items; the last slide collects smaller CLI improvements.
---

## Container and tooling updates

- The SDK's built-in container publishing now supports building multi-architecture container images when using `Podman` as the container engine.
- Container publishing now prefers platform-native local runtimes when available: `wslc` on Windows, and `container` on macOS. `Docker` and `Podman` remain fallbacks.
- Publishing the same application more than once could previously produce different container image digests, because timestamps, archive headers, and directory enumeration order varied between builds. Set `SOURCE_DATE_EPOCH` to a stable Unix timestamp so independent publishes of the same inputs produce the same digest.
- Projects that use `Microsoft.TypeScript.MSBuild` in Razor Class Libraries now properly integrate TypeScript compilation outputs with ASP.NET Core Static Web Assets.
