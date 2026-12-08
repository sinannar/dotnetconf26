---
title: Publish team integrations into discovery
summary: Aspire 17 can discover team hosting integrations from custom NuGet feeds configured in aspire.config.json.
category: CLI
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, CLI, integrations]
sourceRefs:
  - sources/news/aspire-news.md#L152-L164@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Add an integrationSources entry to aspire.config.json.
  - Limit packages with a package pattern.
  - Matching integrations appear in discovery and the aspire add picker.
speakerNotes:
  talkingPoints:
    - Team integrations can live on a private or organizational NuGet feed.
    - Package patterns keep discovery focused on the intended hosting packages.
  technicalDetails:
    - The source uses Team.Hosting.* as the illustrative package pattern.
    - The built-in source stays enabled unless explicitly disabled.
  transition: Team integration discovery is complemented by team agent skills.
---

## Configure a team feed

```json
{
  "integrationSources": {
    "team": {
      "source": "https://nuget.example.com/v3/index.json",
      "patterns": ["Team.Hosting.*"]
    }
  }
}
```
