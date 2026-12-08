---
title: Give each resource a terminal
summary: Aspire 17 moves terminal-capable resources into a dedicated, resizable Terminals page.
category: Dashboard
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, dashboard, terminals]
sourceRefs:
  - sources/news/aspire-news.md#L54-L58@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Interactive terminals have their own Terminals page instead of sharing Console logs.
  - The selector lists terminal-capable resources and their replicas, and terminals resize to fit the available space.
  - Terminal host resources are always hidden from the resource list; turn on Show hidden resources to see them.
speakerNotes:
  talkingPoints:
    - The Terminals page is dedicated to interactive resource terminals instead of sharing Console logs.
    - Select a terminal-capable resource or replica and resize the terminal to fit the available space.
    - Terminal host resources remain hidden by default and can be shown explicitly.
  technicalDetails:
    - Only terminal-capable resources and their replicas appear in the selector.
    - Enable Show hidden resources to include terminal host resources in the resource list.
  transition: Close the Aspire chapter with the CLI commands that update the tool and projects.
---

## Dedicated terminals

- Interactive terminals have their own page instead of sharing Console logs.
- The selector lists terminal-capable resources and their replicas.
- Terminals resize to fit the available space.
- Terminal host resources are always hidden from the resource list.
- Turn on Show hidden resources to reveal terminal hosts.
