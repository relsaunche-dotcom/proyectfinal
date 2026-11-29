'use client'

import { useState } from 'react'
import { ChartNoAxesCombined, LogIn, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { LoginDialog } from '@/components/login-dialog'

const navigationLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Presupuesto', href: '#presupuesto' },
  { label: 'Auditoría', href: '#auditoria' },
]

export function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-2 font-semibold tracking-tight">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <ChartNoAxesCombined className="size-4" aria-hidden="true" />
      </span>
      <span className="text-lg">
        Finova<span className="text-accent">Corp</span>
      </span>
    </a>
  )
}

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)

  function openLogin() {
    setMobileMenuOpen(false)
    setLoginOpen(true)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 shadow-sm shadow-primary/5 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigationLinks.map((navigationLink) => (
              <li key={navigationLink.href}>
                <a
                  href={navigationLink.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {navigationLink.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="outline"
            size="lg"
            className="hidden rounded-full border-accent/60 px-4 text-foreground hover:border-accent hover:bg-accent/10 sm:inline-flex"
            aria-haspopup="dialog"
            onClick={openLogin}
          >
            <LogIn data-icon="inline-start" aria-hidden="true" />
            Acceso a Clientes
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="lg:hidden"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((isMenuOpen) => !isMenuOpen)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav id="mobile-nav" aria-label="Navegación móvil" className="animate-in fade-in slide-in-from-top-2 border-t duration-200 lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            {navigationLinks.map((navigationLink) => (
              <li key={navigationLink.href}>
                <a
                  href={navigationLink.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {navigationLink.label}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <Button
                variant="outline"
                size="lg"
                className="w-full rounded-full border-accent/60"
                aria-haspopup="dialog"
                onClick={openLogin}
              >
                <LogIn data-icon="inline-start" aria-hidden="true" />
                Acceso a Clientes
              </Button>
            </li>
          </ul>
        </nav>
      )}

      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </header>
  )
}
