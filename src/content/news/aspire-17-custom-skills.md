---
title: Apply your team's agent skills from Aspire
summary: Aspire 17 lets teams configure plugin marketplaces through skillSources and apply them with aspire agent init.
category: CLI
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, CLI, agents, skills]
sourceRefs:
  - sources/news/aspire-news.md#L166-L179@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Configure a repository, marketplace, and plugin list.
  - Apply enabled Aspire skill sources to selected agents.
  - OpenCode uses skill catalog URLs instead of marketplace plugins.
speakerNotes:
  talkingPoints:
    - Custom skill sources let teams deliver their own agent guidance alongside Aspire's built-in sources.
    - The selected agent receives the enabled skill set during initialization.
  technicalDetails:
    - The source uses aspire agent init --skills aspire.
  transition: Team tooling extends into the new preview Go AppHost workflow.
---

## Configure a skill source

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

Apply enabled sources with `aspire agent init --skills aspire`.
