'use client'

import { useMemo, useState } from 'react'
import { ArrowDownUp, CircleAlert, CircleCheck, CircleMinus, Plus, Search, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NewRecordDialog } from '@/components/new-record-dialog'
import { cn } from '@/lib/utils'
import {
  type BudgetRecord,
  type BudgetStatus,
  type BudgetStatusFilter,
  type BudgetSort,
  type BudgetTotals,
  calculateBudgetTotals,
  countBudgetStatuses,
  deviation,
  filterAndSortBudgetRecords,
  formatCurrency,
  formatPercent,
  initialRecords,
  statusOf,
  TOLERANCE,
} from '@/lib/budget'

const budgetStatusFilters: BudgetStatusFilter[] = ['Todos', 'En rango', 'Sobregiro', 'Subejecutado']

const statusStyles: Record<BudgetStatus, { className: string; icon: typeof CircleCheck }> = {
  'En rango': { className: 'bg-success/12 text-success ring-success/25', icon: CircleCheck },
  Sobregiro: { className: 'bg-destructive/10 text-destructive ring-destructive/25', icon: CircleAlert },
  Subejecutado: { className: 'bg-warning/15 text-warning-foreground dark:text-warning ring-warning/30', icon: CircleMinus },
}

type BudgetIndicatorsProps = {
  recordCount: number
  totals: BudgetTotals
}

// Presenta los indicadores agregados sin conocer cómo se calculan.
function BudgetIndicators({ recordCount, totals }: BudgetIndicatorsProps) {
  const executionRate = totals.allocated ? (totals.executed / totals.allocated) * 100 : 0
  const indicators = [
    { label: 'Presupuesto asignado', value: formatCurrency(totals.allocated), hint: `${recordCount} departamentos` },
    { label: 'Total ejecutado', value: formatCurrency(totals.executed), hint: `${executionRate.toFixed(1)}% de ejecución` },
    {
      label: 'Saldo disponible',
      value: formatCurrency(totals.available),
      hint: totals.available >= 0 ? 'Margen positivo' : 'Déficit acumulado',
      tone: totals.available >= 0 ? 'text-success' : 'text-destructive',
    },
    {
      label: 'Alertas activas',
      value: String(totals.alertCount),
      hint: `Desviación global ${formatPercent(totals.deviation)}`,
      tone: totals.alertCount ? 'text-destructive' : 'text-success',
    },
  ]

  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {indicators.map((metric) => (
        <li
          key={metric.label}
          className="rounded-xl border border-border/70 bg-card/70 p-5 shadow-sm shadow-primary/5 backdrop-blur-md transition-shadow hover:shadow-md"
        >
          <p className="text-sm text-muted-foreground">{metric.label}</p>
          <p className={cn('mt-2 text-2xl font-semibold tabular-nums', metric.tone)}>{metric.value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{metric.hint}</p>
        </li>
      ))}
    </ul>
  )
}

type FilterControlsProps = {
  statusFilter: BudgetStatusFilter
  statusCounts: Record<BudgetStatusFilter, number>
  searchQuery: string
  onStatusChange: (filter: BudgetStatusFilter) => void
  onSearchChange: (query: string) => void
}

// Encapsula los controles de búsqueda y filtrado del listado.
function BudgetFilterControls({
  statusFilter,
  statusCounts,
  searchQuery,
  onStatusChange,
  onSearchChange,
}: FilterControlsProps) {
  return (
    <div className="flex flex-col gap-3 border-b p-4 lg:flex-row lg:items-center lg:justify-between">
      <div role="group" aria-label="Filtrar por estado" className="flex flex-wrap gap-2">
        {budgetStatusFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={statusFilter === filter}
            onClick={() => onStatusChange(filter)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
              statusFilter === filter
                ? 'border-primary bg-primary text-primary-foreground'
                : 'bg-background text-muted-foreground hover:text-foreground',
            )}
          >
            {filter}
            <span className={cn('rounded-full px-1.5 text-xs tabular-nums', statusFilter === filter ? 'bg-primary-foreground/20' : 'bg-muted')}>
              {statusCounts[filter]}
            </span>
          </button>
        ))}
      </div>
      <div className="relative w-full lg:w-72">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <label htmlFor="dept-search" className="sr-only">Buscar departamento</label>
        <input
          id="dept-search"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar departamento..."
          className="h-9 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </div>
    </div>
  )
}

type RecordActionsProps = {
  record: BudgetRecord
  onDelete: (id: string) => void
}

function BudgetRecordActions({ record, onDelete }: RecordActionsProps) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={`Eliminar registro de ${record.department}`}
      onClick={() => onDelete(record.id)}
    >
      <Trash2 aria-hidden="true" />
    </Button>
  )
}

type RecordsProps = {
  records: BudgetRecord[]
  totals: BudgetTotals
  onDelete: (id: string) => void
}

// Representación compacta del presupuesto para pantallas pequeñas.
function MobileBudgetRecords({ records, totals, onDelete }: RecordsProps) {
  return (
    <ul className="divide-y md:hidden" aria-label="Presupuesto por departamento">
      {records.map((record) => {
        const deviationPercent = deviation(record)
        const status = statusOf(record)
        const { className, icon: Icon } = statusStyles[status]
        const executionPercent = record.allocated ? Math.min((record.executed / record.allocated) * 100, 100) : 0

        return (
          <li key={record.id} className="flex flex-col gap-3 p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-medium">{record.department}</p>
                <span className={cn('mt-1.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset', className)}>
                  <Icon className="size-3.5" aria-hidden="true" />
                  {status}
                </span>
              </div>
              <BudgetRecordActions record={record} onDelete={onDelete} />
            </div>
            <dl className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <dt className="text-muted-foreground">Asignado</dt>
                <dd className="font-medium tabular-nums">{formatCurrency(record.allocated)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Ejecutado</dt>
                <dd className="font-medium tabular-nums">{formatCurrency(record.executed)}</dd>
              </div>
              <div className="text-right">
                <dt className="text-muted-foreground">Desviación</dt>
                <dd className={cn('font-semibold tabular-nums', deviationPercent > TOLERANCE ? 'text-destructive' : deviationPercent < -TOLERANCE ? 'text-warning-foreground dark:text-warning' : 'text-success')}>
                  {formatPercent(deviationPercent)}
                </dd>
              </div>
            </dl>
            <span className="h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
              <span className={cn('block h-full rounded-full', status === 'Sobregiro' ? 'bg-destructive' : 'bg-accent')} style={{ width: `${executionPercent}%` }} />
            </span>
          </li>
        )
      })}
      {records.length === 0 && (
        <li className="px-4 py-12 text-center text-sm text-muted-foreground">No hay registros que coincidan con los filtros seleccionados.</li>
      )}
      {records.length > 0 && (
        <li className="flex items-center justify-between bg-muted/50 p-4 text-sm font-semibold">
          <span>Total general</span>
          <span className="tabular-nums">{formatCurrency(totals.executed)} / {formatCurrency(totals.allocated)}</span>
        </li>
      )}
    </ul>
  )
}

type DesktopRecordsProps = RecordsProps & {
  sort: BudgetSort
  onToggleSort: (key: BudgetSort['key']) => void
}

// Representación tabular del presupuesto para pantallas medianas y grandes.
function DesktopBudgetRecords({ records, totals, sort, onToggleSort, onDelete }: DesktopRecordsProps) {
  const columns: { key: BudgetSort['key']; label: string; align?: 'right' }[] = [
    { key: 'department', label: 'Departamento' },
    { key: 'allocated', label: 'Presupuesto Asignado', align: 'right' },
    { key: 'executed', label: 'Ejecutado', align: 'right' },
    { key: 'deviation', label: 'Desviación (%)', align: 'right' },
  ]

  return (
    <div className="hidden overflow-x-auto overscroll-x-contain md:block">
      <table className="w-full min-w-[720px] text-sm">
        <caption className="sr-only">Presupuesto por departamento</caption>
        <thead className="bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                aria-sort={sort.key === column.key ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}
                className={cn('px-4 py-3 font-medium', column.align === 'right' && 'text-right')}
              >
                <button type="button" onClick={() => onToggleSort(column.key)} className={cn('inline-flex items-center gap-1 uppercase hover:text-foreground', sort.key === column.key && 'text-foreground')}>
                  {column.label}
                  <ArrowDownUp className="size-3" aria-hidden="true" />
                </button>
              </th>
            ))}
            <th scope="col" className="px-4 py-3 font-medium">Estado</th>
            <th scope="col" className="px-4 py-3"><span className="sr-only">Acciones</span></th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {records.map((record) => {
            const deviationPercent = deviation(record)
            const status = statusOf(record)
            const { className, icon: Icon } = statusStyles[status]
            const executionPercent = record.allocated ? Math.min((record.executed / record.allocated) * 100, 100) : 0

            return (
              <tr key={record.id} className="transition-colors hover:bg-muted/40">
                <th scope="row" className="px-4 py-3 text-left font-medium">{record.department}</th>
                <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(record.allocated)}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="tabular-nums">{formatCurrency(record.executed)}</span>
                    <span className="h-1.5 w-24 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                      <span className={cn('block h-full rounded-full', status === 'Sobregiro' ? 'bg-destructive' : 'bg-accent')} style={{ width: `${executionPercent}%` }} />
                    </span>
                  </div>
                </td>
                <td className={cn('px-4 py-3 text-right font-medium tabular-nums', deviationPercent > TOLERANCE ? 'text-destructive' : deviationPercent < -TOLERANCE ? 'text-warning-foreground dark:text-warning' : 'text-success')}>
                  {formatPercent(deviationPercent)}
                </td>
                <td className="px-4 py-3">
                  <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset', className)}>
                    <Icon className="size-3.5" aria-hidden="true" />
                    {status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right"><BudgetRecordActions record={record} onDelete={onDelete} /></td>
              </tr>
            )
          })}
          {records.length === 0 && (
            <tr><td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">No hay registros que coincidan con los filtros seleccionados.</td></tr>
          )}
        </tbody>
        {records.length > 0 && (
          <tfoot className="border-t bg-muted/50 font-semibold">
            <tr>
              <th scope="row" className="px-4 py-3 text-left">Total general</th>
              <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(totals.allocated)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(totals.executed)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatPercent(totals.deviation)}</td>
              <td colSpan={2} />
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  )
}

export function BudgetDashboard() {
  const [budgetRecords, setBudgetRecords] = useState<BudgetRecord[]>(initialRecords)
  const [statusFilter, setStatusFilter] = useState<BudgetStatusFilter>('Todos')
  const [searchQuery, setSearchQuery] = useState('')
  const [sort, setSort] = useState<BudgetSort>({ key: 'allocated', dir: -1 })
  const [dialogOpen, setDialogOpen] = useState(false)

  const totals = useMemo(() => calculateBudgetTotals(budgetRecords), [budgetRecords])
  const statusCounts = useMemo(() => countBudgetStatuses(budgetRecords), [budgetRecords])
  const filteredRecords = useMemo(
    () => filterAndSortBudgetRecords(budgetRecords, statusFilter, searchQuery, sort),
    [budgetRecords, statusFilter, searchQuery, sort],
  )

  function toggleSort(key: BudgetSort['key']) {
    setSort((currentSort) =>
      currentSort.key === key
        ? { key, dir: currentSort.dir === 1 ? -1 : 1 }
        : { key, dir: key === 'department' ? 1 : -1 },
    )
  }

  function deleteRecord(id: string) {
    setBudgetRecords((currentRecords) => currentRecords.filter((record) => record.id !== id))
  }

  return (
    <section id="presupuesto" className="border-y bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Dashboard</p>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Control de Presupuesto y Flujo de Caja por Departamento
            </h2>
            <p className="mt-3 text-muted-foreground">
              Monitorea la ejecución presupuestaria del período fiscal. Tolerancia de desviación: ±{TOLERANCE}%.
            </p>
          </div>
          <Button variant="secondary" size="lg" className="h-10 self-start border px-4 md:self-auto" onClick={() => setDialogOpen(true)}>
            <Plus data-icon="inline-start" aria-hidden="true" />
            Nuevo Registro Financiero
          </Button>
        </div>

        <BudgetIndicators recordCount={budgetRecords.length} totals={totals} />

        <div className="mt-6 overflow-hidden rounded-xl border border-border/70 bg-card/80 shadow-sm shadow-primary/5 backdrop-blur-md">
          <BudgetFilterControls
            statusFilter={statusFilter}
            statusCounts={statusCounts}
            searchQuery={searchQuery}
            onStatusChange={setStatusFilter}
            onSearchChange={setSearchQuery}
          />
          <MobileBudgetRecords records={filteredRecords} totals={totals} onDelete={deleteRecord} />
          <DesktopBudgetRecords
            records={filteredRecords}
            totals={totals}
            sort={sort}
            onToggleSort={toggleSort}
            onDelete={deleteRecord}
          />
        </div>
      </div>

      <NewRecordDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreate={(newRecord) => setBudgetRecords((currentRecords) => [...currentRecords, newRecord])}
      />
    </section>
  )
}
