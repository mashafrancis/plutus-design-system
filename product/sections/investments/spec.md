# Investments Specification

## Overview
The Investments section provides a comprehensive view of the user's portfolio with summary metrics, visual breakdowns, and a detailed holdings table. Users can track stocks, ETFs, crypto, bonds, savings, retirement accounts, real estate, and custom assets with cost basis, current value, and gain/loss performance.

## User Flows
- View portfolio summary metrics (total value, invested, gain/loss, today's change, top/worst performers)
- Browse asset allocation via pie chart and sector breakdown
- View portfolio performance over time (line chart) and gain/loss by investment (bar chart)
- Browse all holdings in a sortable, filterable table
- Add a new investment via modal form (name, type, shares, cost basis, current value, account)
- Edit investment details via row action menu opening a modal
- Delete/remove an investment
- Record buy/sell transactions for an investment
- Manually update current value for non-tracked assets
- View transaction history for a specific investment
- Filter investments by asset type, account, gain/loss status, or search

## UI Requirements
- **Metrics Row (top):** Total portfolio value, Total invested (cost basis), Total gain/loss ($ and %), Today's change ($ and %), Asset allocation breakdown, Top performer, Worst performer
- **Charts Section:** Asset allocation pie/donut chart, Portfolio performance over time (line chart), Gain/loss by investment (bar chart), Sector/category breakdown
- **Holdings Table:** Columns include Name/Ticker, Asset Type, Shares/Units, Cost Basis, Current Value, Gain/Loss ($ and %), Today's Change, Allocation %, Account. Row action menu (Edit, Delete, Record Transaction, Update Value, View History) - row click does nothing
- **Filter Bar:** Asset type dropdown, Account dropdown, Gain/loss status (all/winners/losers), Text search input
- **Add Investment:** Primary button opens modal form. Form fields match table columns plus transaction recording
- **Transaction History:** Modal showing past buy/sell transactions for an investment

## Configuration
- shell: true

