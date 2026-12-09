---
title: 'C# 15 is the default for `net11.0`'
summary: 'C# 15 is the default language version for `net11.0` projects in the .NET 11 SDK, and only the memory safety preview needs a preview language version.'
category: Language
published: 2026-12-06
draft: false
featured: true
tags:
  - C# 15
  - language
  - Language
sourceRefs:
  - sources/news/csharp15-news.md#L1-L2@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
reveals:
  - C# 15 is the default language version for projects that target `net11.0` in the .NET 11 SDK.
  - Only the memory safety preview feature requires `<LangVersion>preview</LangVersion>`.
speakerNotes:
  talkingPoints:
    - Targeting net11.0 with the .NET 11 SDK is enough to get C# 15.
    - The following slides cover collection expression arguments, union types, closed hierarchies, extension indexers and labeled break and continue.
  technicalDetails:
    - Only the memory safety preview feature requires LangVersion set to preview.
  transition: 'Next: Pass arguments with with(...) in collection expressions.'
---

## C# 15 language version

C# 15 is the default language version for projects that target net11.0 in the .NET 11 SDK. Only the memory safety preview feature requires `<LangVersion>preview</LangVersion>`.
