---
title: Apply your team's agent skills from Aspire
summary: 'Aspire 17 lets teams configure plugin marketplaces through `skillSources` and apply them with `aspire agent init`.'
category: CLI
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - CLI
  - agents
  - skills
sourceRefs:
  - sources/news/aspire-news.md#L166-L179@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Custom Skills
    url: https://aspire.dev/whats-new/aspire-17/#custom-skills
reveals:
  - Configure your team’s agent plugins through `skillSources` in `aspire.config.json`.
  - For example, point GitHub Copilot or Claude Code at your team’s marketplace and select its plugin.
  - Replace the repository, marketplace, and plugin names with your own.
  - Run `aspire agent init --skills aspire` from your project to apply the enabled sources to your selected agents.
  - OpenCode uses skill catalog URLs instead of marketplace plugins.
speakerNotes:
  talkingPoints:
    - Custom skill sources let teams deliver their own agent guidance alongside Aspire's built-in sources.
    - The selected agent receives the enabled skill set during initialization.
  technicalDetails:
    - Apply the enabled sources with aspire agent init --skills aspire.
  transition: 'Next: Start an AppHost in Go.'
---

## Custom skills

Configure your team’s agent plugins through `skillSources` in `aspire.config.json`. For example, point GitHub Copilot or Claude Code at your team’s marketplace and select its plugin:
```json
{
  "skillSources": {
    "team": {
      "repository": "example-org/team-skills",
      "marketplace": "team-skills",
      "plugins": ["platform"]
    }
  }
}
```
Replace the repository, marketplace, and plugin names with your own. Run `aspire agent init --skills aspire` from your project to apply the enabled sources to your selected agents. OpenCode uses skill catalog URLs instead of marketplace plugins.
