---
title: 'Pass environment variables with `dotnet run`'
summary: '`dotnet run -e KEY=VALUE` sets environment variables for the launched app without exporting shell state or editing launch profiles.'
category: Dev loop
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - CLI
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L45-L50@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
  - label: Pass environment variables with dotnet run
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#pass-environment-variables-with-dotnet-run
reveals:
  - '`dotnet run -e KEY=VALUE` passes environment variables to the launched app from the command line.'
  - You don’t need to export shell state or edit launch profiles.
  - Environment variables passed this way are available to MSBuild logic as `RuntimeEnvironmentVariable` items.
speakerNotes:
  talkingPoints:
    - The sample sets ASPNETCORE_ENVIRONMENT and LOG_LEVEL for one run.
  technicalDetails:
    - Repeat -e for each variable.
  transition: 'Next: A sturdier dotnet watch loop.'
---

## Pass environment variables with dotnet run

`dotnet run -e KEY=VALUE` passes environment variables to the launched app from the command line, without requiring you to export shell state or edit launch profiles:
```sh
dotnet run -e ASPNETCORE_ENVIRONMENT=Development -e LOG_LEVEL=Debug
```
Environment variables passed this way are available to MSBuild logic as `RuntimeEnvironmentVariable` items.
