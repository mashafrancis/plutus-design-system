import data from '@/../product/sections/dashboard/data.json'
import { Dashboard } from './components/Dashboard'
import type { DashboardData } from '@/../product/sections/dashboard/types'

export default function DashboardView() {
  return (
    <Dashboard
      data={data as DashboardData}
      timeframe="month"
      onAddExpense={() => console.log('Add expense')}
      onAddIncome={() => console.log('Add income')}
      onViewReports={() => console.log('View reports')}
      onDismissInsight={(id) => console.log('Dismiss insight:', id)}
      onTimeframeChange={(timeframe) => console.log('Change timeframe:', timeframe)}
      onViewTransaction={(id) => console.log('View transaction:', id)}
      onViewSubscription={(id) => console.log('View subscription:', id)}
      onViewCategory={(category) => console.log('View category:', category)}
      onViewBudget={(category) => console.log('View budget:', category)}
    />
  )
}

