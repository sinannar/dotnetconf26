---
title: Start an AppHost in Go
summary: 'Go AppHosts are in preview: no feature flag, new templates, and a one-line init for existing apps.'
category: Polyglot
published: 2026-12-06
draft: false
featured: true
tags:
  - Aspire 17
  - Go
  - AppHost
sourceRefs:
  - sources/news/aspire-news.md#L181-L185@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Go AppHost Support
    url: https://aspire.dev/whats-new/aspire-17/#-go-apphost-support
reveals:
  - Go AppHosts are in preview.
  - You no longer need the `experimentalPolyglotGo` feature flag, and Go templates appear in `aspire new`, but Go AppHost support is not yet generally available.
  - Create a Go AppHost with `aspire new`, using the `aspire-go-empty` or `aspire-go-starter` template.
  - Or add one to an existing app with `aspire init --language go`.
speakerNotes:
  talkingPoints:
    - Go AppHost support remains explicitly in preview.
    - The feature flag is gone, and Go templates now appear in aspire new.
  technicalDetails:
    - The templates are aspire-go-empty and aspire-go-starter.
  transition: 'Next: First-class tooling for Go AppHosts.'
---

## Go AppHost support

Go AppHosts are in preview. You no longer need the `experimentalPolyglotGo` feature flag, and Go templates appear in `aspire new`, but Go AppHost support is not yet generally available. Create a Go AppHost with `aspire new`, using the `aspire-go-empty` or `aspire-go-starter` template, or add one to an existing app:
```shell
aspire init --language go
```
