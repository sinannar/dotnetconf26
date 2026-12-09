---
title: 'A NativeAOT `dotnet` CLI starts almost instantly'
summary: 'The NativeAOT-compiled `dotnet` host is on by default, serves common commands natively and falls back to the managed CLI otherwise.'
category: CLI
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - SDK
  - CLI
  - Native AOT
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L97-L104@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
  - label: NativeAOT entry point for the dotnet CLI
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#nativeaot-entry-point-for-the-dotnet-cli
reveals:
  - To enable near-instant startup for common CLI invocations, .NET 11 now enables the NativeAOT-compiled `dotnet` CLI host by default.
  - You can opt out by setting `DOTNET_CLI_ENABLEAOT=false`.
  - The managed and NativeAOT parsers share one implementation, so the AOT path parses, validates, and renders `--help` for every command.
  - Commands that can run entirely without the managed runtime execute natively. Every other command transparently falls back to the managed CLI.
  - 'Fully served from the AOT path: `dotnet --version`, `dotnet --info`, `dotnet --help`; `dotnet <command> --help` for every built-in command; `dotnet --cli-schema`; and `dotnet sln list`, `dotnet sln migrate`, `dotnet sln remove`.'
speakerNotes:
  talkingPoints:
    - Startup is the headline benefit for everyday CLI calls.
    - Commands the AOT path cannot serve fall back transparently to the managed CLI.
  technicalDetails:
    - Opt out with DOTNET_CLI_ENABLEAOT set to false.
  transition: 'Next: dotnet test: build and runner controls.'
---

## NativeAOT entry point for the dotnet CLI

To enable near-instant startup for common CLI invocations, .NET 11 now enables the NativeAOT-compiled `dotnet` CLI host by default. You can opt out by setting `DOTNET_CLI_ENABLEAOT=false`. The managed and NativeAOT parsers share one implementation, so the AOT path parses, validates, and renders `--help` for every command.

Commands that can run entirely without the managed runtime execute natively. Every other command transparently falls back to the managed CLI. The following commands are fully served from the AOT path:
- `dotnet --version`, `dotnet --info`, `dotnet --help`
- `dotnet <command> --help` for every built-in command
- `dotnet --cli-schema`
- `dotnet sln list`, `dotnet sln migrate`, `dotnet sln remove`
