---
title: Aspire 17 puts resources at the center
summary: Aspire 17 combines a redesigned dashboard with CLI, AppHost, editor, integration, and deployment updates.
category: Release overview
published: 2026-12-06
draft: false
featured: true
tags: [Aspire 17, dashboard, tooling]
sourceRefs:
  - sources/news/aspire-news.md#L1-L14@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - A redesigned dashboard with a resource-table home page, a Terminals page, and Mermaid graph export.
  - CLI additions including shell completion and environment-specific secrets, plus Go AppHosts in preview and new AppHost APIs.
  - VS Code debugging support for running .NET and Go resources.
  - Microsoft Entra ID, Azure API Management, Azure AI, messaging, Redis, and Deno integration updates.
  - Stable Kubernetes deployment with Helm 4 and additional cluster configuration choices.
speakerNotes:
  talkingPoints:
    - Aspire 17 centers the development experience on the resources that make up an application.
    - The release spans the dashboard, CLI, AppHosts, editor tools, integrations, and deployment.
    - Go AppHosts are identified as preview, while the source describes Kubernetes deployment packages as stable.
  technicalDetails:
    - The supplied source lists shell completion, environment-specific secrets, and team template, integration, and skill sources for the CLI.
    - The source also lists TypeScript Azure Functions, Microsoft Entra ID, Azure API Management, Azure AI clients, and several integration updates.
  transition: Start with the redesigned dashboard because it is the most visible expression of the resource-centered release.
---

## One release, several surfaces

Aspire 17 combines:

- A redesigned dashboard with a resource-table home page, a Terminals page, and Mermaid graph export.
- CLI additions including shell completion and environment-specific secrets.
- Go AppHosts in preview and new AppHost APIs.
- VS Code debugging support for running .NET and Go resources.
- Microsoft Entra ID, Azure API Management, Azure AI, messaging, Redis, and Deno integration updates.
- Stable Kubernetes deployment with Helm 4 and additional cluster configuration choices.

The supplied source also calls out updated default container images and breaking-change guidance.
