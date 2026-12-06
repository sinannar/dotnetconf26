# .NET Conf recap readiness handoff

- **Outline:** `dotnet-conf-recap-outline-v1`
- **Status:** Approved for the local public build and validated
- **Build result:** Passed

## Verified evidence

- `sources/news/news.md`
  - SHA-256: `e0b33d344161139733ef50f4dbb32cba12393a71f0a57c21c479c832624116d4`
- `sources/news/dotnet-news.md`
  - SHA-256: `a59beda1a07e634ebd409f314be7a404f563fa3d0d34f1bdd1644cc12f91d614`
- `sources/news/aspire-news.md`
  - SHA-256: `1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50`

Factual presentation copy comes only from the authorized local source files. Official Aspire pages were used only to verify image source URLs and permission metadata.

## Brand assets

- `.NET` icon copied from the official `.NET` site asset: `https://dotnet.microsoft.com/blob-assets/images/dotnet-icons/square.png`
- Aspire icon copied from the official Aspire site favicon: `https://aspire.dev/favicon.svg`
- Both assets are stored locally under `public/brands/` and used only as decorative brand marks.

## Configured presentation order

1. `.NET 11`
   - `news/dotnet-11-runtime-async`
   - `news/dotnet-11-live-stack-traces`
   - `news/dotnet-11-runtime-performance`
   - `news/dotnet-11-jit-improvements`
   - `news/dotnet-11-jit-constant-folding`
   - `news/dotnet-11-jit-devirtualization`
   - `news/dotnet-11-jit-control-flow`
   - `news/dotnet-11-webassembly-browser`
   - `news/dotnet-11-webassembly-coreclr`
2. `Aspire 17`
   - `news/aspire-17-overview`
   - `news/aspire-17-dashboard`
   - `news/aspire-17-all-resources`
   - `news/aspire-17-resource-graph`
   - `news/aspire-17-resource-details`
   - `news/aspire-17-distributed-traces`
   - `news/aspire-17-metrics`
   - `news/aspire-17-terminals`
   - `news/aspire-17-interactive-terminals`
   - `news/aspire-17-interactive-terminal`
   - `news/aspire-17-terminal-dock`
   - `news/aspire-17-mermaid`
   - `news/aspire-17-shell-completion`
   - `news/aspire-17-environment-secrets`
   - `news/aspire-17-custom-templates`
   - `news/aspire-17-custom-integrations`
   - `news/aspire-17-custom-skills`
   - `news/aspire-17-go-apphost`
   - `news/aspire-17-vscode-extension`
   - `news/aspire-17-optional-parameters`
   - `news/aspire-17-azure-ai`
   - `news/aspire-17-entra-id`
   - `news/aspire-17-api-management`
   - `news/aspire-17-integration-updates`
   - `news/aspire-17-upgrade`

## Draft state

All 34 new factual news entries use `draft: false` after the requester asked for them to appear in the site. The four original placeholder entries remain drafted out:

- `docs/getting-started`
- `docs/shape-the-story`
- `docs/make-it-yours`
- `news/template-workflow`

## Validation

- `npm run validate:sources -- --check-refs` - passed
- `npm run validate` - passed
- `npm run check` - passed with 0 errors, warnings, or hints
- `npm run build` - passed; 40 static pages generated

## Publication scope

The 34 recap entries are enabled for the local public build. The final Aspire chapter now covers all 264 source lines: dashboard, terminals, Mermaid, CLI sources, Go AppHost, VS Code tooling, optional parameters, AI/identity/API Management integrations, and the remaining integration updates. Eight Aspire screenshots are stored locally with Aspire project attribution, chapter-specific source URLs, and the published Aspire MIT license URL. Open-resource-terminal and terminal-dock each use one source-shaped scene with four in-place steps: description, commands, actions, then screenshot. .NET and Aspire use official icon assets over an Azure-blue theme with cyan telemetry rain and reduced-motion support. No deployment was authorized or performed.
