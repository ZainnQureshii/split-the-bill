import type { Bill } from './types'

export function billSubtotalCents(items: Bill['items']): number {
  return items.reduce((sum, item) => sum + item.amountCents, 0)
}

export function billTotals({ items, taxCents, tipCents }: Bill) {
  const subtotalCents = billSubtotalCents(items)
  return { subtotalCents, totalCents: subtotalCents + taxCents + tipCents }
}
