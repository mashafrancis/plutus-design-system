import { AppShell } from './components/AppShell'
import { LayoutDashboard, ArrowDownCircle, ArrowUpCircle, RefreshCw, TrendingUp, Settings } from 'lucide-react'
import type { NavigationItem } from './components/MainNav'

export default function ShellPreview() {
  const navigationItems: NavigationItem[] = [
    { label: 'Dashboard', href: '/', icon: LayoutDashboard, isActive: true },
    { label: 'Expenses', href: '/expenses', icon: ArrowDownCircle },
    { label: 'Income', href: '/income', icon: ArrowUpCircle },
    { label: 'Subscriptions', href: '/subscriptions', icon: RefreshCw },
    { label: 'Investments', href: '/investments', icon: TrendingUp },
    { label: 'Settings', href: '/settings', icon: Settings },
  ]

  const user = {
    name: 'Alex Morgan',
    avatarUrl: undefined,
  }

  return (
    <AppShell
      navigationItems={navigationItems}
      user={user}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
    >
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-100">Content Area</h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Section content will render here. This preview shows how the shell wraps your section screens.
        </p>
      </div>
    </AppShell>
  )
}

