---
title: Publish team integrations into discovery
summary: Aspire 17 can discover team hosting integrations from custom NuGet feeds configured in aspire.config.json.
category: CLI
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - CLI
  - integrations
sourceRefs:
  - sources/news/aspire-news.md#L152-L164@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Custom Integrations
    url: https://aspire.dev/whats-new/aspire-17/#custom-integrations
reveals:
  - Make your hosting integrations discoverable from a NuGet server.
  - Add an `integrationSources` entry to `aspire.config.json`; optional package patterns limit which packages the source offers.
  - Replace the illustrative feed URL with your NuGet server’s service index and publish your `Team.Hosting.*` packages there.
  - Matching integrations appear in discovery and the `aspire add` picker.
  - The built-in source remains enabled unless you set `integrationSources.default.enabled` to `false`.
speakerNotes:
  talkingPoints:
    - Team integrations can live on a private or organizational NuGet feed.
    - Package patterns keep discovery focused on the intended hosting packages.
  technicalDetails:
    - The source uses Team.Hosting.* as the illustrative package pattern.
    - The built-in source stays enabled unless explicitly disabled.
  transition: 'Next: Apply your team''s agent skills from Aspire.'
---

## Custom integrations

Make your hosting integrations discoverable from a NuGet server. Add an `integrationSources` entry to `aspire.config.json`; optional package patterns limit which packages the source offers:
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
Replace the illustrative feed URL with your NuGet server’s service index and publish your `Team.Hosting.*` packages there. Matching integrations appear in discovery and the `aspire add` picker. The built-in source remains enabled unless you set `integrationSources.default.enabled` to `false`.
