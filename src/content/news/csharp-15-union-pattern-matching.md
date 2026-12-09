---
title: Pattern matching tests a union’s contents
summary: 'Type and declaration patterns on a union test its `Value`, so a `Dog` pattern checks whether `Value` is a `Dog`.'
category: Unions
published: 2026-12-06
draft: false
featured: false
tags:
  - C# 15
  - language
  - Unions
sourceRefs:
  - sources/news/csharp15-news.md#L102-L118@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Union pattern matching
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/language-reference/builtin-types/union#union-pattern-matching
reveals:
  - When you use a type or declaration pattern on a union expression, the pattern tests the union’s contents, not the union instance.
  - A `Dog` pattern tests whether `Value` is a `Dog`.
  - The switch expression over `Dog`, `Cat` and `Bird` returns `Rex` for the sample.
speakerNotes:
  talkingPoints:
    - Patterns look through the union to the case it contains.
    - The switch covers all three cases and prints the dog’s name.
  technicalDetails:
    - The tested value is the union’s Value, not the union instance.
  transition: 'Next: Closed hierarchies make switches exhaustive.'
---

## Union pattern matching

When you use a type or declaration pattern on a union expression, the pattern tests the union's contents, not the union instance. For example, a `Dog` pattern tests whether `Value` is a `Dog`:
```csharp
static void PatternMatching()
{
    Pet pet = new Dog("Rex", "Labrador");

    var name = pet switch
    {
        Dog d => d.Name,
        Cat c => c.Name,
        Bird b => b.Name,
    };
    Console.WriteLine(name); // output: Rex
}
```
