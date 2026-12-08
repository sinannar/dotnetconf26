export type SectionBrand = 'dotnet' | 'aspire';

/** Map a presentation section name to the brand that themes its scenes. */
export function sectionBrand(name: string): SectionBrand | undefined {
  const section = name.trim();
  if (/^aspire\b/i.test(section)) return 'aspire';
  if (/^(\.net|c#)/i.test(section)) return 'dotnet';
  return undefined;
}

export const brandLogo: Record<SectionBrand, string> = {
  dotnet: '/brands/dotnet-logo.png',
  aspire: '/brands/aspire-logo.svg',
};
