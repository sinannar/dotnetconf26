---
title: File-based apps reuse Native AOT build outputs
summary: The Native AOT command-line path reuses build outputs for unchanged file-based apps, and dotnet format accepts them.
category: File-based apps
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, SDK, file-based apps, Native AOT]
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L36-L43@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - The Native AOT command-line path can reuse existing build outputs when it runs an unchanged file-based app.
  - Cached launches include dotnet run --file app.cs, dotnet run app.cs and dotnet app.cs.
  - If the cached output doesn't match the current arguments, the CLI falls back to the managed path.
  - dotnet format accepts a file-based app, and the SDK artifacts layout places outputs under the repository's artifacts directory.
speakerNotes:
  talkingPoints:
    - Unchanged file-based apps start from cached outputs instead of rebuilding.
  technicalDetails:
    - The managed path is the fallback when cached output does not match the command arguments.
  transition: Next, pass environment variables straight from dotnet run.
---

## Reusing build outputs

The Native AOT command-line path can reuse existing build outputs when it runs an unchanged file-based app. Supported cached launches include `dotnet run --file app.cs`, `dotnet run app.cs`, and `dotnet app.cs`. If the cached output doesn't match the current command arguments, the CLI falls back to the managed path.

`dotnet format` also accepts a file-based app:

```sh
dotnet format app.cs
```

When a repository enables the SDK artifacts layout, file-based app outputs are placed under that repository's artifacts directory instead of the default per-user cache.
