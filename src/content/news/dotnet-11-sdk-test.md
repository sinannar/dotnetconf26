---
title: '`dotnet test`: build and runner controls'
summary: Microsoft Testing Platform mode adds dependency skipping, runner selection, current-runtime targeting and exclude patterns.
category: Testing
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - dotnet test
  - testing
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L107-L111@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - .NET 11 adds several capabilities to `dotnet test` when running through Microsoft Testing Platform (MTP).
  - '`--no-dependencies`: Skips building project-to-project references, matching the existing `dotnet build --no-dependencies` behavior.'
  - '`DOTNET_TEST_RUNNER` environment variable: Selects the test runner without requiring a `global.json` change. Set it to `VSTest` or `Microsoft.Testing.Platform` to override `global.json` for the current session.'
  - '`--use-current-runtime` / `--ucr`: Targets the current runtime during restore and build, matching the option already available on `dotnet build` and `dotnet publish`.'
  - '`--test-modules` exclusion patterns: Patterns starting with `!` are now treated as excludes, and whitespace between semicolons is trimmed, making YAML-folded CI expressions work correctly.'
speakerNotes:
  talkingPoints:
    - Several of these options match what dotnet build and dotnet publish already offer.
  technicalDetails:
    - DOTNET_TEST_RUNNER overrides global.json for the current session.
  transition: 'Next: dotnet test: clearer live output and cancellation.'
---

## dotnet test improvements

.NET 11 adds several capabilities to dotnet test when running through Microsoft Testing Platform (MTP):
- --no-dependencies: Skips building project-to-project references, matching the existing dotnet build --no-dependencies behavior.
- DOTNET_TEST_RUNNER environment variable: Selects the test runner without requiring a global.json change. Set it to VSTest or Microsoft.Testing.Platform to override global.json for the current session.
- --use-current-runtime / --ucr: Targets the current runtime during restore and build, matching the option already available on dotnet build and dotnet publish.
- --test-modules exclusion patterns: Patterns starting with ! are now treated as excludes, and whitespace between semicolons is trimmed, making YAML-folded CI expressions work correctly.
