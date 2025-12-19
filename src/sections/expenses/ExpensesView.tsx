import { useState } from 'react'
import { Expenses } from './components'
import initialData from '@/../product/sections/expenses/data.json'
import type { ExpensesData, ExpensesFilters } from '@/../product/sections/expenses/types'

export default function ExpensesView() {
  const [data] = useState<ExpensesData>(initialData)
  const [filters, setFilters] = useState<ExpensesFilters>({})
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  return (
    <Expenses
      data={data}
      filters={filters}
      selectedExpenseIds={selectedIds}
      onAddExpense={() => console.log('Add Expense')}
      onEditExpense={(id) => console.log('Edit Expense:', id)}
      onDeleteExpense={(id) => console.log('Delete Expense:', id)}
      onFilterChange={(newFilters) => {
        setFilters(newFilters)
        console.log('Filters changed:', newFilters)
      }}
      onSelectionChange={(ids) => {
        setSelectedIds(ids)
        console.log('Selection changed:', ids)
      }}
      onBulkAction={(action, expenseIds, actionData) => {
        console.log('Bulk action:', action, expenseIds, actionData)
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

