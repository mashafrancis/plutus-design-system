# Expenses Specification

## Overview
The Expenses section provides a comprehensive view of all spending activity. It features summary metrics at the top showing key spending insights, followed by a powerful filterable table of all expenses with support for bulk operations and recurring expense tracking.

## User Flows
- View summary metrics for the current spending period
- Browse all expenses in a sortable, filterable table
- Add a new expense via modal form (category, amount, date, account, tags, notes, recurring flag)
- Edit an expense via row action menu opening a modal
- Delete individual expenses or bulk delete selected items
- Filter expenses by date range, category, account, tags, amount range, or recurring status
- Search expenses by description or notes
- Select multiple expenses for bulk actions (delete, re-categorize, add tags)

## UI Requirements
- **Metrics Row (top):** Total spending this month, Average daily spending, Top spending category (with amount), Budget progress indicator, Comparison vs last month (% change), Transaction count
- **Expenses Table:** Columns include Date, Description/Merchant, Category, Amount, Account, Tags, Recurring indicator, Notes. Checkbox column for row selection. Row action menu (Edit, Delete) - row click does nothing
- **Filter Bar:** Date range picker, Category dropdown, Account dropdown, Tag multi-select, Amount range (min/max inputs), Recurring toggle (all / recurring only / one-time only), Text search input
- **Bulk Actions:** Toolbar appears when rows selected. Actions: Delete selected, Change category, Add tags
- **Add Expense:** Primary button opens modal form. Form fields match table columns
- **Recurring Expenses:** Mixed in the main table with a recurring badge/indicator. No separate tab

## Configuration
- shell: true

