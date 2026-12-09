---
title: Let a parameter be optional
summary: '`AsOptional` keeps Aspire from prompting or failing when a parameter is unset and resolves it to `null`.'
category: AppHost
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - AppHost
  - parameters
sourceRefs:
  - sources/news/aspire-news.md#L203-L209@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Optional Parameters
    url: https://aspire.dev/whats-new/aspire-17/#optional-parameters
reveals:
  - Not every parameter needs a value in every environment.
  - Mark a parameter as optional, and Aspire stops prompting for it during `aspire run` and no longer fails publishing when it’s unset.
  - An unset optional parameter resolves to `null`, so consumers can fall back to their own defaults.
  - Call `AsRequired` to make a parameter required again.
  - In code, `ParameterResource.TryGetCurrentValue` reads a value without prompting, and `SetValueAsync` sets or clears one.
  - The legacy manifest publisher doesn’t support optional parameters.
speakerNotes:
  talkingPoints:
    - Optional parameters make environment-dependent configuration explicit in code.
    - Consumers can decide their own defaults when the current value is null.
  technicalDetails:
    - TryGetCurrentValue reads without prompting; SetValueAsync sets or clears a value.
    - The legacy manifest publisher does not support optional parameters.
  transition: 'Next: Use standard OpenAI and Foundry clients.'
---

## Optional parameters

Not every parameter needs a value in every environment. Mark a parameter as optional, and Aspire stops prompting for it during `aspire run` and no longer fails publishing when it’s unset. An unset optional parameter resolves to `null`, so consumers can fall back to their own defaults.
```csharp
var messagePrefix = builder.AddParameter("message-prefix")
    .AsOptional();
```
Call `AsRequired` to make a parameter required again. In code, `ParameterResource.TryGetCurrentValue` reads a value without prompting, and `SetValueAsync` sets or clears one. The legacy manifest publisher doesn’t support optional parameters.
