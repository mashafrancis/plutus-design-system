# Settings Specification

## Overview
The Settings section provides a centralized hub for managing all app configuration, organized into three tabs: Financial (accounts + categories), Budgets, and General Settings (data management + preferences). Users can configure their financial accounts, customize categories and tags, set budget limits with alerts, export/import data, and personalize their app experience.

## User Flows

### Accounts Management
- Add a new account (checking, savings, credit, cash, investment) via modal form
- Edit account details (name, type, current balance, notes)
- Delete accounts (with confirmation)
- Set a default account for new transactions
- Archive accounts to hide without losing transaction history
- View and update current balance per account

### Categories Management
- Add a new category with icon, color, and type (expense/income) via modal form
- Edit category details (name, icon, color, type)
- Delete categories (with confirmation)
- Create parent/child category hierarchies (subcategories)
- Archive categories without deleting (preserves historical data)
- Reset to default categories or customize existing defaults
- Separate expense vs income category types

### Tags Management
- Add, edit, and delete tags
- Merge tags (combine two tags into one, updating all transactions)

### Budgets Configuration
- Set monthly budget limits per category
- Set an overall monthly spending limit
- Enable rollover of unused budget to next month (toggle)
- Set alert thresholds (e.g., warn at 80% spent) per category or overall
- Create recurring budgets that reset automatically
- Support custom budget periods (weekly, quarterly, yearly) in addition to monthly
- View current budget status and progress

### Data Management
- Export data to CSV format (with date range and section filters)
- Export data to JSON format (with date range and section filters)
- Export formatted reports to PDF (with date range and section filters)
- Filter exports by date range (custom or preset ranges)
- Export by section (expenses only, income only, subscriptions, investments, etc.)
- Create full data backup (all data in one file)
- Import data from CSV files
- Import data from JSON files
- Delete all data / account deletion (with strong confirmation)

### Preferences
- Set theme preference (light/dark/system)
- Configure default currency setting
- Set date format preference (MM/DD/YYYY, DD/MM/YYYY, etc.)
- Configure notification preferences (email alerts, in-app alerts)
- Set subscription reminder timing (days before renewal)
- Configure which smart insights to display
- Update user profile (name, email, avatar)

## UI Requirements
- **Tabbed Navigation:** Three tabs at the top: Financial, Budgets, General
- **Financial Tab:** Contains sections for Accounts, Categories, and Tags management
  - Each section has an "Add" button that opens a modal form
  - List view showing all items with edit/delete/archive actions
  - Default account indicator badge
  - Category hierarchy display (parent/child relationships)
  - Tag merge functionality via dropdown menu
- **Budgets Tab:** Contains sections for Category Budgets and Overall Budget
  - Budget cards showing limit, current spending, progress bar, alert threshold
  - Toggle switches for rollover and recurring settings
  - Period selector dropdown (monthly, weekly, quarterly, yearly)
  - Alert threshold inputs (percentage or dollar amount)
- **General Tab:** Contains sections for Data Management, Preferences, and Profile
  - Export section with format selector (CSV/JSON/PDF), date range picker, section selector
  - Import section with file upload button and format selector
  - Preference toggles and dropdowns for theme, currency, date format, notifications
  - Subscription reminder days input
  - Insight preferences checklist
  - Profile form with name, email, and avatar upload
- **Modals:** Used for add/edit forms (accounts, categories, budgets)
- **Confirmation Dialogs:** Required for destructive actions (delete, archive, delete all data)
- **Progress Indicators:** Show during data export/import operations
- **Success/Error Notifications:** Display after save actions

## Configuration
- shell: true

