---
title: Navigate every resource from one table
summary: Aspire 17 opens on a full-width resource table with direct drill-in, return navigation, and error-filtered structured logs.
category: Dashboard
published: 2026-12-06
draft: false
featured: true
tags:
  - Aspire 17
  - dashboard
  - observability
sourceRefs:
  - sources/news/aspire-news.md#L30-L32@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Resource table home page
    url: https://aspire.dev/whats-new/aspire-17/#resource-table-home-page
reveals:
  - The dashboard opens to a full-width table of every resource.
  - Select a row, All resources, or a tab to drill in.
  - Select the application name in the header to return to the table.
  - Error badges in the resource list now open that resource’s structured logs filtered to errors.
image:
  src: /images/aspire-dashboard-home.webp
  alt: Aspire 17 dashboard resource table showing resources, state, endpoints, incoming requests, and p95 latency.
  credit: Aspire project
  sourceUrl: https://aspire.dev/whats-new/aspire-17/
  licenseUrl: https://raw.githubusercontent.com/dotnet/aspire/main/LICENSE.TXT
speakerNotes:
  talkingPoints:
    - The dashboard home page starts with every resource in one table.
    - Resource rows and tabs provide drill-in, while the application name returns to the table.
    - Error badges open structured logs filtered to errors.
  technicalDetails:
    - Rows, All resources, and tabs are the supplied navigation entry points.
    - The application name in the header returns to the resource table.
  transition: 'Next: Read the health of the whole app.'
---

## Resource table home page

The dashboard opens to a full-width table of every resource. Select a row, All resources, or a tab to drill in. Select the application name in the header to return to the table. Error badges in the resource list now open that resource’s structured logs filtered to errors.
