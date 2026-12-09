---
title: First-class tooling for Go AppHosts
summary: 'Delve debugging, `aspire doctor` checks, SDK export, API search, certificate trust and aspire.dev samples.'
category: Polyglot
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - Go
  - AppHost
  - tooling
sourceRefs:
  - sources/news/aspire-news.md#L187-L195@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
reveals:
  - The starter template includes a Go API, a React frontend, and Redis. Go AppHosts also get first-class tooling.
  - '**Debugging:** Launch and debug `apphost.go` in VS Code through the Go extension’s Delve adapter, and attach the debugger to running Go and .NET resources from the Aspire view.'
  - '**Environment checks:** `aspire doctor` verifies that Go 1.26 or later is installed.'
  - '**SDK and API reference:** Export the generated Go SDK’s API with `aspire sdk export --language go`, and search Go API reference content with `aspire docs api search --language go`.'
  - '**Certificates:** On macOS and Windows, Go resources trust both system roots and development certificates by default, including with Go 1.27.'
  - The generated Go SDK uses idiomatic option structs and propagates child resource errors through `Build`.
  - Throughout aspire.dev, the landing page, AppHost builder, and hosting integration articles show apphost.go samples next to their C# and TypeScript equivalents. The AppHost language selection stays in sync across the page.
speakerNotes:
  talkingPoints:
    - Go gets debugging, environment checks, SDK export and API search alongside the AppHost itself.
    - The aspire.dev samples show apphost.go next to the C# and TypeScript equivalents.
  technicalDetails:
    - aspire doctor expects Go 1.26 or later.
  transition: 'Next: Attach the debugger without restarting.'
---

## Go AppHost tooling

The starter template includes a Go API, a React frontend, and Redis. Go AppHosts also get first-class tooling:
- **Debugging:** Launch and debug `apphost.go` in VS Code through the Go extension’s Delve adapter, and attach the debugger to running Go and .NET resources from the Aspire view.
- **Environment checks:** `aspire doctor` verifies that Go 1.26 or later is installed.
- **SDK and API reference:** Export the generated Go SDK’s API with `aspire sdk export --language go`, and search Go API reference content with `aspire docs api search --language go`.
- **Certificates:** On macOS and Windows, Go resources trust both system roots and development certificates by default, including with Go 1.27.

The generated Go SDK uses idiomatic option structs and propagates child resource errors through `Build`.

Throughout aspire.dev, the landing page, AppHost builder, and hosting integration articles show apphost.go samples next to their C# and TypeScript equivalents. The AppHost language selection stays in sync across the page.
