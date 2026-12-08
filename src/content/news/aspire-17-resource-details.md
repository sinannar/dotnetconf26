---
title: Inspect one resource in context
summary: Resource details brings a selected service's health, endpoints, logs, and telemetry into one view.
category: Dashboard
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, dashboard, resource details]
sourceRefs:
  - sources/news/aspire-news.md#L42-L44@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
image:
  src: /images/aspire-resource-details.webp
  alt: Aspire 17 frontend resource details with health, endpoint, console output, logs, and telemetry.
  credit: Aspire project
  sourceUrl: https://aspire.dev/whats-new/aspire-17/#resource-details
  licenseUrl: https://raw.githubusercontent.com/dotnet/aspire/main/LICENSE.TXT
reveals:
  - Health and endpoints stay attached to the selected resource.
  - Console output, structured logs, and telemetry remain in context.
  - The screenshot follows the frontend store resource.
speakerNotes:
  talkingPoints:
    - Resource details narrows the view from the graph to one concrete service.
    - The health, endpoint, output, logs, and telemetry for the frontend resource stay together.
  technicalDetails:
    - The supplied example follows the frontend resource used to browse the catalog and check out.
  transition: Trace the request after identifying the resource involved.
---

## Resource details

Select a resource to bring its health, endpoints, logs, and telemetry into one view. The supplied example uses the frontend store.
