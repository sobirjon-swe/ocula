import { Glasses, Home, Package, User } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const NAV = [
  { to: '/', icon: Home, label: 'nav.home', end: true },
  { to: '/orders', icon: Package, label: 'nav.orders', end: false },
  { to: '/prescriptions', icon: Glasses, label: 'nav.prescriptions', end: false },
  { to: '/profile', icon: User, label: 'nav.profile', end: false },
] as const

/**
 * Mobil-birinchi joylashuv — Mini App telefon ekranida ochiladi,
 * admin/dagi ish stoli sidebar'i bu yerga to'g'ri kelmaydi (§10:
 * "bir ekranda"). Pastki tab navigatsiya — Telegram/mobil odatiy naqshi.
 */
export function AppLayout() {
  const t = useT()

  return (
    <div className="customer-shell flex flex-col">
      <div className="customer-brand"><Glasses aria-hidden /><strong>OPTIKA<span>.</span></strong></div><main className="flex-1">
        <Outlet />
      </main>

      <nav className="customer-nav ui-glass-dark">
        {NAV.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'customer-tab transition-colors',
                isActive ? 'is-active' : '',
              )
            }
          >
            <Icon className="h-5 w-5" aria-hidden />
            {t(label)}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
