---
title: Complete Aspire commands in any shell
summary: Aspire 17 generates command completion for Bash, Fish, PowerShell, and Zsh.
category: CLI
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, CLI, shell]
sourceRefs:
  - sources/news/aspire-news.md#L115-L122@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Generate a completion script with aspire completions script.
  - Choose bash, fish, pwsh, or zsh explicitly.
  - Source the generated script in the current shell session.
speakerNotes:
  talkingPoints:
    - Shell completion removes the need to remember every Aspire command and option.
    - The same feature is available across the four major shells named in the source.
  technicalDetails:
    - The Bash example writes aspire-completion.bash and loads it into the current session.
  transition: Completion improves discovery; environment-aware secrets improve safety.
---

## Load Bash completion

```shell
aspire completions script bash > aspire-completion.bash
source ./aspire-completion.bash
```
