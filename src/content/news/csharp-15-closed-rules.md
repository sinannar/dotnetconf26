---
title: 'Rules for the `closed` modifier'
summary: '`closed` is a contextual keyword, implies `abstract`, cannot combine with `sealed` or `static`, and does not apply transitively.'
category: Closed hierarchies
published: 2026-12-06
draft: false
featured: false
tags:
  - C# 15
  - language
  - Closed hierarchies
sourceRefs:
  - sources/news/csharp15-news.md#L138-L138@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
reveals:
  - The `closed` modifier is a contextual keyword.
  - A `closed` class is implicitly `abstract` and can’t be combined with `sealed`, `static`, or an explicit `abstract` modifier.
  - 'Derivation isn’t transitive: a non-closed descendant of a closed class can still be derived from in other assemblies.'
  - To extend exhaustiveness checking down the hierarchy, mark intermediate descendants `closed` as well.
speakerNotes:
  talkingPoints:
    - Closed fixes only the direct descendants.
    - Mark intermediate classes closed to keep exhaustiveness checking going down the hierarchy.
  technicalDetails:
    - A closed class is implicitly abstract.
  transition: 'Next: Extension indexers.'
---

## Rules for the closed modifier

The `closed` modifier is a contextual keyword. A `closed` class is implicitly `abstract` and can't be combined with `sealed`, `static`, or an explicit `abstract` modifier. Derivation isn't transitive: a non-closed descendant of a closed class can still be derived from in other assemblies. To extend exhaustiveness checking down the hierarchy, mark intermediate descendants `closed` as well.
