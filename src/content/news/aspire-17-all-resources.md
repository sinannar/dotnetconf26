---
title: Read the health of the whole app
summary: All Resources summarizes resource state, request activity, errors, p95 latency, slow endpoints, and busy resources.
category: Dashboard
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - dashboard
  - observability
sourceRefs:
  - sources/news/aspire-news.md#L34-L36@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: All Resources
    url: https://aspire.dev/whats-new/aspire-17/#all-resources
reveals:
  - Open All resources for a health summary of your whole app.
  - It shows resource states, live request activity, error rate, p95 latency, the slowest endpoints, and the busiest resources.
  - Select View all to open recent errors or failed traces.
image:
  src: /images/aspire-dashboard-overview.webp
  alt: Aspire 17 All Resources overview with resource health, request activity, latency, slow endpoints, and busy resources.
  credit: Aspire project
  sourceUrl: https://aspire.dev/whats-new/aspire-17/
  licenseUrl: https://raw.githubusercontent.com/dotnet/aspire/main/LICENSE.TXT
speakerNotes:
  talkingPoints:
    - All Resources moves from a single row in the table to the health of the whole application.
    - The view combines current resource state with request traffic, errors, and latency.
    - View all opens recent errors or failed traces for deeper investigation.
  technicalDetails:
    - The supplied notes identify slowest endpoints and busiest resources as part of the summary.
    - This scene is paired only with the screenshot that depicts All Resources.
  transition: 'Next: See how the application connects.'
---

## All resources

Open All resources for a health summary of your whole app: resource states, live request activity, error rate, p95 latency, the slowest endpoints, and the busiest resources. Select View all to open recent errors or failed traces.
