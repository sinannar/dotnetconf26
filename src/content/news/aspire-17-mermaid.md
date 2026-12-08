---
title: Export the resource graph as Mermaid
summary: aspire describe can export the same resource graph as Mermaid for pull requests and design documents.
category: Dashboard
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, dashboard, Mermaid]
sourceRefs:
  - sources/news/aspire-news.md#L105-L112@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Export the resource graph from the dashboard or CLI.
  - Mermaid output can be shared in pull requests and design docs.
  - Mermaid output cannot be combined with --follow.
speakerNotes:
  talkingPoints:
    - Mermaid turns the Aspire resource graph into a shareable diagram source.
    - The dashboard action and CLI command produce the same diagram.
  technicalDetails:
    - Run aspire describe --format mermaid.
    - The aspire resources alias accepts the same option.
    - Mermaid output cannot be combined with --follow.
  transition: The dashboard chapter ends with a repeatable upgrade path for Aspire CLI and packages.
---

## Export the graph

```shell
aspire describe --format mermaid
```

The `aspire resources` alias accepts the same option, but Mermaid output cannot be combined with `--follow`.
