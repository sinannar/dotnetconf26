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

### [Shell Completion](https://aspire.dev/whats-new/aspire-17/#shell-completion)
Complete Aspire commands and options in Bash, Fish, PowerShell, and Zsh. Generate a completion script with aspire completions script, specifying `bash`, `fish`, `pwsh`, or `zsh` when you want to select the shell explicitly.

For example, generate and load a Bash completion script for your current shell session:
```shell
aspire completions script bash > aspire-completion.bash
source ./aspire-completion.bash
```

### [Environment Spesific Secrets](https://aspire.dev/whats-new/aspire-17/#environment-specific-secrets)
Keep deployment secrets separate by using `--environment` or `-e` with the aspire secret commands.

Run the secret commands from your AppHost directory. You can set a secret without putting its value in the command line: omit the value to enter it at a masked interactive prompt, or use `--envvar` to read an environment variable:
```shell
aspire secret set Parameters:database-password --environment production --envvar DATABASE_PASSWORD
```

Set `DATABASE_PASSWORD` in your environment before running this command. Non-interactive calls must supply a value or `--envvar`; they don’t open an input prompt.

### [Custom Templates](https://aspire.dev/whats-new/aspire-17/#custom-templates)
Try templates directly from a Git repository without registering a source. For example, browse the Azure-focused templates in [Azure/aspire-templates](https://github.com/Azure/aspire-templates):
```shell
aspire new --template-repository https://github.com/Azure/aspire-templates
```

Fork the repository and customize a template for your team. Push your changes to a branch, then use `--template-repository-ref` to test it before merging:
```shell
aspire new --template-repository https://github.com/example-org/aspire-templates \
--template-repository-ref custom-starter
```

When you want to reuse a source, add a persistent reference in your global Aspire settings:
```shell
aspire template source add azure --repository https://github.com/Azure/aspire-templates
aspire new
```

### [Custom Integrations](https://aspire.dev/whats-new/aspire-17/#custom-integrations)
Make your hosting integrations discoverable from a NuGet server. Add an `integrationSources` entry to `aspire.config.json`; optional package patterns limit which packages the source offers:
```json
{
  "integrationSources": {
    "team": {
      "source": "https://nuget.example.com/v3/index.json",
      "patterns": ["Team.Hosting.*"]
    }
  }
}
```
Replace the illustrative feed URL with your NuGet server’s service index and publish your `Team.Hosting.*` packages there. Matching integrations appear in discovery and the `aspire add` picker. The built-in source remains enabled unless you set `integrationSources.default.enabled` to `false`.

### [Custom Skills](https://aspire.dev/whats-new/aspire-17/#custom-skills)
Configure your team’s agent plugins through `skillSources` in `aspire.config.json`. For example, point GitHub Copilot or Claude Code at your team’s marketplace and select its plugin:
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
Replace the repository, marketplace, and plugin names with your own. Run `aspire agent init --skills aspire` from your project to apply the enabled sources to your selected agents. OpenCode uses skill catalog URLs instead of marketplace plugins.

## [Go AppHost Support](https://aspire.dev/whats-new/aspire-17/#-go-apphost-support)
Go AppHosts are in preview. You no longer need the `experimentalPolyglotGo` feature flag, and Go templates appear in `aspire new`, but Go AppHost support is not yet generally available. Create a Go AppHost with `aspire new`, using the `aspire-go-empty` or `aspire-go-starter` template, or add one to an existing app:
```shell
aspire init --language go
```

The starter template includes a Go API, a React frontend, and Redis. Go AppHosts also get first-class tooling:
- <strong>Debugging:</strong> Launch and debug `apphost.go` in VS Code through the Go extension’s Delve adapter, and attach the debugger to running Go and .NET resources from the Aspire view.
- <strong>Environment checks:</strong> `aspire doctor` verifies that Go 1.26 or later is installed.
- <strong>SDK and API reference:</strong> Export the generated Go SDK’s API with `aspire sdk export --language go`, and search Go API reference content with `aspire docs api search --language go`.
- <strong>Certificates:</strong> On macOS and Windows, Go resources trust both system roots and development certificates by default, including with Go 1.27.

The generated Go SDK uses idiomatic option structs and propagates child resource errors through `Build`.

Throughout aspire.dev, the landing page, AppHost builder, and hosting integration articles show apphost.go samples next to their C# and TypeScript equivalents. The AppHost language selection stays in sync across the page.

## [VS Code Extension](https://aspire.dev/whats-new/aspire-17/#-visual-studio-code-extension)
The Aspire extension for VS Code can attach a debugger to resources that are already running, and it gives coding agents new tools to inspect your app:
- <strong>Attach debugger:</strong> Right-click a running .NET project or Go resource in the Aspire view and select <strong>Attach debugger</strong>. Attach works for resources started with <strong>Run Without Debugging</strong> or `aspire start`, and it doesn’t restart the resource. Agents can request the same action with the `aspire_resource_debug` language model tool. This feature requires extension v1.25.0 or later, and Go resources also require Aspire 17.0 hosting.
- <strong>Editor-assistance tools:</strong> Six new language model tools let agents check debug session status, list the AppHosts that VS Code runs, explain the latest launch failure, and check whether Hot Reload applies to a resource. Agents can also open the dashboard and the Aspire output channel. These tools require extension v1.24.0 or later.
- <strong>Safe results:</strong> The tools return summarized state instead of raw logs, compiler output, environment variables, or dashboard login URLs.

## [Optional Parameters](https://aspire.dev/whats-new/aspire-17/#optional-parameters)
Not every parameter needs a value in every environment. Mark a parameter as optional, and Aspire stops prompting for it during `aspire run` and no longer fails publishing when it’s unset. An unset optional parameter resolves to `null`, so consumers can fall back to their own defaults.
```csharp
var messagePrefix = builder.AddParameter("message-prefix")
    .AsOptional();
```
Call `AsRequired` to make a parameter required again. In code, `ParameterResource.TryGetCurrentValue` reads a value without prompting, and `SetValueAsync` sets or clears one. The legacy manifest publisher doesn’t support optional parameters.

## [New Integrations](https://aspire.dev/whats-new/aspire-17/#-new-integrations)

### [Azure AI Client Packages](https://aspire.dev/whats-new/aspire-17/#azure-ai-client-packages)
Two new client integrations replace `Aspire.Azure.AI.OpenAI` and `Aspire.Azure.AI.Inference`, which are discontinued:
- `Aspire.Azure.AI.Extensions.OpenAI` registers an `OpenAIClient` from the standard OpenAI SDK. Use `AddAzureOpenAIClient` for Azure OpenAI and Foundry model deployments, or `AddAzureProjectOpenAIClient` to call a Foundry project, including its agents.
- `Aspire.Azure.AI.Projects` registers an `AIProjectClient` with `AddAzureAIProjectClient` for managing a Foundry project.
```csharp
builder.AddAzureOpenAIClient(connectionName: "chat");
```

### [Microsoft Entra ID integration (preview)](https://aspire.dev/integrations/security/microsoft-entra-id/)
The Microsoft Entra ID hosting integration models Microsoft Entra ID application registrations in your AppHost. Aspire can create a registration and its service principal, or you can reference a registration that already exists. Either way, the integration passes the registration’s settings to the resources that reference it as environment variables.

```csharp
var builder = DistributedApplication.CreateBuilder(args);
var entraApi = builder.AddEntraIdApplication("entra-api");
var entraWeb = builder.AddEntraIdApplication("entra-web");
builder.AddDotnetProject("api", "../Api/Api.csproj")
    .WithReference(entraApi);
var web = builder.AddDotnetProject("web", "../Web/Web.csproj")
    .WithReference(entraWeb);
entraWeb.WithRedirectUris(web.GetEndpoint("https"), "/signin-oidc", "/signout-callback-oidc");
builder.Build().Run();
```

### [Azure API Management (prerelease)](https://aspire.dev/integrations/cloud/azure/azure-api-management/azure-api-management-get-started/)
APIM is a deploy-only resource. Aspire omits it during aspire run and provisions it when you run aspire deploy, along with the APIs, backends, policies, and other resources that you declare beneath it. You don’t need an execution-mode guard in your AppHost.

```csharp
var builder = DistributedApplication.CreateBuilder(args);
var environment = builder.AddAzureContainerAppEnvironment("env");
var catalog = builder.AddDotnetProject("catalog", "../Catalog/Catalog.csproj")
    .WithComputeEnvironment(environment)
    .WithExternalHttpEndpoints();
var apim = builder.AddAzureApiManagement("apim", new()
{
    PublisherEmail = "api-owners@example.com",
    PublisherName = "Contoso APIs",
});
apim.AddApi(
    "catalog-api",
    catalog,
    path: "catalog",
    subscriptionRequired: false);
builder.Build().Run();
```

### More Integration Updates
- Run Azure Web PubSub locally with its emulator using `RunAsEmulator`. Thanks to `@vicancy` for the emulator integration.
- Reuse a SQL Server resource for the [Azure Service Bus emulator](https://aspire.dev/integrations/cloud/azure/azure-service-bus/azure-service-bus-host/#add-azure-service-bus-emulator-resource) instead of creating a separate instance. Thanks to @thomhurst for SQL Server reuse.
- Use [Deno hosting APIs](https://aspire.dev/integrations/frameworks/deno/deno-host/), which are stable and no longer report `ASPIREDENO001`.
- Read `Uri` and `HubName` [connection properties](https://aspire.dev/integrations/cloud/azure/azure-web-pubsub/azure-web-pubsub-host/#connection-properties) from Azure Web PubSub hub references. Thanks to `@austinaviv` for hub connection properties.
- Use `UseOutputCache` with the [Redis output cache integration](https://aspire.dev/integrations/caching/redis-output/redis-output-connect/#register-the-output-cache-store), which now registers the core output caching services. Thanks to @curllog for this fix.
- Launch the [SQL Server dashboard REPL](https://aspire.dev/integrations/databases/sql-server/sql-server-host/#open-an-interactive-repl) from Windows checkouts, and select the `sqlcmd` client with `WithRepl(options => options.Command = SqlServerReplCommand.Version17)` for older images.
