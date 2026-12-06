---
title: Bring team templates into aspire new
summary: Test templates directly from a Git repository, pin a branch, or register a persistent team template source.
category: CLI
published: 2026-12-06
draft: false
featured: true
tags: [Aspire 17, CLI, templates]
sourceRefs:
  - sources/news/aspire-news.md#L134-L150@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Try a template directly from a repository.
  - Pin a branch with --template-repository-ref.
  - Add a persistent named source for repeated team use.
speakerNotes:
  talkingPoints:
    - Teams can try or share templates without replacing Aspire's built-in choices.
    - A branch pin makes pre-merge template testing explicit.
  technicalDetails:
    - The source uses Azure/aspire-templates as the example repository.
    - A persistent source is registered with aspire template source add.
  transition: Custom template sources are followed by custom integration feeds.
---

## Try and register a template source

```shell
aspire new --template-repository https://github.com/Azure/aspire-templates
```

```shell
aspire template source add azure \
  --repository https://github.com/Azure/aspire-templates
aspire new
```
