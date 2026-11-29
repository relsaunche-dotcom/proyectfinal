import { FileSearch, FileSpreadsheet, Landmark, ShieldCheck } from 'lucide-react'

const auditCapabilities = [
  {
    icon: FileSearch,
    title: 'Conciliación automática',
    text: 'Cruza movimientos bancarios con el libro mayor y detecta diferencias al instante.',
  },
  {
    icon: ShieldCheck,
    title: 'Control interno',
    text: 'Reglas de segregación de funciones y alertas ante transacciones fuera de política.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Reportes NIIF',
    text: 'Estados financieros listos para revisión: balance, resultados y flujo de efectivo.',
  },
  {
    icon: Landmark,
    title: 'Cumplimiento tributario',
    text: 'Seguimiento de obligaciones fiscales y trazabilidad completa para auditores externos.',
  },
]

export function AuditSection() {
  return (
    <section id="auditoria" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Auditoría</p>
        <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Auditorías financieras continuas, sin hojas de cálculo
        </h2>
        <p className="mt-3 text-muted-foreground">
          Herramientas pensadas para la práctica profesional de la Administración Comercial.
        </p>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {auditCapabilities.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-xl border bg-card p-6 transition-colors hover:border-accent/50">
            <span className="flex size-10 items-center justify-center rounded-lg bg-accent/12 text-accent">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
