/** Type declarations for the pinned, unmodified Explain-Core JavaScript module. */
export type Locale = 'fr' | 'en';
export type Theme = 'system' | 'light' | 'dark';
export type Space = 'game' | 'learn' | 'practice' | 'tools' | 'explore';
export const SPACES: readonly Space[];
export const LABELS: Readonly<Record<Space, Readonly<Record<Locale, string>>>>;
export const PREFS: Readonly<{language: 'pharmacometrie-language'; theme: 'pk-theme'}>;
export function resolveLanguage(options?: {search?: string; stored?: string | null; legacy?: string | null}): Locale;
export function resolveTheme(value: unknown): Theme;
export function languageHref(href: string, lang: Locale, options?: {origin?: string; explicit?: boolean}): string;
export function validateManifest(manifest: unknown): string[];
export function validateEvidence(record: unknown): string[];
