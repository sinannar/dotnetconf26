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

## Restructure update (2026-12-08)

The source notes were split and extended, so the earlier evidence list above is superseded by this one.

| File | SHA-256 |
| --- | --- |
| `sources/news/news.md` | `9203dee7a3fa3b00e3bccb71b97f2950e2c2ab4ab9c4f631a759ea3cb595b7eb` |
| `sources/news/dotnet-runtime-news.md` | `8370e52624ee9e1008f75677d334f4eddc39841f019f80340754dd1251b8792c` |
| `sources/news/dotnet-libraries-news.md` | `08203194b7c42866ebaace847090ffa6686ab94127967759c812a52bae38b213` |
| `sources/news/dotnet-sdk-news.md` | `fdd8845e78a03f86cc306b8ae9c016731d2c295561f007c0866d1f3ba08dd873` |
| `sources/news/csharp15-news.md` | `25e4ab51b70678df96165e2777754217a21ddd4852c23df67fb57b383879a19a` |
| `sources/news/aspire-news.md` | `1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50` |

`sources/news/dotnet-news.md` no longer exists. The nine existing .NET 11 runtime pages now cite `dotnet-runtime-news.md` at corrected line ranges.

### Configured presentation order

1. `.NET 11 Runtime` (9 existing pages)
2. `.NET 11 Libraries` (9 new pages, `news/dotnet-11-libraries-*`)
3. `.NET 11 SDK` (12 new pages, `news/dotnet-11-sdk-*`)
4. `C# 15` (1 page, `news/csharp-15-overview`)
5. `Aspire 17` (25 existing pages)

### Gaps and review notes

- The C# 15 source lists feature names only (`csharp15-news.md` L4-L16 have empty descriptions). The slide states only that and says so in its speaker notes; add detail from the linked what's-new page after sourcing it.
- Bullet-only pages previously repeated their reveals in a side panel. The page template now hides the source-bullet panel when a scene has reveals, and those reveals carry the specifics.
- `featured` is limited to the pages used as highlights (about a dozen) instead of every page.
- All 56 published pages were audited: every `sourceRefs` hash and range resolves, and every code block is verbatim from its cited lines. Images are unchanged and their reuse rights remain unverified.
- Status: local build only; nothing deployed or committed.

### Checks run

- `npm run validate:sources -- --check-refs`, `npm run check`, `npm run build`: passed.
- `npm test` and `npm run test:production`: each has one failure (`deck-image-build` and `starter overview and highlights link to real published scenes`) that also fails on the previous commit.
