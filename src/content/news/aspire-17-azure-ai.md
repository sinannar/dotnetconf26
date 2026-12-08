---
title: Use standard OpenAI and Foundry clients
summary: New Aspire Azure AI packages register OpenAI SDK and AI Project clients for Azure OpenAI and Foundry.
category: Integrations
published: 2026-12-06
draft: false
featured: false
tags:
  - Aspire 17
  - Azure AI
  - OpenAI
  - Foundry
sourceRefs:
  - sources/news/aspire-news.md#L213-L219@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
links:
  - label: What's new in Aspire 17
    url: https://aspire.dev/whats-new/aspire-17/
  - label: Azure AI Client Packages
    url: https://aspire.dev/whats-new/aspire-17/#azure-ai-client-packages
reveals:
  - Two new client integrations replace `Aspire.Azure.AI.OpenAI` and `Aspire.Azure.AI.Inference`, which are discontinued.
  - '`Aspire.Azure.AI.Extensions.OpenAI` registers an `OpenAIClient` from the standard OpenAI SDK. Use `AddAzureOpenAIClient` for Azure OpenAI and Foundry model deployments, or `AddAzureProjectOpenAIClient` to call a Foundry project, including its agents.'
  - '`Aspire.Azure.AI.Projects` registers an `AIProjectClient` with `AddAzureAIProjectClient` for managing a Foundry project.'
speakerNotes:
  talkingPoints:
    - Two new client packages replace the discontinued OpenAI and Inference integrations.
    - The OpenAI integration now aligns with the standard OpenAI client type.
  technicalDetails:
    - Aspire.Azure.AI.Extensions.OpenAI registers OpenAIClient.
    - Aspire.Azure.AI.Projects registers AIProjectClient.
  transition: 'Next: Model Entra ID registrations in the AppHost.'
---

## Azure AI client packages

Two new client integrations replace `Aspire.Azure.AI.OpenAI` and `Aspire.Azure.AI.Inference`, which are discontinued:
- `Aspire.Azure.AI.Extensions.OpenAI` registers an `OpenAIClient` from the standard OpenAI SDK. Use `AddAzureOpenAIClient` for Azure OpenAI and Foundry model deployments, or `AddAzureProjectOpenAIClient` to call a Foundry project, including its agents.
- `Aspire.Azure.AI.Projects` registers an `AIProjectClient` with `AddAzureAIProjectClient` for managing a Foundry project.
```csharp
builder.AddAzureOpenAIClient(connectionName: "chat");
```
