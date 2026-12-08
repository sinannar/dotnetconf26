---
title: Smaller CLI improvements worth knowing
summary: A roundup of fixes and defaults across dotnet format, test, tool, new, publish, workloads and file-based directives.
category: CLI
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, SDK, CLI]
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L82-L92@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - dotnet format accepts --framework for multi-targeted projects, and dotnet test in MTP mode supports --artifacts-path.
  - dotnet tool exec and dnx no longer prompt for extra approval, and concurrent tool install, update and uninstall no longer race.
  - dotnet new install --prerelease selects the latest version, including prereleases, when none is specified, while an explicit version still selects that exact version.
  - The Configuration environment variable supplies the default for --configuration and -c; an explicit option still wins and empty values are ignored.
  - File-based #:property names no longer permit a colon, and dotnet publish no longer removes native DLLs on later single-file publishes.
speakerNotes:
  talkingPoints:
    - None of these is a headline feature, but each removes a rough edge.
  technicalDetails:
    - Replace syntax such as #:property Foo:Bar=value with a valid MSBuild property name.
    - dotnet nuget subcommand --help now forwards to the NuGet CLI's help output.
  transition: The .NET 11 chapters are complete; C# 15 comes next.
---

## Other CLI improvements

- `dotnet format` now accepts `--framework` for multi-targeted projects.
- `dotnet test` in Microsoft Testing Platform (MTP) mode now supports `--artifacts-path`.
- `dotnet tool exec` and `dnx` no longer prompt for an extra approval when running tools.
- `dotnet nuget <subcommand> --help` now correctly forwards to the NuGet CLI's help output instead of falling back to generic help.
- `dotnet publish` no longer removes native DLLs on subsequent runs of single-file publish.
- `dotnet new install --prerelease` selects the latest available version, including prerelease versions, when a template package version isn't specified explicitly. An explicit package version, such as `Contoso.Templates@2.0.0-preview.3`, continues to select that exact version.
- Workload operations and `global.json` now detect versions written in the internal NuGet package format and report the corrected user-facing format instead of a package-not-found error.
- The `Configuration` environment variable now supplies the default value for the shared `--configuration`/`-c` CLI options across commands. An explicit command-line option still takes precedence, and empty or whitespace-only environment values are ignored.
- File-based property directives no longer permit `:` in the property name. Replace syntax such as `#:property Foo:Bar=value` with a valid MSBuild property name.
- Concurrent `dotnet tool install`, `dotnet tool update`, and `dotnet tool uninstall` operations no longer race with one another.
