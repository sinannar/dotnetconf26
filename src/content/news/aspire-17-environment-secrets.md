---
title: Keep deployment secrets by environment
summary: Aspire secret commands can target a named environment and read sensitive values without placing them on the command line.
category: CLI
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - CLI
  - secrets
sourceRefs:
  - sources/news/aspire-news.md#L124-L132@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Environment Spesific Secrets
    url: https://aspire.dev/whats-new/aspire-17/#environment-specific-secrets
reveals:
  - Keep deployment secrets separate by using `--environment` or `-e` with the aspire secret commands.
  - Run the secret commands from your AppHost directory.
  - 'You can set a secret without putting its value in the command line: omit the value to enter it at a masked interactive prompt, or use `--envvar` to read an environment variable.'
  - Set `DATABASE_PASSWORD` in your environment before running the example command.
  - Non-interactive calls must supply a value or `--envvar`; they don’t open an input prompt.
speakerNotes:
  talkingPoints:
    - Environment-specific secrets avoid mixing deployment credentials between environments.
    - The command can read the value from the process environment instead of the command line.
  technicalDetails:
    - Run secret commands from the AppHost directory.
    - Non-interactive calls must provide a value or --envvar.
  transition: 'Next: Bring team templates into aspire new.'
---

## Environment-specific secrets

Keep deployment secrets separate by using `--environment` or `-e` with the aspire secret commands.

Run the secret commands from your AppHost directory. You can set a secret without putting its value in the command line: omit the value to enter it at a masked interactive prompt, or use `--envvar` to read an environment variable:
```shell
aspire secret set Parameters:database-password --environment production --envvar DATABASE_PASSWORD
```

Set `DATABASE_PASSWORD` in your environment before running this command. Non-interactive calls must supply a value or `--envvar`; they don’t open an input prompt.
