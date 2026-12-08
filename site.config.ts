import type { PresentationConfig } from './src/lib/deck';

interface SiteConfig {
  title: string;
  description: string;
  author: string;
  tagline: string;
  primaryLink: { label: string; href: string };
  sections: readonly { id: string; label: string; href: string }[];
  presentation?: PresentationConfig;
}

export const siteConfig: SiteConfig = {
  title: '.NET Conf recap',
  description: 'A recap of .NET 11 (runtime, libraries and SDK), C# 15 and Aspire 17 updates.',
  author: '.NET Conf',
  tagline: '.NET 11 across runtime, libraries and SDK, plus C# 15 and a resource-centered Aspire 17.',
  primaryLink: {
    label: 'Explore the updates',
    href: '/news/',
  },
  sections: [
    { id: 'docs', label: 'Docs', href: '/docs/' },
    { id: 'news', label: 'News', href: '/news/' },
  ],
  presentation: {
    sections: [
      {
        name: '.NET 11 Runtime',
        items: [
          'news/dotnet-11-runtime-async',
          'news/dotnet-11-live-stack-traces',
          'news/dotnet-11-live-stack-traces-compare',
          'news/dotnet-11-runtime-performance',
          'news/dotnet-11-jit-improvements',
          'news/dotnet-11-jit-numeric-hardware',
          'news/dotnet-11-jit-constant-folding',
          'news/dotnet-11-jit-devirtualization',
          'news/dotnet-11-jit-control-flow',
          'news/dotnet-11-webassembly-browser',
          'news/dotnet-11-webassembly-coreclr',
        ],
      },
      {
        name: '.NET 11 Libraries',
        items: [
          'news/dotnet-11-libraries-process-run-capture',
          'news/dotnet-11-libraries-process-fire-and-forget',
          'news/dotnet-11-libraries-safe-process-handle',
          'news/dotnet-11-libraries-suspended-start',
          'news/dotnet-11-libraries-memory-streams',
          'news/dotnet-11-libraries-text-unicode',
          'news/dotnet-11-libraries-stringbuilder-movechunks',
          'news/dotnet-11-libraries-utf-validation',
          'news/dotnet-11-libraries-json-writer-reuse',
          'news/dotnet-11-libraries-linq-outer-joins',
          'news/dotnet-11-libraries-linq-tuple-joins',
        ],
      },
      {
        name: '.NET 11 SDK',
        items: [
          'news/dotnet-11-sdk-solution-filters',
          'news/dotnet-11-sdk-file-based-include',
          'news/dotnet-11-sdk-file-based-directives',
          'news/dotnet-11-sdk-file-based-aot',
          'news/dotnet-11-sdk-run-environment',
          'news/dotnet-11-sdk-watch',
          'news/dotnet-11-sdk-watch-fixes',
          'news/dotnet-11-sdk-reference',
          'news/dotnet-11-sdk-cli-roundup',
          'news/dotnet-11-sdk-cli-roundup-more',
          'news/dotnet-11-sdk-otel',
          'news/dotnet-11-sdk-nativeaot-cli',
          'news/dotnet-11-sdk-test',
          'news/dotnet-11-sdk-test-output',
          'news/dotnet-11-sdk-mobile-testing',
          'news/dotnet-11-sdk-containers',
        ],
      },
      {
        name: 'C# 15',
        items: [
          'news/csharp-15-overview',
          'news/csharp-15-collection-expression-arguments',
          'news/csharp-15-collection-constructor-arguments',
          'news/csharp-15-collection-builder-arguments',
          'news/csharp-15-union-types',
          'news/csharp-15-union-conversions',
          'news/csharp-15-union-pattern-matching',
          'news/csharp-15-closed-hierarchies',
          'news/csharp-15-closed-rules',
          'news/csharp-15-extension-indexers',
          'news/csharp-15-labeled-break-continue',
        ],
      },
      {
        name: 'Aspire 17',
        items: [
          'news/aspire-17-overview',
          'news/aspire-17-release-developer-experience',
          'news/aspire-17-release-integrations-deployment',
          'news/aspire-17-upgrade',
          'news/aspire-17-dashboard',
          'news/aspire-17-all-resources',
          'news/aspire-17-resource-graph',
          'news/aspire-17-resource-details',
          'news/aspire-17-distributed-traces',
          'news/aspire-17-metrics',
          'news/aspire-17-terminals',
          'news/aspire-17-interactive-terminals',
          'news/aspire-17-interactive-terminal',
          'news/aspire-17-terminal-dock',
          'news/aspire-17-mermaid',
          'news/aspire-17-shell-completion',
          'news/aspire-17-environment-secrets',
          'news/aspire-17-custom-templates',
          'news/aspire-17-custom-integrations',
          'news/aspire-17-custom-skills',
          'news/aspire-17-go-apphost',
          'news/aspire-17-go-apphost-tooling',
          'news/aspire-17-vscode-extension',
          'news/aspire-17-optional-parameters',
          'news/aspire-17-azure-ai',
          'news/aspire-17-entra-id',
          'news/aspire-17-api-management',
          'news/aspire-17-integration-updates',
        ],
      },
      {
        name: 'Resources',
        items: [
          'news/resources-references',
          'news/resources-conference',
        ],
      },
    ],
  },
} as const;
