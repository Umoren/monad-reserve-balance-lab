export function isValidSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function findBySlug<T extends { slug: string }>(
  entries: T[],
  slug: string
): T | undefined {
  return entries.find((entry) => entry.slug === slug);
}
