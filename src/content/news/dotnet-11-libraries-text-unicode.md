---
title: Text, Unicode and serialization updates
summary: '`Rune`-based string APIs, culture-aware `Char` comparison, Base64 additions and closed-hierarchy serialization round out the text and data-handling updates.'
category: Text
published: 2026-12-06
draft: false
featured: false
tags:
  - .NET 11
  - libraries
  - text
  - Unicode
sourceRefs:
  - sources/news/dotnet-libraries-news.md#L72-L88@sha256:08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213
links:
  - label: .NET 11 libraries news
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries
  - label: Text, serialization, and data handling
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#text-serialization-and-data-handling
  - label: Base64 API reference
    url: https://learn.microsoft.com/en-us/dotnet/api/system.buffers.text.base64?view=net-11.0
  - label: Rune API reference
    url: https://learn.microsoft.com/en-us/dotnet/api/system.text.rune?view=net-11.0
  - label: Polymorphic hierarchy support
    url: https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#polymorphic-hierarchy-support
reveals:
  - The `String` class now includes methods that accept `Rune` parameters, enabling you to search, replace, and manipulate strings using `Unicode` scalar values directly.
  - The `Char` struct now includes a `Char.Equals(Char, StringComparison)` method that accepts a `StringComparison` parameter, allowing you to compare characters using culture-aware or ordinal comparisons.
  - The `TextInfo` class now provides `TextInfo.ToLower(Rune)` and `TextInfo.ToUpper(Rune)` methods that accept Rune parameters, enabling you to perform case conversions on individual Unicode scalar values.
  - .NET 11 adds new APIs and overloads to the existing [Base64](https://learn.microsoft.com/en-us/dotnet/api/system.buffers.text.base64?view=net-11.0) type, providing comprehensive support for Base64 encoding and decoding. These additions offer improved performance and flexibility compared to existing methods.
  - For a C# closed hierarchy, the serializer can infer the derived types, including generic specializations, and assign deterministic discriminators ([reference](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#polymorphic-hierarchy-support)).
  - '[`Rune`](https://learn.microsoft.com/en-us/dotnet/api/system.text.rune?view=net-11.0) represents a Unicode scalar value ([ U+0000..U+D7FF ], inclusive; or [ U+E000..U+10FFFF ], inclusive).'
speakerNotes:
  talkingPoints:
    - Rune represents a Unicode scalar value, so string APIs can work on scalars directly.
    - The serializer can infer the derived types of a C# closed hierarchy.
  technicalDetails:
    - A Unicode scalar value is U+0000..U+D7FF or U+E000..U+10FFFF, inclusive.
    - The sample builds Rune values from code points, characters and a surrogate pair.
  transition: 'Next: Move StringBuilder content without copying.'
---

## Text, serialization, and data handling

- The `String` class now includes methods that accept `Rune` parameters, enabling you to search, replace, and manipulate strings using `Unicode` scalar values directly
- The `Char` struct now includes an `Char.Equals(Char, StringComparison)` method that accepts a `StringComparison` parameter, allowing you to compare characters using culture-aware or ordinal comparisons.
- The `TextInfo` class now provides `TextInfo.ToLower(Rune)` and `TextInfo.ToUpper(Rune)` methods that accept Rune parameters, enabling you to perform case conversions on individual Unicode scalar values.
- .NET 11 adds new APIs and overloads to the existing [Base64](https://learn.microsoft.com/en-us/dotnet/api/system.buffers.text.base64?view=net-11.0) type, providing comprehensive support for [Base64](https://learn.microsoft.com/en-us/dotnet/api/system.buffers.text.base64?view=net-11.0) encoding and decoding. These additions offer improved performance and flexibility compared to existing methods
- For a C# closed hierarchy, the serializer can infer the derived types, including generic specializations, and assign deterministic discriminators. [ref](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#polymorphic-hierarchy-support)

### Rune Struct
Represents a Unicode scalar value ([ U+0000..U+D7FF ], inclusive; or [ U+E000..U+10FFFF ], inclusive).
```csharp
Rune a = new Rune(0x0061); // LATIN SMALL LETTER A
Rune b = new Rune(0x10421); // DESERET CAPITAL LETTER ER
Rune c = new Rune('a');
Rune d = new Rune('\ud83d', '\udd2e'); // U+1F52E CRYSTAL BALL
Rune rune = new Rune('\ud83d', '\udd2e'); // U+1F52E CRYSTAL BALL
int codePoint = rune.Value; // = 128302 decimal (= 0x1F52E)
```
