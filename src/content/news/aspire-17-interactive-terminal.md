---
title: Open a resource terminal
summary: Attach an interactive terminal to a running AppHost resource.
category: Dashboard
published: 2026-12-06
draft: false
featured: true
tags:
  - Aspire 17
  - dashboard
  - terminals
sourceRefs:
  - sources/news/aspire-news.md#L62-L80@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Open a resource terminal
    url: https://aspire.dev/dashboard/terminals/#open-a-resource-terminal
image:
  src: /images/aspire-interactive-terminal.webp
  alt: Aspire 17 dashboard showing a Python interactive terminal for the repl resource.
  credit: Aspire project
  sourceUrl: https://aspire.dev/dashboard/terminals/#open-a-resource-terminal
  licenseUrl: https://raw.githubusercontent.com/dotnet/aspire/main/LICENSE.TXT
speakerNotes:
  talkingPoints:
    - Step through the description, the WithTerminal code, the four workflow actions, then the terminal screenshot.
    - The process runs from the AppHost and becomes an interactive TUI inside the dashboard.
  technicalDetails:
    - The executable is python3 with -i and -q, followed by WithTerminal.
    - The workflow ends by entering print("Hello from Aspire") at the Python prompt.
  transition: 'Next: Launch a terminal from a resource action.'
---

## Open a resource terminal

Add an interactive process to your app model with WithTerminal(). This example runs Python’s interactive prompt. Install Python on the AppHost machine and ensure python3 is on PATH; use python instead if that’s your installation’s command.

```csharp
var builder = DistributedApplication.CreateBuilder(args);

builder.AddExecutable("repl", "python3", ".", "-i", "-q")
    .WithTerminal();

builder.Build().Run();
```

1. Start your AppHost with aspire run.
2. Open Console logs in the dashboard and select repl.
3. If the log view is displayed, select Settings in the page toolbar, then select Terminal.
4. At the Python prompt, enter print("Hello from Aspire") to see the response.
