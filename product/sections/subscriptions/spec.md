# Subscriptions Specification

## Overview
The Subscriptions section provides a comprehensive view of all recurring payments. It features summary metrics at the top showing subscription costs and upcoming renewals, a dedicated "Upcoming Renewals" section for imminent payments, and a powerful filterable table of all subscriptions with support for bulk operations and payment history tracking.

## User Flows
- View summary metrics for subscription spending (monthly, yearly, count, category breakdown)
- See upcoming renewals highlighted in a dedicated section
- Browse all subscriptions in a sortable, filterable table
- Add a new subscription via modal form (name, category, amount, billing cycle, next payment, status, payment method, start date)
- Edit a subscription via row action menu opening a modal
- Pause or resume a subscription
- Cancel/delete a subscription
- View payment history for a subscription
- Filter subscriptions by category, status, billing cycle, amount range, or search
- Select multiple subscriptions for bulk actions (pause, cancel, change category)

## UI Requirements
- **Metrics Row (top):** Total monthly cost, Total yearly cost, Active subscription count, Upcoming renewals this week/month, Top spending category (with amount), Comparison vs last month (% change)
- **Upcoming Renewals Section:** Dedicated card/section highlighting subscriptions renewing soon with visual urgency indicators (e.g., "Due in 3 days")
- **Subscriptions Table:** Columns include Name, Category, Amount, Billing Cycle, Next Payment, Status, Payment Method, Start Date, Total Spent. Visual indicators for upcoming renewals in table rows. Checkbox column for row selection. Row action menu (Edit, Pause/Resume, Cancel, View History) - row click does nothing
- **Filter Bar:** Category dropdown, Status filter (active/paused/cancelled), Billing cycle filter (monthly/yearly/weekly), Amount range (min/max inputs), Text search input
- **Bulk Actions:** Toolbar appears when rows selected. Actions: Pause selected, Cancel selected, Change category
- **Add Subscription:** Primary button opens modal form. Form fields match table columns
- **Payment History:** Modal showing past payments for a subscription with date, amount, and status

## Configuration
- shell: true

