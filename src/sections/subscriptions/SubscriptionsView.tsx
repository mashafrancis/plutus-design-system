import { useState } from 'react'
import { Subscriptions } from './components'
import initialData from '@/../product/sections/subscriptions/data.json'
import type { SubscriptionsData, SubscriptionsFilters } from '@/../product/sections/subscriptions/types'

export default function SubscriptionsView() {
  const [data] = useState<SubscriptionsData>(initialData)
  const [filters, setFilters] = useState<SubscriptionsFilters>({})
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  return (
    <Subscriptions
      data={data}
      filters={filters}
      selectedSubscriptionIds={selectedIds}
      onAddSubscription={() => console.log('Add Subscription')}
      onEditSubscription={(id) => console.log('Edit Subscription:', id)}
      onPauseSubscription={(id) => console.log('Pause Subscription:', id)}
      onResumeSubscription={(id) => console.log('Resume Subscription:', id)}
      onCancelSubscription={(id) => console.log('Cancel Subscription:', id)}
      onViewHistory={(id) => console.log('View History:', id)}
      onFilterChange={(newFilters) => {
        setFilters(newFilters)
        console.log('Filters changed:', newFilters)
      }}
      onSelectionChange={(ids) => {
        setSelectedIds(ids)
        console.log('Selection changed:', ids)
      }}
      onBulkAction={(action, subscriptionIds, actionData) => {
        console.log('Bulk action:', action, subscriptionIds, actionData)
        if (action === 'cancel') {
          setSelectedIds([])
        }
      }}
      onSort={(column, direction) => {
        console.log('Sort:', column, direction)
      }}
    />
  )
}

