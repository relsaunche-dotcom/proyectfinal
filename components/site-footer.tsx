import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/site-header'

export function SiteFooter() {
  return (
    <footer id="contacto" className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            Soluciones financieras y de gestión para empresas que buscan decisiones basadas en datos.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Contacto</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-accent" aria-hidden="true" />
              <a href="mailto:contacto@finovacorp.com" className="hover:text-foreground">
                contacto@finovacorp.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-accent" aria-hidden="true" />
              <a href="tel:+56220001234" className="hover:text-foreground">
                +56 2 2000 1234
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-accent" aria-hidden="true" />
              Av. Apoquindo 4500, Santiago
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Horario de atención</h2>
          <p className="mt-4 text-sm text-muted-foreground">Lunes a viernes · 08:30 – 18:30</p>
          <p className="mt-1 text-sm text-muted-foreground">Soporte de plataforma 24/7</p>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground sm:px-6 lg:px-8">
          © 2026 FinovaCorp. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
