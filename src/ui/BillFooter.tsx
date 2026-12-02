import { useState } from 'react'
import type { UseBill } from '../state'

type BillFooterProps = Pick<UseBill, 'actions' | 'billVersion'> & {
  empty: boolean
}

type PendingConfirmation = {
  action: 'clear' | 'sample'
  billVersion: number
  opener: HTMLButtonElement
}

export function BillFooter({ actions, billVersion, empty }: BillFooterProps) {
  const [pending, setPending] = useState<PendingConfirmation | null>(null)
  const confirm = pending?.billVersion === billVersion ? pending : null
  if (pending && !confirm) setPending(null)

  const cancelConfirmation = () => {
    if (!confirm) return
    setPending(null)
    const target = confirm.opener.disabled ? document.getElementById('new-person') : confirm.opener
    target?.focus()
  }

  return (
    <footer>
      <p>Good food. No loose ends.</p>
      <div>
        <button
          className="text-button"
          onClick={e => {
            if (empty) actions.loadSample()
            else setPending({ action: 'sample', billVersion, opener: e.currentTarget })
          }}
        >
          Load a sample bill
        </button>
        <button
          className="text-button"
          disabled={empty}
          onClick={e => setPending({ action: 'clear', billVersion, opener: e.currentTarget })}
        >
          Clear bill
        </button>
      </div>
      {confirm && (
        <div
          className="confirm"
          role="group"
          aria-label="Confirm replacing bill"
          onKeyDown={e => {
            if (e.key === 'Escape') cancelConfirmation()
          }}
        >
          <p>
            {confirm.action === 'clear' ? 'Clear this bill and start fresh?' : 'Replace this bill with the sample?'}
          </p>
          <button
            onClick={() => {
              setPending(null)
              if (confirm.action === 'clear') actions.clear(confirm.billVersion)
              else {
                actions.loadSample(confirm.billVersion)
                confirm.opener.focus()
              }
            }}
          >
            Yes, {confirm.action === 'clear' ? 'clear bill' : 'load sample'}
          </button>
          <button autoFocus onClick={cancelConfirmation}>Keep this bill</button>
        </div>
      )}
    </footer>
  )
}
