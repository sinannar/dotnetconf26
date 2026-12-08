---
title: Use standard OpenAI and Foundry clients
summary: New Aspire Azure AI packages register OpenAI SDK and AI Project clients for Azure OpenAI and Foundry.
category: Integrations
published: 2026-12-06
draft: false
featured: false
tags: [Aspire 17, Azure AI, OpenAI, Foundry]
sourceRefs:
  - sources/news/aspire-news.md#L213-L219@sha256:1e8dbecf2fb7d43e7129e03dbf163924b5094fbf2a2f4ea71a80647bbc873e50
reveals:
  - AddAzureOpenAIClient uses the standard OpenAI SDK.
  - AddAzureProjectOpenAIClient targets a Foundry project and its agents.
  - AddAzureAIProjectClient manages a Foundry project.
speakerNotes:
  talkingPoints:
    - Two new client packages replace the discontinued OpenAI and Inference integrations.
    - The OpenAI integration now aligns with the standard OpenAI client type.
  technicalDetails:
    - Aspire.Azure.AI.Extensions.OpenAI registers OpenAIClient.
    - Aspire.Azure.AI.Projects registers AIProjectClient.
  transition: AI clients are joined by identity modeling for Microsoft Entra ID.
---

## Register an Azure OpenAI client

```csharp
builder.AddAzureOpenAIClient(connectionName: "chat");
```
