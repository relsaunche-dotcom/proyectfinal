'use client'

import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    const isDark = root.classList.toggle('dark')
    try {
      localStorage.setItem('finova-theme', isDark ? 'dark' : 'light')
    } catch {}
  }

  return (
    <Button variant="ghost" size="icon-lg" onClick={toggle} aria-label="Cambiar tema claro u oscuro">
      <Sun className="hidden dark:block" aria-hidden="true" />
      <Moon className="block dark:hidden" aria-hidden="true" />
    </Button>
  )
}
