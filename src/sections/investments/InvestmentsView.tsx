import { useState } from 'react'
import { Investments } from './components'
import initialData from '@/../product/sections/investments/data.json'
import type { InvestmentsData, InvestmentsFilters } from '@/../product/sections/investments/types'

export default function InvestmentsView() {
  const [data] = useState<InvestmentsData>(initialData)
  const [filters, setFilters] = useState<InvestmentsFilters>({})

  return (
    <Investments
      data={data}
      filters={filters}
      onAddInvestment={() => console.log('Add Investment')}
      onEditInvestment={(id) => console.log('Edit Investment:', id)}
      onDeleteInvestment={(id) => console.log('Delete Investment:', id)}
      onRecordTransaction={(id) => console.log('Record Transaction:', id)}
      onUpdateValue={(id) => console.log('Update Value:', id)}
      onViewHistory={(id) => console.log('View History:', id)}
      onFilterChange={(newFilters) => {
        setFilters(newFilters)
        console.log('Filters changed:', newFilters)
      }}
      onSort={(column, direction) => {
        console.log('Sort:', column, direction)
      }}
    />
  )
}

