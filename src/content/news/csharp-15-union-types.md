---
title: Union types represent one of several cases
summary: 'The `union` keyword declares a type whose value is one of several case types, with implicit conversions and exhaustive switch expressions.'
category: Unions
published: 2026-12-06
draft: false
featured: true
tags:
  - C# 15
  - language
  - Unions
sourceRefs:
  - sources/news/csharp15-news.md#L67-L87@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Union types
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#union-types
reveals:
  - C# 15 introduces union types, which represent a value that can be one of several case types.
  - Declare a union with the `union` keyword, for example `public union Pet(Cat, Dog, Bird);`.
  - Unions provide implicit conversions from each case type.
  - The compiler ensures switch expressions are exhaustive across all case types.
speakerNotes:
  talkingPoints:
    - A Pet is a Cat, a Dog or a Bird, and the compiler knows it.
    - The switch expression handles every case and needs no default arm.
  technicalDetails:
    - The sample declares Cat, Dog and Bird as record classes with a Name.
  transition: 'Next: Union conversions.'
---

## Union types

C# 15 introduces union types, which represent a value that can be one of several case types. Declare a union with the union keyword:
```csharp
public record class Cat(string Name);
public record class Dog(string Name);
public record class Bird(string Name);

public union Pet(Cat, Dog, Bird);
```

Unions provide implicit conversions from each case type, and the compiler ensures switch expressions are exhaustive across all case types:
```csharp
Pet pet = new Dog("Rex");

string name = pet switch
{
    Dog d => d.Name,
    Cat c => c.Name,
    Bird b => b.Name,
};
```
