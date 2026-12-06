---
title: Open a resource terminal
summary: Attach an interactive terminal to a running AppHost resource.
category: Dashboard
published: 2026-12-06
draft: false
featured: true
tags: [Aspire 17, dashboard, terminals]
sourceRefs:
  - sources/news/aspire-news.md#L59-L80@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
image:
  src: /images/aspire-interactive-terminal.webp
  alt: Aspire 17 dashboard showing a Python interactive terminal for the repl resource.
  credit: Aspire project
  sourceUrl: https://aspire.dev/dashboard/terminals/#open-a-resource-terminal
  licenseUrl: https://raw.githubusercontent.com/dotnet/aspire/main/LICENSE.TXT
speakerNotes:
  talkingPoints:
    - "Reveal the source section in order: description, WithTerminal code, four workflow actions, then the terminal screenshot."
    - The process runs from the AppHost and becomes an interactive TUI inside the dashboard.
  technicalDetails:
    - The executable is python3 with -i and -q, followed by WithTerminal.
    - The source includes a Hello from Aspire Python prompt example.
  transition: The running process becomes a resource terminal; next, launch an ephemeral Redis terminal from the resource menu.
---

## Add one interactive process

Expose a Python REPL as an interactive terminal inside the dashboard.

```csharp
var builder = DistributedApplication.CreateBuilder(args);

builder.AddExecutable("repl", "python3", ".", "-i", "-q")
    .WithTerminal();

builder.Build().Run();
```

1. Run the AppHost with `aspire run`.
2. Open Console logs and select `repl`.
3. Switch from the log view to Terminal.
4. Enter `print("Hello from Aspire")`.
