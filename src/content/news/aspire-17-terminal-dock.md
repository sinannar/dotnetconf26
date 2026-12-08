---
title: Launch a terminal from a resource action
summary: Add WithRepl to Redis and open a ready-to-use redis-cli session from the resource menu.
category: Dashboard
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, dashboard, terminals, Redis]
sourceRefs:
  - sources/news/aspire-news.md#L82-L103@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
image:
  src: /images/aspire-terminal-dock.webp
  alt: Aspire 17 terminal dock showing a redis-cli session launched for the cache resource.
  credit: Aspire project
  sourceUrl: https://aspire.dev/dashboard/terminals/#use-the-terminal-dock
  licenseUrl: https://raw.githubusercontent.com/dotnet/aspire/main/LICENSE.TXT
speakerNotes:
  talkingPoints:
    - "Reveal the source section in order: description, two setup commands, four workflow actions, then the terminal dock screenshot."
    - The command launches redis-cli inside the Redis container with connection details configured.
  technicalDetails:
    - Install Aspire.Hosting.Redis with aspire add.
    - Add .WithRepl() to the Redis resource, start the AppHost, then select REPL from the cache resource actions.
  transition: Finish the dashboard chapter by exporting the resource graph as Mermaid.
---

## Add a Redis REPL action

Add a configured `redis-cli` terminal to the Redis resource action menu.

```shell
aspire add Aspire.Hosting.Redis
```

```csharp
var builder = DistributedApplication.CreateBuilder(args);

builder.AddRedis("cache").WithRepl();

builder.Build().Run();
```

1. Start with `aspire run` and wait for `cache`.
2. Open the `cache` Actions menu and select REPL.
3. Enter `PING`; Redis responds with `PONG`.
4. Enter `quit` and close the tab.
