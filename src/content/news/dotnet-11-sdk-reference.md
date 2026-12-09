---
title: '`dotnet reference` works from the current directory'
summary: '`dotnet reference add` and `remove` no longer need `--project`, and the command now manages references in file-based apps.'
category: CLI
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - CLI
  - file-based apps
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L71-L80@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - '`dotnet reference add` and `dotnet reference remove` now fall back to the current directory when no `--project` is supplied, matching the long-standing behavior of `dotnet reference list`.'
  - Previously, these commands failed with `Could not find project or directory ''` when run from a directory that contained a project file.
  - '`dotnet reference` now supports file-based apps.'
  - Use `dotnet reference add --file app.cs <project-path>` to add `#:project` directives directly to your file-based app, and use `dotnet reference list` and `dotnet reference remove` to manage those references.
speakerNotes:
  talkingPoints:
    - The sample runs reference add and remove from inside ClassLib2.
  technicalDetails:
    - File-based apps use dotnet reference add --file app.cs followed by the project path.
  transition: 'Next: Smaller CLI improvements, part one.'
---

## dotnet reference improvements

`dotnet reference add` and `dotnet reference remove` now fall back to the current directory when no --project is supplied, matching the long-standing behavior of `dotnet reference list`:
```sh
cd ClassLib2
dotnet reference add ../ClassLib1/ClassLib1.csproj   # now works without --project
dotnet reference remove ../ClassLib1/ClassLib1.csproj
```
Previously, these commands failed with `Could not find project or directory ''` when run from a directory that contained a project file.

`dotnet reference` now supports file-based apps. Use `dotnet reference add --file app.cs <project-path>` to add `#:project` directives directly to your file-based app, and use `dotnet reference list` and `dotnet reference remove` to manage those references.
