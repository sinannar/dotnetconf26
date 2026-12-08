---
title: Smaller CLI improvements, part two
summary: Prerelease template installs, workload version messages, a Configuration default, directive name rules and tool-command races.
category: CLI
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - CLI
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L88-L92@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - '`dotnet new install --prerelease` selects the latest available version, including prerelease versions, when a template package version isn’t specified explicitly. An explicit package version, such as `Contoso.Templates@2.0.0-preview.3`, continues to select that exact version.'
  - Workload operations and `global.json` now detect versions written in the internal NuGet package format and report the corrected user-facing format instead of a package-not-found error.
  - The `Configuration` environment variable now supplies the default value for the shared `--configuration`/`-c` CLI options across commands. An explicit command-line option still takes precedence, and empty or whitespace-only environment values are ignored.
  - File-based property directives no longer permit `:` in the property name. Replace syntax such as `#:property Foo:Bar=value` with a valid MSBuild property name.
  - Concurrent `dotnet tool install`, `dotnet tool update`, and `dotnet tool uninstall` operations no longer race with one another.
speakerNotes:
  talkingPoints:
    - The Configuration environment variable sets a default for -c; an explicit option still wins.
  technicalDetails:
    - Property directive names can no longer contain a colon.
  transition: 'Next: OpenTelemetry replaces Application Insights in the CLI.'
---

## More CLI improvements

- dotnet new install --prerelease selects the latest available version, including prerelease versions, when a template package version isn't specified explicitly. An explicit package version, such as Contoso.Templates@2.0.0-preview.3, continues to select that exact version.
- Workload operations and global.json now detect versions written in the internal NuGet package format and report the corrected user-facing format instead of a package-not-found error.
- The Configuration environment variable now supplies the default value for the shared --configuration/-c CLI options across commands. An explicit command-line option still takes precedence, and empty or whitespace-only environment values are ignored.
- File-based property directives no longer permit : in the property name. Replace syntax such as #:property Foo:Bar=value with a valid MSBuild property name.
- Concurrent dotnet tool install, dotnet tool update, and dotnet tool uninstall operations no longer race with one another.
