# Data Model

## Entities

### Account
Wallets, bank accounts, cards, and investment accounts that transactions, subscriptions, investments, and liabilities are associated with.

### Transaction
Individual expenses and income entries with amount, date, category, account, tags, and optional notes.

### Category
Groups for organizing expenses and income (e.g., "Food", "Transportation", "Salary").

### Subscription
Recurring payments with billing frequency, next payment date, total spend, and renewal alerts, linked to an account.

### Investment
Holdings like stocks, ETFs, crypto, savings accounts with cost basis, current value, and gains/losses, linked to an account.

### Liability
Debts, loans, and credit cards with balance, interest rate, and payment terms, linked to an account.

### Budget
Monthly spending targets set per category or overall, with warnings when limits are approached.

### Tag
Optional labels for filtering and organizing transactions.

### Insight
Smart alerts and patterns surfaced by the system (e.g., spending anomalies, subscription ratios, savings rate changes).

## Relationships

- Transaction belongs to Account
- Transaction belongs to Category
- Transaction can have many Tags
- Subscription is linked to Account
- Investment is linked to Account
- Liability is linked to Account
- Budget is set per Category (or overall)
- Insight references Transactions, Subscriptions, or Investments for context

