---
title: 'Test mobile apps with `dotnet test`'
summary: Microsoft Testing Platform supports test projects that target Android, iOS, macOS and Mac Catalyst, with templates and device selection.
category: Testing
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - dotnet test
  - mobile
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L118-L123@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
  - label: dotnet test support for mobile app testing
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#dotnet-test-support-for-mobile-app-testing
reveals:
  - The Microsoft Testing Platform path for `dotnet test` supports test projects that target Android, iOS, macOS, and Mac Catalyst.
  - For Android and iOS, it can select connected devices, emulators, or simulators. Use `--device` to select a device per target framework, or let `dotnet test` auto-select when only one is available.
  - The workloads include test project templates for Android (`dotnet new androidtest`), iOS (`dotnet new iostest`), macOS (`dotnet new macostest`), and Mac Catalyst (`dotnet new maccatalysttest`).
  - They use MSTest by default, but you can configure another framework supported by Microsoft.Testing.Platform.
  - '`dotnet test -bl` records device selection, deployment, and run-argument builds in one coherent binary log, and `dotnet test` reports the underlying MSBuild errors when deployment or run-argument discovery fails.'
speakerNotes:
  talkingPoints:
    - Mobile test projects follow the same dotnet test workflow as other projects.
  technicalDetails:
    - You can configure another framework supported by Microsoft.Testing.Platform instead of MSTest.
  transition: 'Next: Container and tooling updates.'
---

## dotnet test support for mobile app testing

The Microsoft Testing Platform path for dotnet test supports test projects that target Android, iOS, macOS, and Mac Catalyst. For Android and iOS, it can select connected devices, emulators, or simulators. Use --device to select a device per target framework, or let dotnet test auto-select when only one is available.

The workloads include test project templates for Android (dotnet new androidtest), iOS (dotnet new iostest), macOS (dotnet new macostest), and Mac Catalyst (dotnet new maccatalysttest). They use MSTest by default, but you can configure another framework supported by Microsoft.Testing.Platform.

dotnet test -bl records device selection, deployment, and run-argument builds in one coherent binary log, and dotnet test reports the underlying MSBuild errors when deployment or run-argument discovery fails.
