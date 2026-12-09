---
title: Split file-based apps across files
summary: 'The `#:include` directive moves shared helpers into separate files without giving up the file-based workflow.'
category: File-based apps
published: 2026-12-06
draft: false
featured: true
tags:
  - .NET 11
  - SDK
  - file-based apps
sourceRefs:
  - sources/news/dotnet-sdk-news.md#L13-L20@sha256:fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873
links:
  - label: .NET 11 SDK news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk
  - label: File-based apps split across files
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#file-based-apps-split-across-files
reveals:
  - File-based apps now support an `#:include` directive.
  - You can move shared helpers into separate files without giving up the file-based workflow.
speakerNotes:
  talkingPoints:
    - The sample includes a helpers file and a customer model, then calls them from the entry file.
  technicalDetails:
    - 'Each directive is #:include followed by a relative file path.'
  transition: 'Next: Quoted values and metadata in file-based directives.'
---

## File-based apps split across files

File-based apps now support an `#:include` directive, so you can move shared helpers into separate files without giving up the file-based workflow:
```csharp
#:include helpers.cs
#:include models/customer.cs

Console.WriteLine(Helpers.FormatOutput(new Customer()));
```
