---
title: '`OpenTelemetry` replaces `Application Insights` in the CLI'
summary: '`dotnet` CLI telemetry moves to `OpenTelemetry` with the same opt-out, to make the CLI NativeAOT-friendly.'
category: CLI
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - SDK
  - CLI
  - OpenTelemetry
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L94-L95@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
  - label: OpenTelemetry replaces Application Insights for CLI telemetry
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#opentelemetry-replaces-application-insights-for-cli-telemetry
reveals:
  - The `dotnet` CLI now uses OpenTelemetry (OTel) with Azure Monitor and OTLP exporters for its opt-in telemetry, replacing the previous `Microsoft.ApplicationInsights` dependency.
  - The user-facing behavior is unchanged—the same telemetry is collected with the same opt-out via `DOTNET_CLI_TELEMETRY_OPTOUT`.
  - The motivation is to make the CLI NativeAOT-friendly.
speakerNotes:
  talkingPoints:
    - Nothing changes for users; the switch makes the CLI NativeAOT-friendly.
  technicalDetails:
    - Opt out with DOTNET_CLI_TELEMETRY_OPTOUT.
  transition: 'Next: A NativeAOT dotnet CLI starts almost instantly.'
---

## OpenTelemetry replaces Application Insights

The `dotnet` CLI now uses OpenTelemetry (OTel) with Azure Monitor and OTLP exporters for its opt-in telemetry, replacing the previous `Microsoft.ApplicationInsights` dependency. The user-facing behavior is unchanged—the same telemetry is collected with the same opt-out via `DOTNET_CLI_TELEMETRY_OPTOUT`. The motivation is to make the CLI NativeAOT-friendly.
