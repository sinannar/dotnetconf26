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
  description: 'A recap of .NET 11 Runtime Async and Aspire 17 updates.',
  author: '.NET Conf',
  tagline: '.NET 11 runtime-native async and a resource-centered Aspire 17 experience.',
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
        name: '.NET 11',
        items: [
          'news/dotnet-11-runtime-async',
          'news/dotnet-11-live-stack-traces',
          'news/dotnet-11-runtime-performance',
          'news/dotnet-11-jit-improvements',
          'news/dotnet-11-jit-constant-folding',
          'news/dotnet-11-jit-devirtualization',
          'news/dotnet-11-jit-control-flow',
          'news/dotnet-11-webassembly-browser',
          'news/dotnet-11-webassembly-coreclr',
        ],
      },
      {
        name: 'Aspire 17',
        items: [
          'news/aspire-17-overview',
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
          'news/aspire-17-vscode-extension',
          'news/aspire-17-optional-parameters',
          'news/aspire-17-azure-ai',
          'news/aspire-17-entra-id',
          'news/aspire-17-api-management',
          'news/aspire-17-integration-updates',
          'news/aspire-17-upgrade',
        ],
      },
    ],
  },
} as const;
