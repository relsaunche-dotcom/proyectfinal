'use client'

import { useState } from 'react'
import { Calculator } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatCurrency } from '@/lib/budget'

type SimulationField = {
  id: 'monthlyRevenue' | 'monthlyFixedCosts' | 'variableCostRate' | 'projectionMonths'
  label: string
  min: number
  max: number
  step: number
  format: (fieldValue: number) => string
}

const simulationFields: SimulationField[] = [
  { id: 'monthlyRevenue', label: 'Ingresos mensuales', min: 10000, max: 500000, step: 5000, format: formatCurrency },
  { id: 'monthlyFixedCosts', label: 'Costos fijos mensuales', min: 0, max: 300000, step: 5000, format: formatCurrency },
  { id: 'variableCostRate', label: 'Costos variables (% de ventas)', min: 0, max: 90, step: 1, format: (percentage) => `${percentage}%` },
  { id: 'projectionMonths', label: 'Horizonte de proyección', min: 1, max: 24, step: 1, format: (monthCount) => `${monthCount} meses` },
]

export function FinancialSimulator() {
  const [financialAssumptions, setFinancialAssumptions] = useState({
    monthlyRevenue: 180000,
    monthlyFixedCosts: 65000,
    variableCostRate: 42,
    projectionMonths: 12,
  })

  const monthlyVariableCosts = financialAssumptions.monthlyRevenue * (financialAssumptions.variableCostRate / 100)
  const monthlyCashFlow = financialAssumptions.monthlyRevenue - monthlyVariableCosts - financialAssumptions.monthlyFixedCosts
  const projectedCashFlow = monthlyCashFlow * financialAssumptions.projectionMonths
  const operatingMargin = financialAssumptions.monthlyRevenue ? (monthlyCashFlow / financialAssumptions.monthlyRevenue) * 100 : 0
  const contributionMarginRate = 1 - financialAssumptions.variableCostRate / 100
  const monthlyBreakEvenRevenue =
    contributionMarginRate > 0 ? financialAssumptions.monthlyFixedCosts / contributionMarginRate : Infinity

  const financialHealth = operatingMargin >= 15 ? 'Saludable' : operatingMargin >= 0 ? 'Ajustado' : 'En riesgo'
  const financialHealthTone =
    operatingMargin >= 15
      ? 'bg-success text-success-foreground'
      : operatingMargin >= 0
        ? 'bg-warning text-warning-foreground'
        : 'bg-destructive text-white'

  const simulationResults = [
    { label: 'Flujo de caja mensual', value: formatCurrency(monthlyCashFlow) },
    { label: `Flujo acumulado (${financialAssumptions.projectionMonths} m)`, value: formatCurrency(projectedCashFlow) },
    { label: 'Margen operativo', value: `${operatingMargin.toFixed(1)}%` },
    {
      label: 'Punto de equilibrio mensual',
      value: Number.isFinite(monthlyBreakEvenRevenue) ? formatCurrency(monthlyBreakEvenRevenue) : 'No alcanzable',
    },
  ]

  return (
    <section id="simulador" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Simulador Financiero</p>
        <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Diagnóstico de flujo de caja en segundos
        </h2>
        <p className="mt-3 text-muted-foreground">
          Ajusta las variables de tu empresa y obtén al instante el flujo neto, margen operativo y punto de equilibrio.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <form
          className="flex flex-col gap-6 rounded-xl border bg-card p-6 lg:col-span-3"
          onSubmit={(event) => event.preventDefault()}
        >
          {simulationFields.map((field) => (
            <div key={field.id} className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={`sim-${field.id}`} className="text-sm font-medium">
                  {field.label}
                </label>
                <output htmlFor={`sim-${field.id}`} className="rounded-md bg-muted px-2 py-0.5 text-sm font-semibold tabular-nums">
                  {field.format(financialAssumptions[field.id])}
                </output>
              </div>
              <input
                id={`sim-${field.id}`}
                type="range"
                min={field.min}
                max={field.max}
                step={field.step}
                value={financialAssumptions[field.id]}
                onChange={(event) => {
                  const nextValue = Number(event.currentTarget.value)
                  if (!Number.isFinite(nextValue)) return

                  setFinancialAssumptions((currentAssumptions) => ({
                    ...currentAssumptions,
                    [field.id]: nextValue,
                  }))
                }}
                className="w-full accent-[var(--accent)]"
              />
            </div>
          ))}
        </form>

        <div className="flex flex-col gap-4 rounded-xl bg-primary p-6 text-primary-foreground lg:col-span-2 dark:border dark:bg-secondary dark:text-secondary-foreground">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium opacity-80">
              <Calculator className="size-4" aria-hidden="true" />
              Resultado del diagnóstico
            </span>
            <span className={cn('rounded-full px-2.5 py-1 text-xs font-semibold', financialHealthTone)}>{financialHealth}</span>
          </div>
          <dl className="grid gap-4" aria-live="polite">
            {simulationResults.map((simulationResult, resultIndex) => (
              <div
                key={simulationResult.label}
                className={cn('rounded-lg bg-primary-foreground/5 p-4', resultIndex === 0 && 'bg-primary-foreground/10')}
              >
                <dt className="text-xs opacity-70">{simulationResult.label}</dt>
                <dd className={cn('mt-1 font-semibold tabular-nums', resultIndex === 0 ? 'text-3xl' : 'text-xl')}>
                  {simulationResult.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
