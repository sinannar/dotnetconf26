---
title: Export the resource graph as Mermaid
summary: '`aspire describe` can export the same resource graph as Mermaid for pull requests and design documents.'
category: Dashboard
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - dashboard
  - Mermaid
sourceRefs:
  - sources/news/aspire-news.md#L105-L111@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Export the resource graph as Mermaid
    url: https://aspire.dev/whats-new/aspire-17/#export-the-resource-graph-as-mermaid
reveals:
  - Share your app’s architecture in a pull request or design doc.
  - Choose Export as Mermaid from the resource graph, or generate the same diagram from the CLI with `aspire describe --format mermaid`.
  - The `aspire resources` alias accepts the same option.
  - Mermaid output can’t be combined with `--follow`.
speakerNotes:
  talkingPoints:
    - Mermaid turns the Aspire resource graph into a shareable diagram source.
    - The dashboard action and CLI command produce the same diagram.
  technicalDetails:
    - Run aspire describe --format mermaid.
    - The aspire resources alias accepts the same option.
    - Mermaid output cannot be combined with --follow.
  transition: 'Next: Shell completion for Bash, Fish, PowerShell and Zsh.'
---

## Export the resource graph as Mermaid

Share your app’s architecture in a pull request or design doc. Choose Export as Mermaid from the resource graph, or generate the same diagram from the CLI:
```shell
aspire describe --format mermaid
```
The aspire resources alias accepts the same option. Mermaid output can’t be combined with --follow.
