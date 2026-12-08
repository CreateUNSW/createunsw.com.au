/** Helpers shared by the page templates. */

const TZ = 'Australia/Sydney';

/** "01 June 2025" (Jekyll's `date: "%d %B %Y"`). */
export function formatDate(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-AU', { day: '2-digit', month: 'long', year: 'numeric', timeZone: TZ }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('day')} ${get('month')} ${get('year')}`;
}

/** "1 June 2025" (Jekyll's `date_to_long_string`). */
export function formatLongDate(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('day')} ${get('month')} ${get('year')}`;
}

/** "$25.00" */
export function formatPrice(price: number | null | undefined): string {
  return `$${Number(price ?? 0).toFixed(2)}`;
}

/**
 * Splits rendered Markdown into the page's row sections. In the Markdown files,
 * a paragraph containing only the word SECTION starts a new section, as before.
 */
export function splitSections(html: string | undefined): string[] {
  if (!html) return [];
  return html
    .split(/<p>\s*SECTION\s*<\/p>|SECTION/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/** Removes HTML tags and collapses whitespace. */
export function stripHtml(html: string | undefined): string {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** First paragraph of rendered Markdown as plain text (Jekyll's `excerpt`), for meta descriptions. */
export function excerpt(html: string | undefined): string | undefined {
  if (!html) return undefined;
  for (const match of html.matchAll(/<p>([\s\S]*?)<\/p>/g)) {
    const text = stripHtml(match[1]);
    if (text && text !== 'SECTION') return text;
  }
  return undefined;
}
