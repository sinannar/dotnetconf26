---
title: Model Entra ID registrations in the AppHost
summary: The preview Entra ID integration creates or references app registrations and wires their settings into dependent resources.
category: Integrations
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - Entra ID
  - identity
  - preview
sourceRefs:
  - sources/news/aspire-news.md#L221-L234@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Microsoft Entra ID integration (preview)
    url: https://aspire.dev/integrations/security/microsoft-entra-id/
reveals:
  - The Microsoft Entra ID hosting integration models Microsoft Entra ID application registrations in your AppHost.
  - Aspire can create a registration and its service principal, or you can reference a registration that already exists.
  - Either way, the integration passes the registration’s settings to the resources that reference it as environment variables.
speakerNotes:
  talkingPoints:
    - Aspire can create a registration and service principal or reference an existing one.
    - Resource references inject the registration settings as environment variables.
  technicalDetails:
    - The example connects separate API and web app registrations and sets the web app’s redirect URIs.
    - This integration is identified as preview.
  transition: 'Next: Model API Management as a deploy resource.'
---

## Microsoft Entra ID integration (preview)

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
