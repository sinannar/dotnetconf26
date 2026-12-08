---
title: Upgrade Aspire with the CLI
summary: Aspire 17 provides separate commands for updating the CLI itself and for updating projects from the repository root.
category: Upgrade path
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - CLI
  - upgrade
sourceRefs:
  - sources/news/aspire-news.md#L16-L26@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
reveals:
  - For general purpose upgrade guidance, see Upgrade Aspire.
  - Update the Aspire CLI itself with `aspire update --self`.
  - Update your projects from the repository root with `aspire update`.
speakerNotes:
  talkingPoints:
    - Treat the CLI update and project update as two distinct steps.
    - Use the repository root for the project update command.
    - The source refers to breaking-change guidance for project registration, Kubernetes deployment, and removed APIs, but does not provide the full guidance here.
  technicalDetails:
    - Update the CLI with aspire update --self.
    - Update projects with aspire update from the repository root.
  transition: 'Next: Navigate every resource from one table.'
---

## Upgrade to Aspire 17.0

For general purpose upgrade guidance, see Upgrade Aspire.

### Update the Aspire CLI itself
```sh
aspire update --self
```
### Update your projects from the repository root
```sh
aspire update
```
