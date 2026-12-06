# Aspire 17 Updates
Aspire 17.0 puts your resources at the center of a redesigned dashboard, with a resource table home page, a dedicated Terminals page, and graph export to Mermaid. Go AppHosts are in preview, a tray companion keeps running AppHosts within reach, and the Kubernetes deployment packages are stable. Many APIs that previously required an experimental-warning suppression are now stable, too.
This release introduces:
- Upgrade guidance for your CLI and Aspire packages.
- A redesigned dashboard with a resource table home page, a Terminals page, Mermaid export, and first-run telemetry guidance.
- A CLI that adds shell completion, environment-specific secrets, team template, integration, and skill sources, plus a preview tray companion.
- Go AppHosts in preview with templates, debugging, aspire doctor checks, and SDK export.
- A VS Code extension that attaches the debugger to running .NET and Go resources, plus new language model tools for coding agents.
- AppHost updates including optional parameters, browser-origin references, TypeScript Azure Functions, and graduated APIs.
- New Microsoft Entra ID and Azure API Management integrations, plus Azure AI client packages built on the OpenAI SDK.
- Stable Kubernetes deployment with Helm 4, AKS Standard tier and OS SKU selection, and cert-manager External Account Binding.
- Integration updates for Azure Web PubSub, Azure Service Bus, Redis output caching, and Deno.
- Updated default container images, including MongoDB 9.0, PostgreSQL 18.6, and Redis 8.10.
- Breaking-change guidance for project registration, Kubernetes deployment, and removed APIs.

## Upgrade to Aspire 17.0
For general purpose upgrade guidance, see Upgrade Aspire.

### Update the Aspire CLI itself:
```sh
aspire update --self
```
### Update your projects from the repository root:
```sh
aspire update
```

## [Dashboard updates](https://aspire.dev/whats-new/aspire-17/#-dashboard-updates)

### [Resource table home page](https://aspire.dev/whats-new/aspire-17/#resource-table-home-page)
The dashboard opens to a full-width table of every resource. Select a row, All resources, or a tab to drill in. Select the application name in the header to return to the table. Error badges in the resource list now open that resource’s structured logs filtered to errors.
![resource table home page](https://aspire.dev/_astro/dashboard-home-light.D3eGib4x_2aDg3Q.webp)

### [All Resources](https://aspire.dev/whats-new/aspire-17/#all-resources)
Open All resources for a health summary of your whole app: resource states, live request activity, error rate, p95 latency, the slowest endpoints, and the busiest resources. Select View all to open recent errors or failed traces.
![all resources](https://aspire.dev/_astro/dashboard-overview-light.D7ia_ZTM_1bxYai.webp)

### [Resource graph](https://aspire.dev/whats-new/aspire-17/#resource-graph)
Switch to the graph to see how TestShop’s services and infrastructure are connected.
![resource graph](https://aspire.dev/_astro/testshop-dashboard-light.CJcj3oVV_Z1a2CJb.webp)

### [Resource details](https://aspire.dev/whats-new/aspire-17/#resource-details)
Select a resource to bring its health, endpoints, logs, and telemetry into one view. Here, frontend is the store used to browse the catalog and check out.
![resource details](https://aspire.dev/_astro/testshop-resource-light.50hp3m65_Z1V7HIJ.webp)

### [Distributed traces](https://aspire.dev/whats-new/aspire-17/#distributed-traces)
Expand a trace to see the time spent in each service and dependency. This trace follows TestShop’s activity generator through the frontend, catalog service, basket service, PostgreSQL, and Redis.
![distributed traces](https://aspire.dev/_astro/testshop-traces-light.CnNR6VW__ZkXwuh.webp)

### [Metrics](https://aspire.dev/whats-new/aspire-17/#metrics)
Metrics appear as cards with live sparklines. Group instruments by resource, meter, or instrument, and pin the ones you want to return to instead of finding them again in the full instrument list. Collapse the resource list to give the cards more room.
![metrics](https://aspire.dev/_astro/dashboard-metrics-light.H1X1jsMP_Z1DTLaa.webp)

### [Terminals page](https://aspire.dev/whats-new/aspire-17/#terminals-page)
Interactive resource terminals have their own Terminals page instead of sharing Console logs. The selector lists only terminal-capable resources and their replicas, and terminals resize to fit the available space.

Terminal host resources are always hidden from the resource list. To see them, turn on Show hidden resources.

#### [Use interactive terminals in the dashboard](https://aspire.dev/dashboard/terminals/)
The Aspire dashboard can display interactive terminal applications as well as logs. A terminal lets you type into a running process, respond to its prompts, and use a terminal user interface (TUI) without leaving the dashboard.

##### [Open a resource terminal](https://aspire.dev/dashboard/terminals/#open-a-resource-terminal)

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

![interactive terminal](https://aspire.dev/_astro/resource-terminal.7d6i0Szg_Z1VaUs.webp)

##### [Use the terminal dock](https://aspire.dev/dashboard/terminals/#use-the-terminal-dock)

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

![terminal dock](https://aspire.dev/_astro/redis-repl-dock.OdVXcskn_1CLwQQ.webp)

### [Export the resource graph as Mermaid](https://aspire.dev/whats-new/aspire-17/#export-the-resource-graph-as-mermaid)

Share your app’s architecture in a pull request or design doc. Choose Export as Mermaid from the resource graph, or generate the same diagram from the CLI:
```shell
aspire describe --format mermaid
```
The aspire resources alias accepts the same option. Mermaid output can’t be combined with --follow.

## [CLI Updates](https://aspire.dev/whats-new/aspire-17/#%EF%B8%8F-cli-updates)




