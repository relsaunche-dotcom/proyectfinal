import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { FinancialSimulator } from '@/components/financial-simulator'
import { BudgetDashboard } from '@/components/budget-dashboard'
import { AuditSection } from '@/components/audit-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <FinancialSimulator />
        <BudgetDashboard />
        <AuditSection />
      </main>
      <SiteFooter />
    </>
  )
}
