---
title: Smaller CLI improvements, part one
summary: '`dotnet format`, `test`, `tool`, `nuget` and `publish` each lose a rough edge.'
category: CLI
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - CLI
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L82-L87@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - '`dotnet format` now accepts `--framework` for multi-targeted projects.'
  - '`dotnet test` in Microsoft Testing Platform (MTP) mode now supports `--artifacts-path`.'
  - '`dotnet tool exec` and `dnx` no longer prompt for an extra approval when running tools.'
  - '`dotnet nuget <subcommand> --help` now correctly forwards to the NuGet CLI’s help output instead of falling back to generic help.'
  - '`dotnet publish` no longer removes native DLLs on subsequent runs of single-file publish.'
speakerNotes:
  talkingPoints:
    - None of these is a headline feature, but each removes a rough edge.
  technicalDetails:
    - dotnet nuget subcommand --help now forwards to the NuGet CLI help output.
  transition: 'Next: Smaller CLI improvements, part two.'
---

## Other CLI improvements

- dotnet format now accepts --framework for multi-targeted projects.
- dotnet test in Microsoft Testing Platform (MTP) mode now supports --artifacts-path.
- dotnet tool exec and dnx no longer prompt for an extra approval when running tools.
- `dotnet nuget <subcommand> --help` now correctly forwards to the NuGet CLI's help output instead of falling back to generic help.
- dotnet publish no longer removes native DLLs on subsequent runs of single-file publish.
