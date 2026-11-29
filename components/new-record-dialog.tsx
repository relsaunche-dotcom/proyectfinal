'use client'

import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { BudgetRecord } from '@/lib/budget'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreate: (record: BudgetRecord) => void
}

const inputClass =
  'h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive'

export function NewRecordDialog({ open, onOpenChange, onCreate }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [validationError, setValidationError] = useState<string | null>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function handleSubmit(submitEvent: React.FormEvent<HTMLFormElement>) {
    submitEvent.preventDefault()
    const recordForm = submitEvent.currentTarget
    const recordFormData = new FormData(recordForm)
    const departmentName = String(recordFormData.get('department') ?? '').trim().slice(0, 60)
    const allocatedValue = recordFormData.get('allocated')
    const executedValue = recordFormData.get('executed')

    if (!departmentName) return setValidationError('Ingresa el nombre del departamento.')
    if (typeof allocatedValue !== 'string' || !allocatedValue.trim()) {
      return setValidationError('Ingresa el presupuesto asignado.')
    }
    if (typeof executedValue !== 'string' || !executedValue.trim()) {
      return setValidationError('Ingresa el monto ejecutado.')
    }

    const allocatedBudget = Number(allocatedValue)
    const executedAmount = Number(executedValue)

    if (!Number.isFinite(allocatedBudget) || allocatedBudget <= 0) {
      return setValidationError('El presupuesto asignado debe ser un número válido mayor a 0.')
    }
    if (!Number.isFinite(executedAmount) || executedAmount < 0) {
      return setValidationError('El monto ejecutado debe ser un número válido y no puede ser negativo.')
    }

    onCreate({ id: crypto.randomUUID(), department: departmentName, allocated: allocatedBudget, executed: executedAmount })
    recordForm.reset()
    setValidationError(null)
    onOpenChange(false)
  }

  return (
    <dialog
      ref={ref}
      onClose={() => {
        setValidationError(null)
        onOpenChange(false)
      }}
      aria-labelledby="new-record-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="new-record-title" className="text-lg font-semibold">
              Nuevo Registro Financiero
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">Agrega un departamento al control presupuestario.</p>
          </div>
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Cerrar" onClick={() => onOpenChange(false)}>
            <X aria-hidden="true" />
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="department" className="text-sm font-medium">
            Departamento
          </label>
          <input id="department" name="department" maxLength={60} required placeholder="Ej. Compras" className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="allocated" className="text-sm font-medium">
              Presupuesto asignado (USD)
            </label>
            <input id="allocated" name="allocated" type="number" min={1} step="100" inputMode="decimal" required placeholder="150000" className={inputClass} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="executed" className="text-sm font-medium">
              Ejecutado (USD)
            </label>
            <input id="executed" name="executed" type="number" min={0} step="100" inputMode="decimal" required placeholder="142000" className={inputClass} />
          </div>
        </div>

        {validationError && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {validationError}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" size="lg" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Guardar registro
          </Button>
        </div>
      </form>
    </dialog>
  )
}
