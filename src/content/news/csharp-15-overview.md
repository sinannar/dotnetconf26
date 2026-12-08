---
title: C# 15 is the default for net11.0
summary: C# 15 is the default language version for net11.0 projects in the .NET 11 SDK, and only the memory safety preview needs a preview language version.
category: Language
published: 2026-12-06
draft: false
featured: true
tags: [C# 15, language, .NET 11]
sourceRefs:
  - sources/news/csharp15-news.md#L1-L16@sha256:25e4ab51b70678df96165e2777754217a21ddd4852c23df67fb57b383879a19a
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
reveals:
  - C# 15 is the default language version for projects that target net11.0 in the .NET 11 SDK.
  - Only the memory safety preview feature requires LangVersion set to preview.
  - The what's-new list covers collection expression arguments, union types, closed hierarchies, extension indexers, labeled break and continue, non-virtual static interface members on older runtimes, and memory safety.
speakerNotes:
  talkingPoints:
    - Targeting net11.0 with the .NET 11 SDK is enough to get C# 15.
    - The supplied notes name each feature but do not yet describe them; add detail from the linked what's-new page before presenting.
  technicalDetails:
    - Only the memory safety preview feature requires LangVersion preview.
  transition: Last chapter, Aspire 17 and its resource-centered dashboard.
---

## C# 15

C# 15 is the default language version for projects that target `net11.0` in the .NET 11 SDK. Only the memory safety preview feature requires `<LangVersion>preview</LangVersion>`.

The what's-new page lists these features:

- Collection expression arguments
- Union types
- Closed hierarchies
- Extension indexers
- Labeled break and continue
- Non-virtual static interface members on older runtimes
- Memory safety

The supplied notes list the feature names only. The .NET 11 libraries notes also mention that, for a C# closed hierarchy, the serializer can infer the derived types.
