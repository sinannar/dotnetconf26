---
title: Quoted values and metadata in file-based directives
summary: Directives can carry quoted values with spaces and trailing Name=Value tokens that set MSBuild item metadata.
category: File-based apps
published: 2026-12-06
draft: false
featured: false
tags: [.NET 11, SDK, file-based apps]
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L22-L34@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
reveals:
  - A #:property directive can use a quoted value that contains spaces.
  - "#:package, #:project and #:ref accept trailing Name=Value tokens that set MSBuild item metadata."
  - The sample sets Aliases=CommandLine so the app reaches System.CommandLine through an extern alias.
  - Run it with dotnet run Program.cs; the quoted Company value becomes the assembly's Company metadata.
speakerNotes:
  talkingPoints:
    - The sample sets two quoted properties and one package alias.
  technicalDetails:
    - The CommandLine alias qualifies types from the System.CommandLine package.
  transition: Next, faster launches for file-based apps.
---

## Quoted values and item metadata

In a file-based app, a `#:property` directive can use a quoted value that contains spaces. The `#:package`, `#:project`, and `#:ref` directives also accept trailing `Name=Value` tokens that set MSBuild item metadata. The following example sets two quoted properties and uses the Aliases metadata on a package directive, so the app references the package through the resulting C# extern alias.

```csharp
#:property Company="Contoso Tools"
#:property AssemblyTitle="Contoso Directive Demo"
#:package System.CommandLine@2.0.1 Aliases=CommandLine

extern alias CommandLine;
Console.WriteLine(typeof(CommandLine::System.CommandLine.RootCommand).Assembly.GetName().Name);
```

Run the file with `dotnet run Program.cs`. The quoted value becomes the generated assembly's Company metadata, and the CommandLine alias qualifies types from the `System.CommandLine` package. For the supported directives and the broader workflow, see [File-based apps](https://learn.microsoft.com/en-nz/dotnet/core/sdk/file-based-apps).
