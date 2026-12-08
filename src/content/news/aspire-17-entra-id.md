---
title: Model Entra ID registrations in the AppHost
summary: The preview Entra ID integration creates or references app registrations and wires their settings into dependent resources.
category: Integrations
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, Entra ID, identity, preview]
sourceRefs:
  - sources/news/aspire-news.md#L221-L234@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - Model API and web app registrations together.
  - Reference registrations to pass settings to resources.
  - Configure redirect URIs from the web resource endpoints.
speakerNotes:
  talkingPoints:
    - Aspire can create a registration and service principal or reference an existing one.
    - Resource references inject the registration settings as environment variables.
  technicalDetails:
    - The supplied example connects separate API and web app registrations.
    - This integration is identified as preview.
  transition: Identity registration flows into deploy-time API Management configuration.
---

## Model API and web registrations

```csharp
var entraApi = builder.AddEntraIdApplication("entra-api");
var entraWeb = builder.AddEntraIdApplication("entra-web");

builder.AddDotnetProject("api", "../Api/Api.csproj")
    .WithReference(entraApi);
var web = builder.AddDotnetProject("web", "../Web/Web.csproj")
    .WithReference(entraWeb);
```
