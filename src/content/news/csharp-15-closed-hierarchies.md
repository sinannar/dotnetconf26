---
title: Closed hierarchies make switches exhaustive
summary: 'The `closed` modifier fixes a class’s direct descendants at compile time, so a switch that handles each one is exhaustive.'
category: Closed hierarchies
published: 2026-12-06
draft: false
featured: true
tags:
  - C# 15
  - language
  - Closed hierarchies
sourceRefs:
  - sources/news/csharp15-news.md#L120-L136@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Closed hierarchies
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#closed-hierarchies
reveals:
  - Starting in C# 15, you can apply the `closed` modifier to a class to declare a `closed` hierarchy.
  - A closed class can only be derived from within its declaring assembly, which fixes the set of direct descendants at compile time.
  - Because the compiler knows every direct descendant, a switch expression that handles each one is exhaustive and doesn’t need a default arm.
speakerNotes:
  talkingPoints:
    - GateState has two direct descendants, Closed and Open.
    - The Describe switch handles both and the compiler reports no warning.
  technicalDetails:
    - The sample declares a closed record class GateState with Closed and Open(float Percent).
  transition: 'Next: Rules for the closed modifier.'
---

## Closed hierarchies

Starting in C# 15, you can apply the `closed` modifier to a class to declare a `closed` hierarchy. A closed class can only be derived from within its declaring assembly, which fixes the set of direct descendants at compile time:
```csharp
public closed record class GateState;
public record class Closed : GateState;
public record class Open(float Percent) : GateState;
```

Because the compiler knows every direct descendant, a switch expression that handles each one is exhaustive and doesn't need a default arm:
```csharp
string Describe(GateState state) => state switch
{
    Closed => "closed",
    Open(var percent) => $"{percent}% open",
    // No warning: every direct descendant of 'GateState' is handled.
};
```
