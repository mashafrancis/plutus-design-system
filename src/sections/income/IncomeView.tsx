import { useState } from 'react'
import { Income } from './components'
import initialData from '@/../product/sections/income/data.json'
import type { IncomeData, IncomeFilters } from '@/../product/sections/income/types'

export default function IncomeView() {
  const [data] = useState<IncomeData>(initialData)
  const [filters, setFilters] = useState<IncomeFilters>({})
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  return (
    <Income
      data={data}
      filters={filters}
      selectedIncomeIds={selectedIds}
      onAddIncome={() => console.log('Add Income')}
      onEditIncome={(id) => console.log('Edit Income:', id)}
      onDeleteIncome={(id) => console.log('Delete Income:', id)}
      onFilterChange={(newFilters) => {
        setFilters(newFilters)
        console.log('Filters changed:', newFilters)
      }}
      onSelectionChange={(ids) => {
        setSelectedIds(ids)
        console.log('Selection changed:', ids)
      }}
      onBulkAction={(action, incomeIds, actionData) => {
        console.log('Bulk action:', action, incomeIds, actionData)
        if (action === 'delete') {
          setSelectedIds([])
        }
      }}
      onSort={(column, direction) => {
        console.log('Sort:', column, direction)
      }}
    />
  )
}

