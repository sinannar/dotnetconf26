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
| `sources/news/csharp15-news.md` | `007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84` |
| `sources/news/aspire-news.md` | `1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50` |

`sources/news/dotnet-news.md` no longer exists. `dotnet-runtime-news.md` L182-L308 repeats `dotnet-sdk-news.md` line for line (verified), so SDK items cite the SDK file only.

### Coverage pass (2026-12-08, second)

Every source section is now presented in source order with its own slide, and the slide text is taken from the source lines rather than paraphrased:

- Each page's `sourceRefs` cites the exact line ranges it presents. The strict audit confirms every reference hash and range resolves, and every fenced code block is verbatim from its cited lines.
- Slide reveals, titles and code now carry the source wording, including identifiers, flags, versions and thanks to contributors. The remaining audit hits are link-only headings, the duplicated SDK tail and a stray `use` typo inside backticks at `dotnet-sdk-news.md` L80.
- Previously dropped detail was added: the Aspire release overview (tray companion, Kubernetes, default images, breaking changes), the full Go AppHost tooling list, SVE2/AVX-VNNI/BigMul and other JIT items, the `dotnet watch` fixes, `dotnet test` output and cancellation, CLI roundups, OpenTelemetry, C# 15 feature names, and the references and conference links from `news.md`.
- The invented publication date (2026-12-06 shared by all pages) is no longer shown on slides or news pages. It remains only as required frontmatter.
- Eight Aspire screenshots are unchanged; reuse rights remain unverified.

### Configured presentation order

1. `.NET 11 Runtime` (11 pages)
2. `.NET 11 Libraries` (11)
3. `.NET 11 SDK` (16)
4. `C# 15` (11)
5. `Aspire 17` (28)
6. `Resources` (2, from `news.md` references and conference links)

### Gaps and review notes

- `csharp15-news.md` now has content for five features: collection expression arguments, union types, closed hierarchies, extension indexers and labeled break and continue. It still lists no content for "Non-virtual static interface members on older runtimes" or "Memory safety" (those headings were removed from the source), so the slides do not cover them. The overview slide still notes that memory safety needs `LangVersion` preview.
- The blog link in `news.md` points at page 2 of the .NET blog listing and `news.md` links `csharp15.md`, which does not exist (the file is `csharp15-news.md`). Both are recorded as in the source.
- All speaker notes are public. Pages whose notes are not source-specific carry only statements from the source.
- Status: local build only; nothing deployed.

### Checks run

- `npm run validate:sources -- --check-refs`, `npm run check`, `npm run build`: passed.
- `npm test` (47) and `npm run test:production` (7): all pass. Two stale test assumptions were fixed: the fixture now publishes its own drafts and replaces the real presentation block.

### C# 15 update (2026-12-09)

`csharp15-news.md` grew from 16 to 181 lines. Its content is now presented on 11 slides (overview, collection expression arguments, constructor arguments, collection builder arguments, union types, union conversions, union pattern matching, closed hierarchies, closed rules, extension indexers, labeled break and continue). The previous placeholder slide listing feature names was removed. An audit confirmed all 13 source code blocks and all 16 prose lines appear on the slides. The presentation now has 82 scenes. `npm run check`, `npm run build`, `npm test` (47) and `npm run test:production` (7) pass.
