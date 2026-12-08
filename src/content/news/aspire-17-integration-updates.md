---
title: Focused integration improvements
summary: Web PubSub, Service Bus, Deno, Redis output cache, and SQL Server REPL receive focused Aspire 17 upgrades.
category: Integrations
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - integrations
sourceRefs:
  - sources/news/aspire-news.md#L258-L264@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
reveals:
  - Run Azure Web PubSub locally with its emulator using `RunAsEmulator`. Thanks to `@vicancy` for the emulator integration.
  - Reuse a SQL Server resource for the [Azure Service Bus emulator](https://aspire.dev/integrations/cloud/azure/azure-service-bus/azure-service-bus-host/#add-azure-service-bus-emulator-resource) instead of creating a separate instance. Thanks to @thomhurst for SQL Server reuse.
  - Use [Deno hosting APIs](https://aspire.dev/integrations/frameworks/deno/deno-host/), which are stable and no longer report `ASPIREDENO001`.
  - Read `Uri` and `HubName` [connection properties](https://aspire.dev/integrations/cloud/azure/azure-web-pubsub/azure-web-pubsub-host/#connection-properties) from Azure Web PubSub hub references. Thanks to `@austinaviv` for hub connection properties.
  - Use `UseOutputCache` with the [Redis output cache integration](https://aspire.dev/integrations/caching/redis-output/redis-output-connect/#register-the-output-cache-store), which now registers the core output caching services. Thanks to @curllog for this fix.
  - Launch the [SQL Server dashboard REPL](https://aspire.dev/integrations/databases/sql-server/sql-server-host/#open-an-interactive-repl) from Windows checkouts, and select the `sqlcmd` client with `WithRepl(options => options.Command = SqlServerReplCommand.Version17)` for older images.
speakerNotes:
  talkingPoints:
    - The final integration slide collects smaller but immediately useful workflow improvements.
    - Emulator reuse and local emulation reduce extra infrastructure during development.
    - Stable Deno APIs and core Redis output-cache registration remove earlier friction.
  technicalDetails:
    - RunAsEmulator supports Web PubSub.
    - UseOutputCache now registers core output caching.
    - SqlServerReplCommand.Version17 selects the older-compatible sqlcmd client.
  transition: 'Next: Read more: announcements and what’s new.'
---

## More integration updates

- Run Azure Web PubSub locally with its emulator using `RunAsEmulator`. Thanks to `@vicancy` for the emulator integration.
- Reuse a SQL Server resource for the [Azure Service Bus emulator](https://aspire.dev/integrations/cloud/azure/azure-service-bus/azure-service-bus-host/#add-azure-service-bus-emulator-resource) instead of creating a separate instance. Thanks to @thomhurst for SQL Server reuse.
- Use [Deno hosting APIs](https://aspire.dev/integrations/frameworks/deno/deno-host/), which are stable and no longer report `ASPIREDENO001`.
- Read `Uri` and `HubName` [connection properties](https://aspire.dev/integrations/cloud/azure/azure-web-pubsub/azure-web-pubsub-host/#connection-properties) from Azure Web PubSub hub references. Thanks to `@austinaviv` for hub connection properties.
- Use `UseOutputCache` with the [Redis output cache integration](https://aspire.dev/integrations/caching/redis-output/redis-output-connect/#register-the-output-cache-store), which now registers the core output caching services. Thanks to @curllog for this fix.
- Launch the [SQL Server dashboard REPL](https://aspire.dev/integrations/databases/sql-server/sql-server-host/#open-an-interactive-repl) from Windows checkouts, and select the `sqlcmd` client with `WithRepl(options => options.Command = SqlServerReplCommand.Version17)` for older images.
