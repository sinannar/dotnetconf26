---
title: Follow one request across the app
summary: Distributed traces expose the time spent in the TestShop frontend, catalog, basket, PostgreSQL, and Redis path.
category: Dashboard
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - dashboard
  - distributed traces
sourceRefs:
  - sources/news/aspire-news.md#L46-L48@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Distributed traces
    url: https://aspire.dev/whats-new/aspire-17/#distributed-traces
reveals:
  - Expand a trace to see the time spent in each service and dependency.
  - This trace follows TestShop’s activity generator through the frontend, catalog service, basket service, PostgreSQL, and Redis.
image:
  src: /images/aspire-distributed-traces.webp
  alt: Aspire 17 distributed trace waterfall across the TestShop frontend, catalog, basket, PostgreSQL, and Redis dependencies.
  credit: Aspire project
  sourceUrl: https://aspire.dev/whats-new/aspire-17/#distributed-traces
  licenseUrl: https://raw.githubusercontent.com/dotnet/aspire/main/LICENSE.TXT
speakerNotes:
  talkingPoints:
    - Distributed traces move from one resource to the path of a single request across the application.
    - The waterfall makes service and dependency timing visible in sequence.
    - This chapter uses only the distributed-trace screenshot from the supplied source.
  technicalDetails:
    - The source names frontend, catalog service, basket service, PostgreSQL, and Redis in the trace.
  transition: 'Next: Pin the metrics that matter.'
---

## Distributed traces

Expand a trace to see the time spent in each service and dependency. This trace follows TestShop’s activity generator through the frontend, catalog service, basket service, PostgreSQL, and Redis.
