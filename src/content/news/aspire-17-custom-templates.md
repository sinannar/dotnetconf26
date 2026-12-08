---
title: Bring team templates into aspire new
summary: Test templates directly from a Git repository, pin a branch, or register a persistent team template source.
category: CLI
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - CLI
  - templates
sourceRefs:
  - sources/news/aspire-news.md#L134-L150@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Custom Templates
    url: https://aspire.dev/whats-new/aspire-17/#custom-templates
reveals:
  - Try templates directly from a Git repository without registering a source. For example, browse the Azure-focused templates in [Azure/aspire-templates](https://github.com/Azure/aspire-templates).
  - Fork the repository and customize a template for your team.
  - Push your changes to a branch, then use `--template-repository-ref` to test it before merging.
  - When you want to reuse a source, add a persistent reference in your global Aspire settings.
speakerNotes:
  talkingPoints:
    - Teams can try or share templates without replacing Aspire's built-in choices.
    - A branch pin makes pre-merge template testing explicit.
  technicalDetails:
    - The source uses Azure/aspire-templates as the example repository.
    - A persistent source is registered with aspire template source add.
  transition: 'Next: Publish team integrations into discovery.'
---

## Custom templates

Try templates directly from a Git repository without registering a source. For example, browse the Azure-focused templates in [Azure/aspire-templates](https://github.com/Azure/aspire-templates):
```shell
aspire new --template-repository https://github.com/Azure/aspire-templates
```

Fork the repository and customize a template for your team. Push your changes to a branch, then use `--template-repository-ref` to test it before merging:
```shell
aspire new --template-repository https://github.com/example-org/aspire-templates \
--template-repository-ref custom-starter
```

When you want to reuse a source, add a persistent reference in your global Aspire settings:
```shell
aspire template source add azure --repository https://github.com/Azure/aspire-templates
aspire new
```
