---
title: Union conversions
summary: 'An implicit conversion exists from each case type to the union type, and the original value is available through `Value`.'
category: Unions
published: 2026-12-06
draft: false
featured: false
tags:
  - C# 15
  - language
  - Unions
sourceRefs:
  - sources/news/csharp15-news.md#L89-L100@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Union conversions
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/language-reference/builtin-types/union#union-conversions
reveals:
  - An implicit union conversion exists from each case type to the union type.
  - '`Pet pet = new Dog("Rex", "Labrador");` prints `Dog { Name = Rex, Breed = Labrador }` from `pet.Value`.'
  - '`Pet pet2 = new Cat("Whiskers");` prints `Cat { Name = Whiskers }`.'
speakerNotes:
  talkingPoints:
    - Assigning a case value to a union needs no cast.
    - The Value property exposes the contained case.
  technicalDetails:
    - This sample uses a Dog with a Name and a Breed.
  transition: 'Next: Pattern matching tests a union’s contents.'
---

## Union conversions

An implicit union conversion exists from each case type to the union type:
```csharp
static void BasicConversion()
{
    Pet pet = new Dog("Rex", "Labrador");
    Console.WriteLine(pet.Value); // output: Dog { Name = Rex, Breed = Labrador }

    Pet pet2 = new Cat("Whiskers");
    Console.WriteLine(pet2.Value); // output: Cat { Name = Whiskers }
}
```
