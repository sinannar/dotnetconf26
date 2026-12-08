---
title: Start an AppHost in Go
summary: Go AppHosts are in preview with templates, debugging, doctor checks, SDK export, and API reference support.
category: Polyglot
published: 2026-12-06
draft: false
featured: true
tags: [Aspire 17, Go, AppHost]
sourceRefs:
  - sources/news/aspire-news.md#L181-L195@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Create a Go AppHost without the old experimental feature flag.
  - Use aspire new or aspire init --language go.
  - Debug apphost.go with Delve and attach to running Go resources.
speakerNotes:
  talkingPoints:
    - Go AppHost support remains explicitly in preview.
    - The starter template combines a Go API, React frontend, and Redis.
    - Tooling includes doctor checks, SDK export, debugging, and API search.
  technicalDetails:
    - aspire doctor expects Go 1.26 or later.
    - Generated SDKs can be exported with aspire sdk export --language go.
  transition: Go gains first-class debugging that connects to the expanded VS Code extension workflow.
---

## Add a Go AppHost

```shell
aspire init --language go
```

## Inspect the generated SDK

Export the generated Go SDK's API with `aspire sdk export --language go`, and search Go API reference content with `aspire docs api search --language go`.
