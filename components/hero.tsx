import { ArrowRight, ShieldCheck, TrendingUp, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'

const profitabilityTrend = [38, 52, 45, 61, 57, 72, 68, 84, 79, 92]

const floatingStats = [
  { label: 'Flujo de caja libre', value: '$412.300', delta: '+8,2%', icon: Wallet },
  { label: 'Margen EBITDA', value: '31,4%', delta: '+3,1 pts', icon: TrendingUp },
  { label: 'ROI operativo', value: '18,9%', delta: '+2,4%', icon: ShieldCheck },
]

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Administración Comercial · Finanzas en tiempo real
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Optimiza la Gestión y Salud Financiera de tu Empresa
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Plataforma integral de administración comercial diseñada para automatizar cálculos de flujo de caja,
            control de presupuestos y auditorías financieras en tiempo real.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              className="h-11 rounded-full bg-accent px-6 text-base text-accent-foreground shadow-lg shadow-accent/20 hover:bg-accent/90"
              render={<a href="#simulador" />}
              nativeButton={false}
            >
              Iniciar Diagnóstico Financiero
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="h-11 rounded-full px-5 text-base"
              render={<a href="#presupuesto" />}
              nativeButton={false}
            >
              Ver dashboard
            </Button>
          </div>
          <dl className="grid w-full max-w-lg grid-cols-3 gap-4 border-t pt-6">
            {[
              ['+1.200', 'Empresas'],
              ['98,7%', 'Precisión contable'],
              ['24/7', 'Monitoreo'],
            ].map(([metricValue, metricLabel]) => (
              <div key={metricLabel}>
                <dt className="text-xs text-muted-foreground">{metricLabel}</dt>
                <dd className="text-xl font-semibold tabular-nums">{metricValue}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto flex w-full max-w-md flex-col gap-4 sm:max-w-2xl lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_70%_20%,color-mix(in_oklch,var(--accent)_22%,transparent),transparent_60%)] blur-2xl"
          />
          <div className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-xl shadow-primary/10 backdrop-blur-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rentabilidad neta anual</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums">$2.48M</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-sm font-semibold text-success">
                <TrendingUp className="size-4" aria-hidden="true" />
                +24.5%
              </span>
            </div>
            <div className="mt-8 flex h-40 items-end gap-2" role="img" aria-label="Gráfico de barras con tendencia de rentabilidad creciente">
              {profitabilityTrend.map((profitabilityPercent, monthIndex) => (
                <div
                  key={monthIndex}
                  className={
                    monthIndex === profitabilityTrend.length - 1
                      ? 'flex-1 rounded-t-md bg-accent'
                      : 'flex-1 rounded-t-md bg-primary/15 dark:bg-primary/20'
                  }
                  style={{ height: `${profitabilityPercent}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>Ene</span>
              <span>Oct</span>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {floatingStats.map(({ label, value: metricValue, delta, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-border/70 bg-card/70 p-4 shadow-lg shadow-primary/5 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:flex-col sm:items-start"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="font-semibold tabular-nums">{metricValue}</p>
                </div>
                <span className="text-xs font-semibold text-success tabular-nums">{delta}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
