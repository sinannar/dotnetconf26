---
title: Upgrade Aspire with the CLI
summary: Aspire 17 provides separate commands for updating the CLI itself and for updating projects from the repository root.
category: Upgrade path
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, CLI, upgrade]
sourceRefs:
  - sources/news/aspire-news.md#L16-L27@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Update the Aspire CLI itself.
  - Run the project update from the repository root.
  - Review the source-listed breaking-change guidance before adopting the new release.
speakerNotes:
  talkingPoints:
    - Treat the CLI update and project update as two distinct steps.
    - Use the repository root for the project update command.
    - The source refers to breaking-change guidance for project registration, Kubernetes deployment, and removed APIs, but does not provide the full guidance here.
  technicalDetails:
    - Update the CLI with aspire update --self.
    - Update projects with aspire update from the repository root.
  transition: "The recap ends with two practical experiments: inspect Runtime Async stack traces and explore the Aspire 17 resource-centered dashboard."
---

## Update the Aspire CLI

```sh
aspire update --self
```

## Update projects

Run the project update from the repository root:

```sh
aspire update
```

The supplied source also identifies breaking-change guidance for project registration, Kubernetes deployment, and removed APIs. Those full details are outside the local evidence provided here and should be reviewed before publication adds operational advice.
