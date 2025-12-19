# Income Specification

## Overview
The Income section provides a comprehensive view of all earnings. It features summary metrics at the top showing key income insights, followed by a powerful filterable table of all income entries with support for bulk operations and recurring income tracking.

## User Flows
- View summary metrics for the current income period
- Browse all income entries in a sortable, filterable table
- Add a new income entry via modal form (source, amount, date, account, tags, notes, recurring flag)
- Edit an income entry via row action menu opening a modal
- Delete individual entries or bulk delete selected items
- Filter income by date range, source, account, tags, amount range, or recurring status
- Search income by description or notes
- Select multiple income entries for bulk actions (delete, re-categorize, add tags)

## UI Requirements
- **Metrics Row (top):** Total income this month, Average monthly income, Top income source (with amount), Comparison vs last month (% change), Total recurring income, Number of income entries
- **Income Sources:** Salary / Wages, Freelance / Contract work, Business income, Investment returns / Dividends, Rental income, Passive income (royalties, etc.), Gifts / Refunds, Other
- **Income Table:** Columns include Date, Description/Payer, Source, Amount, Account, Tags, Recurring indicator, Notes. Checkbox column for row selection. Row action menu (Edit, Delete) - row click does nothing
- **Filter Bar:** Date range picker, Source dropdown, Account dropdown, Tag multi-select, Amount range (min/max inputs), Recurring toggle (all / recurring only / one-time only), Text search input
- **Bulk Actions:** Toolbar appears when rows selected. Actions: Delete selected, Change source, Add tags
- **Add Income:** Primary button opens modal form. Form fields match table columns
- **Recurring Income:** Mixed in the main table with a recurring badge/indicator. No separate tab

## Configuration
- shell: true

