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

## Dashboard updates

### Resource table home page
The dashboard opens to a full-width table of every resource. Select a row, All resources, or a tab to drill in. Select the application name in the header to return to the table. Error badges in the resource list now open that resource’s structured logs filtered to errors.
![resource table home page](https://aspire.dev/_astro/dashboard-home-light.D3eGib4x_2aDg3Q.webp)

### All Resources
Open All resources for a health summary of your whole app: resource states, live request activity, error rate, p95 latency, the slowest endpoints, and the busiest resources. Select View all to open recent errors or failed traces.
![all resources](https://aspire.dev/_astro/dashboard-overview-light.D7ia_ZTM_1bxYai.webp)
