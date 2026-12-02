import type { PersonId } from './types'

export function activeSharerIds(
  sharedBy: readonly PersonId[],
  currentPersonIds: ReadonlySet<PersonId>,
): PersonId[] {
  const sharers = new Set<PersonId>()
  for (const id of sharedBy) {
    if (currentPersonIds.has(id)) sharers.add(id)
  }
  return [...sharers]
}
