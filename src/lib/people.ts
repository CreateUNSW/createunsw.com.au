import { getCollection } from 'astro:content';

const byIndex = (a: { data: { index?: number | null } }, b: { data: { index?: number | null } }) =>
  (a.data.index ?? Infinity) - (b.data.index ?? Infinity);

/** People whose `status` is the given value, e.g. current_executive, founder, past_executive. */
export async function peopleWithStatus(status: string) {
  return (await getCollection('people')).filter((p) => p.data.status.includes(status));
}

/** Current executives, by `index`. */
export async function currentExecutives() {
  return (await peopleWithStatus('current_executive')).sort(byIndex);
}

/** Founders, by `index`. */
export async function founders() {
  return (await peopleWithStatus('founder')).sort(byIndex);
}

/**
 * Past executives, newest `year` first. Within a year, file names in reverse
 * alphabetical order (e.g. SmayanGupta.md before ArkanshMaheshwari.md), which
 * is the order the old Jekyll site showed them in.
 */
export async function pastExecutives() {
  const byFileNameDesc = (a: { id: string }, b: { id: string }) => (a.id < b.id ? 1 : a.id > b.id ? -1 : 0);
  return (await peopleWithStatus('past_executive')).sort(
    (a, b) => Number(b.data.year ?? 0) - Number(a.data.year ?? 0) || byFileNameDesc(a, b),
  );
}
