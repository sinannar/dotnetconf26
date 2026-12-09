---
title: Create solution filters from the CLI
summary: '`dotnet sln` can create and edit `.slnf` solution filters so large repositories can load or build a subset of projects.'
category: Solutions
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - SDK
  - CLI
  - solutions
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L3-L11@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
  - label: Solution filter CLI support
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#solution-filter-cli-support
reveals:
  - '`dotnet sln` can now create and edit solution filters (.slnf) directly from the CLI.'
  - Solution filters let large repositories load or build a subset of projects without changing the main solution.
  - The supported operations mirror the existing `dotnet sln` commands.
speakerNotes:
  talkingPoints:
    - A filter is a lightweight view over a bigger solution.
    - The sample creates a Tests filter, adds two projects, lists them, then removes one.
  technicalDetails:
    - dotnet new slnf takes --parent-solution and --name.
  transition: 'Next: Split file-based apps across files.'
---

## Solution filter CLI support

dotnet sln can now create and edit solution filters (.slnf) directly from the CLI. Solution filters let large repositories load or build a subset of projects without changing the main solution. The supported operations mirror the existing dotnet sln commands:
```sh
dotnet new slnf --parent-solution MySolution.slnx --name Tests
dotnet sln Tests.slnf add tests/Tests/Tests.csproj
dotnet sln Tests.slnf add src/Lib/Lib.csproj
dotnet sln Tests.slnf list
dotnet sln Tests.slnf remove src/Lib/Lib.csproj
```
