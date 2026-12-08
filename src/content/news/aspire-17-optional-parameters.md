---
title: Let a parameter be optional
summary: AsOptional keeps Aspire from prompting or failing when a parameter is unset and resolves it to null.
category: AppHost
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, AppHost, parameters]
sourceRefs:
  - sources/news/aspire-news.md#L203-L209@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - AsOptional stops run-time prompting and publish failures for an unset parameter.
  - An unset value resolves to null for consumer fallback logic.
  - AsRequired restores the previous requirement.
speakerNotes:
  talkingPoints:
    - Optional parameters make environment-dependent configuration explicit in code.
    - Consumers can decide their own defaults when the current value is null.
  technicalDetails:
    - TryGetCurrentValue reads without prompting; SetValueAsync sets or clears a value.
    - The legacy manifest publisher does not support optional parameters.
  transition: AppHost flexibility opens into a broader set of new integrations.
---

## Mark the parameter optional

```csharp
var messagePrefix = builder.AddParameter("message-prefix")
    .AsOptional();
```
