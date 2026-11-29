export type BudgetStatus = 'En rango' | 'Sobregiro' | 'Subejecutado'

export type BudgetRecord = {
  id: string
  department: string
  allocated: number
  executed: number
}

export const TOLERANCE = 5

export const initialRecords: BudgetRecord[] = [
  { id: 'ventas', department: 'Ventas', allocated: 450000, executed: 468200 },
  { id: 'operaciones', department: 'Operaciones', allocated: 380000, executed: 352400 },
  { id: 'marketing', department: 'Marketing', allocated: 220000, executed: 251300 },
  { id: 'rrhh', department: 'Recursos Humanos', allocated: 180000, executed: 176500 },
  { id: 'finanzas', department: 'Finanzas', allocated: 150000, executed: 138200 },
  { id: 'ti', department: 'Tecnología (TI)', allocated: 260000, executed: 273900 },
  { id: 'logistica', department: 'Logística', allocated: 200000, executed: 196100 },
]

export function deviation(record: Pick<BudgetRecord, 'allocated' | 'executed'>) {
  if (record.allocated === 0) return 0
  return ((record.executed - record.allocated) / record.allocated) * 100
}

export function statusOf(record: Pick<BudgetRecord, 'allocated' | 'executed'>): BudgetStatus {
  const deviationPercent = deviation(record)
  if (deviationPercent > TOLERANCE) return 'Sobregiro'
  if (deviationPercent < -TOLERANCE) return 'Subejecutado'
  return 'En rango'
}

const currencyFormatter = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0,
})

export function formatCurrency(amount: number) {
  return currencyFormatter.format(amount)
}

export function formatPercent(percentage: number) {
  const signPrefix = percentage > 0 ? '+' : ''
  return `${signPrefix}${percentage.toFixed(1)}%`
}

export type BudgetTotals = {
  allocated: number
  executed: number
  available: number
  deviation: number
  alertCount: number
}

// Calcula los totales globales utilizados por el resumen del dashboard.
export function calculateBudgetTotals(records: BudgetRecord[]): BudgetTotals {
  const allocated = records.reduce((total, record) => total + record.allocated, 0)
  const executed = records.reduce((total, record) => total + record.executed, 0)

  return {
    allocated,
    executed,
    available: allocated - executed,
    deviation: deviation({ allocated, executed }),
    alertCount: records.filter((record) => statusOf(record) !== 'En rango').length,
  }
}

export type BudgetStatusFilter = 'Todos' | BudgetStatus
export type BudgetSort = {
  key: 'department' | 'allocated' | 'executed' | 'deviation'
  dir: 1 | -1
}

// Aplica los criterios de búsqueda, estado y orden sin modificar la colección original.
export function filterAndSortBudgetRecords(
  records: BudgetRecord[],
  statusFilter: BudgetStatusFilter,
  searchQuery: string,
  sort: BudgetSort,
): BudgetRecord[] {
  const normalizedSearch = searchQuery.trim().toLowerCase()

  return records
    .filter((record) => statusFilter === 'Todos' || statusOf(record) === statusFilter)
    .filter((record) => !normalizedSearch || record.department.toLowerCase().includes(normalizedSearch))
    .sort((firstRecord, secondRecord) => {
      const firstValue = sort.key === 'deviation'
        ? deviation(firstRecord)
        : firstRecord[sort.key]
      const secondValue = sort.key === 'deviation'
        ? deviation(secondRecord)
        : secondRecord[sort.key]

      if (typeof firstValue === 'string' && typeof secondValue === 'string') {
        return firstValue.localeCompare(secondValue, 'es') * sort.dir
      }

      return ((firstValue as number) - (secondValue as number)) * sort.dir
    })
}

// Cuenta los registros visibles en cada opción de filtro.
export function countBudgetStatuses(records: BudgetRecord[]): Record<BudgetStatusFilter, number> {
  const counts: Record<BudgetStatusFilter, number> = {
    Todos: records.length,
    'En rango': 0,
    Sobregiro: 0,
    Subejecutado: 0,
  }

  records.forEach((record) => {
    counts[statusOf(record)]++
  })

  return counts
}
