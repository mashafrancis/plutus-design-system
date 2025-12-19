# Dashboard Specification

## Overview
The Dashboard is the central hub of Plutus, providing a comprehensive financial snapshot at a glance. It displays key metrics like net worth and cash flow, visualizes spending patterns and investment performance through charts, surfaces smart insights, and shows recent activity and upcoming payments. Users can quickly add transactions and navigate to detailed reports.

## User Flows
- View financial summary with key metrics (net worth, cash flow, savings rate, balances)
- Switch between timeframes (week, month, quarter, year, custom range)
- Review spending by category and income by source through interactive charts
- Check budget progress against monthly targets
- See upcoming subscription payments for the month
- Review 5 most recent transactions
- Read and act on smart insights (spending anomalies, trends, recommendations)
- Quickly add an expense or income entry via quick action buttons
- Navigate to detailed reports

## UI Requirements
- **Metrics Row:** 6 metric cards at top (Net Worth, Monthly Cash Flow, Total Balance, Savings Rate, Monthly Spending, Monthly Income)
- **Timeframe Selector:** Dropdown or segmented control to switch between week/month/quarter/year/custom
- **Charts Section:** Stacked layout with Cash Flow chart, Net Worth trend, Spending by Category (donut), Income by Source (bar), Budget Progress (progress bars), Investment Performance
- **Insights Section:** Dedicated area showing all active smart insights as dismissible cards
- **Upcoming Payments:** List of subscriptions due this month with amounts and dates
- **Recent Activity:** 5 most recent transactions with category, amount, and date
- **Quick Actions:** Floating or header buttons for "Add Expense", "Add Income", "View Reports"
- **Layout:** Stacked sections (metrics → charts → insights → activity)

## Configuration
- shell: true

