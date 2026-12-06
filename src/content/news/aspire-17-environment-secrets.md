---
title: Keep deployment secrets by environment
summary: Aspire secret commands can target a named environment and read sensitive values without placing them on the command line.
category: CLI
published: 2026-12-06
draft: false
featured: true
tags: [Aspire 17, CLI, secrets]
sourceRefs:
  - sources/news/aspire-news.md#L124-L132@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Add --environment or -e to scope a secret.
  - Read the value from an environment variable with --envvar.
  - Omit the value to use a masked interactive prompt.
speakerNotes:
  talkingPoints:
    - Environment-specific secrets avoid mixing deployment credentials between environments.
    - The command can read the value from the process environment instead of the command line.
  technicalDetails:
    - Run secret commands from the AppHost directory.
    - Non-interactive calls must provide a value or --envvar.
  transition: The CLI can now bring in team-owned templates as well as environment-specific values.
---

## Set a production secret

```shell
aspire secret set Parameters:database-password \
  --environment production \
  --envvar DATABASE_PASSWORD
```
