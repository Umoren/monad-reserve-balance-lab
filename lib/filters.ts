export function byStatus<T extends { status: string }>(
  entries: T[],
  status: T["status"]
): T[] {
  return entries.filter((entry) => entry.status === status);
}
