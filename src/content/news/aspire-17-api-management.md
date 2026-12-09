---
title: Model API Management as a deploy resource
summary: 'APIM provisions only during `aspire deploy`, along with the APIs, backends, policies, and compute environment declared beneath it.'
category: Integrations
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - API Management
  - Azure
sourceRefs:
  - sources/news/aspire-news.md#L236-L256@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Azure API Management (prerelease)
    url: https://aspire.dev/integrations/cloud/azure/azure-api-management/azure-api-management-get-started/
reveals:
  - APIM is a deploy-only resource.
  - Aspire omits it during aspire run and provisions it when you run aspire deploy, along with the APIs, backends, policies, and other resources that you declare beneath it.
  - You don’t need an execution-mode guard in your AppHost.
speakerNotes:
  talkingPoints:
    - API Management is a deploy-only resource, so local run remains unchanged.
    - The AppHost declares the environment, backend project, APIM resource, and API relation.
  technicalDetails:
    - The example adds a catalog project to an Azure Container Apps environment and exposes it through APIM.
    - AddApi assigns the path and subscription requirement.
  transition: 'Next: Focused integration improvements.'
---

## Azure API Management (prerelease)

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
