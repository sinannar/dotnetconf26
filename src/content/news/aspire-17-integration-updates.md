---
title: Focused integration improvements
summary: Web PubSub, Service Bus, Deno, Redis output cache, and SQL Server REPL receive focused Aspire 17 upgrades.
category: Integrations
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, integrations]
sourceRefs:
  - sources/news/aspire-news.md#L258-L264@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Run Azure Web PubSub locally with its emulator.
  - Reuse SQL Server for the Service Bus emulator.
  - Use stable Deno hosting APIs without the experimental diagnostic.
  - Read Uri and HubName connection properties from Web PubSub references.
  - Register core output caching with UseOutputCache.
  - Launch the SQL Server REPL and select the Version17 client when needed.
speakerNotes:
  talkingPoints:
    - The final integration slide collects smaller but immediately useful workflow improvements.
    - Emulator reuse and local emulation reduce extra infrastructure during development.
    - Stable Deno APIs and core Redis output-cache registration remove earlier friction.
  technicalDetails:
    - RunAsEmulator supports Web PubSub.
    - UseOutputCache now registers core output caching.
    - SqlServerReplCommand.Version17 selects the older-compatible sqlcmd client.
  transition: The Aspire recap closes by upgrading the CLI and project packages.
---

## Smaller improvements, immediate workflow impact

- **Web PubSub:** Run the emulator locally with `RunAsEmulator`.
- **Service Bus:** Reuse a SQL Server emulator resource.
- **Deno:** Hosting APIs are stable and no longer report `ASPIREDENO001`.
- **Web PubSub references:** Read `Uri` and `HubName`.
- **Redis output cache:** `UseOutputCache` registers core caching services.
- **SQL Server:** Launch the dashboard REPL and select `Version17` when required.

```csharp
WithRepl(options => options.Command = SqlServerReplCommand.Version17)
```
