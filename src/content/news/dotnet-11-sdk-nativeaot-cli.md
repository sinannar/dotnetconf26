---
title: A NativeAOT dotnet CLI starts almost instantly
summary: The NativeAOT-compiled dotnet host is on by default, and CLI telemetry moves from Application Insights to OpenTelemetry.
category: CLI
published: 2026-12-06
draft: false
featured: true
tags: [.NET 11, SDK, CLI, Native AOT, OpenTelemetry]
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L94-L104@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - .NET 11 enables the NativeAOT-compiled dotnet CLI host by default for near-instant startup of common invocations; set DOTNET_CLI_ENABLEAOT=false to opt out.
  - Commands that can run without the managed runtime execute natively, and every other command transparently falls back to the managed CLI.
  - Served fully from the AOT path are dotnet --version, --info, --help, dotnet <command> --help, dotnet --cli-schema, and dotnet sln list, migrate and remove.
  - CLI telemetry now uses OpenTelemetry with Azure Monitor and OTLP exporters instead of Microsoft.ApplicationInsights, with the same DOTNET_CLI_TELEMETRY_OPTOUT opt-out.
speakerNotes:
  talkingPoints:
    - Startup is the headline benefit for everyday CLI calls.
    - Telemetry behavior is unchanged for users; the change supports NativeAOT.
  technicalDetails:
    - The managed and NativeAOT parsers share one implementation, so the AOT path parses, validates and renders --help for every command.
  transition: Next, container publishing updates.
---

## NativeAOT entry point

To enable near-instant startup for common CLI invocations, .NET 11 now enables the NativeAOT-compiled `dotnet` CLI host by default. You can opt out by setting `DOTNET_CLI_ENABLEAOT=false`. The managed and NativeAOT parsers share one implementation, so the AOT path parses, validates, and renders `--help` for every command.

Commands that can run entirely without the managed runtime execute natively. Every other command transparently falls back to the managed CLI. The following commands are fully served from the AOT path:

- `dotnet --version`, `dotnet --info`, `dotnet --help`
- `dotnet <command> --help` for every built-in command
- `dotnet --cli-schema`
- `dotnet sln list`, `dotnet sln migrate`, `dotnet sln remove`

## OpenTelemetry replaces Application Insights

The `dotnet` CLI now uses OpenTelemetry (OTel) with Azure Monitor and OTLP exporters for its opt-in telemetry, replacing the previous `Microsoft.ApplicationInsights` dependency. The user-facing behavior is unchanged: the same telemetry is collected with the same opt-out via `DOTNET_CLI_TELEMETRY_OPTOUT`. The motivation is to make the CLI NativeAOT-friendly.
