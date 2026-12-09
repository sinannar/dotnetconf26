---
title: Constructor arguments in practice
summary: '`with` arguments reach `List<T>`, `HashSet<T>`, `IList<T>` and a custom collection type that has its own constructor.'
category: Collections
published: 2026-12-06
draft: false
featured: false
tags:
  - C# 15
  - language
  - Collections
sourceRefs:
  - sources/news/csharp15-news.md#L19-L46@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Constructor arguments
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/language-reference/operators/collection-expressions#collection-expression-arguments
reveals:
  - 'Pass a capacity argument to the `List<T>` constructor with `[with(capacity: values.Length * 2), .. values]`.'
  - Pass a comparer argument to the `HashSet<T>` constructor with `[with(StringComparer.OrdinalIgnoreCase), "Hello", "HELLO", "hello"]`.
  - Pass a capacity to `IList<T>`, which uses the `List<T>` constructor.
  - 'A custom `NamedValues(string name) : List<int>` type receives its argument too, and prints `temperature: 18, 21, 24`.'
speakerNotes:
  talkingPoints:
    - The same with(...) syntax works for interfaces and for your own collection types.
    - The custom type derives from List<int> and takes a name through its constructor.
  technicalDetails:
    - For IList<T>, the arguments go to the List<T> constructor.
  transition: 'Next: Builder arguments for CollectionBuilder types.'
---

## Constructor arguments

```csharp
public void CollectionArgumentsExamples()
{
    string[] values = ["one", "two", "three"];

    // Pass capacity argument to List<T> constructor
    List<string> names = [with(capacity: values.Length * 2), .. values];

    // Pass comparer argument to HashSet<T> constructor
    HashSet<string> set = [with(StringComparer.OrdinalIgnoreCase), "Hello", "HELLO", "hello"];
    // set contains only one element because all strings are equal with OrdinalIgnoreCase

    // Pass capacity to IList<T> (uses List<T> constructor)
    IList<int> numbers = [with(capacity: 100), 1, 2, 3];
}
```

```csharp
public class NamedValues(string name) : List<int>
{
    public string Name { get; } = name;
}

NamedValues readings = [with("temperature"), 18, 21, 24];
Console.WriteLine($"{readings.Name}: {string.Join(", ", readings)}");
// output: temperature: 18, 21, 24
```
