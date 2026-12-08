---
title: Launch a terminal from a resource action
summary: Add WithRepl to Redis and open a ready-to-use redis-cli session from the resource menu.
category: Dashboard
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - dashboard
  - terminals
  - Redis
sourceRefs:
  - sources/news/aspire-news.md#L82-L103@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Use the terminal dock
    url: https://aspire.dev/dashboard/terminals/#use-the-terminal-dock
image:
  src: /images/aspire-terminal-dock.webp
  alt: Aspire 17 terminal dock showing a redis-cli session launched for the cache resource.
  credit: Aspire project
  sourceUrl: https://aspire.dev/dashboard/terminals/#use-the-terminal-dock
  licenseUrl: https://raw.githubusercontent.com/dotnet/aspire/main/LICENSE.TXT
speakerNotes:
  talkingPoints:
    - 'Reveal the source section in order: description, two setup commands, four workflow actions, then the terminal dock screenshot.'
    - The command launches redis-cli inside the Redis container with connection details configured.
  technicalDetails:
    - Install Aspire.Hosting.Redis with aspire add.
    - Add .WithRepl() to the Redis resource, start the AppHost, then select REPL from the cache resource actions.
  transition: 'Next: Export the resource graph as Mermaid.'
---

## Use the terminal dock

Dashboard commands can open ephemeral terminals in the terminal dock for specific tasks. For example, adding WithRepl() to a Redis resource adds a REPL command to the dashboard. Selecting that command launches redis-cli inside the Redis container and displays its interactive session in the dock, with connection details and credentials already configured.

```shell
aspire add Aspire.Hosting.Redis
```

```csharp
var builder = DistributedApplication.CreateBuilder(args);

builder.AddRedis("cache").WithRepl();

builder.Build().Run();
```

1. Start your AppHost with aspire run and wait for cache to be running.
2. On the dashboard’s Resources page, open the Actions menu for cache and select REPL. The dock opens with a redis-cli tab.
3. Type PING and press Enter. Redis responds with PONG.
4. When you’re finished, type quit and press Enter, then close the tab.
