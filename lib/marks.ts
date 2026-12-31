import type { BrandId } from "@/lib/content";

export const MARK_GLYPHS: Record<BrandId, string> = {
  signal: `
    <path d="M30 26 V74 M30 26 H47 M30 74 H47" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
    <path d="M70 26 V74 M70 26 H53 M70 74 H53" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
    <rect x="43" y="43" width="14" height="14" rx="2" fill="currentColor"/>
  `,
  vermilion: `
    <path d="M30 26 L66 26 L46 74 L30 74 Z" fill="currentColor"/>
    <rect x="58" y="26" width="12" height="48" rx="2" fill="currentColor"/>
  `,
  apricot: `
    <path d="M10.83 69.35 A36.99 35.56 0 1 1 75.52 36.54 L75.52 46.16 L68.86 39.40 A29.74 28.20 0 1 0 16.25 64.36 Z" fill="currentColor"/>
    <path d="M55.35 35.53 L97.13 76.42 L87.12 76.42 L55.35 45.32 L41.83 58.43 L71.63 87.47 L61.66 87.47 L36.84 63.37 L11.99 87.47 L2.40 87.47 Z" fill="currentColor"/>
    <circle cx="83.01" cy="19.32" r="5.38" fill="currentColor"/>
  `,
};

export const MARK_VIEWBOX = "0 0 100 100";
