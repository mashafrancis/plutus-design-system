import { useState } from 'react'
import { Settings } from './components'
import initialData from '@/../product/sections/settings/data.json'
import type { SettingsData, SettingsTab } from '@/../product/sections/settings/types'

export default function SettingsView() {
  const [data, setData] = useState<SettingsData>(initialData)
  const [activeTab, setActiveTab] = useState<SettingsTab>('financial')

  return (
    <Settings
      data={data}
      activeTab={activeTab}
      onTabChange={(tab) => {
        setActiveTab(tab)
        console.log('Tab changed:', tab)
      }}
      onAddAccount={() => console.log('Add Account')}
      onEditAccount={(id) => console.log('Edit Account:', id)}
      onDeleteAccount={(id) => console.log('Delete Account:', id)}
      onArchiveAccount={(id, archived) => {
        setData(prev => ({
          ...prev,
          accounts: prev.accounts.map(a => a.id === id ? { ...a, isArchived: archived } : a)
        }))
        console.log('Archive Account:', id, archived)
      }}
      onSetDefaultAccount={(id) => {
        setData(prev => ({
          ...prev,
          accounts: prev.accounts.map(a => ({ ...a, isDefault: a.id === id }))
        }))
        console.log('Set Default Account:', id)
      }}
      onUpdateAccountBalance={(id, balance) => console.log('Update Balance:', id, balance)}
      onAddCategory={() => console.log('Add Category')}
      onEditCategory={(id) => console.log('Edit Category:', id)}
      onDeleteCategory={(id) => console.log('Delete Category:', id)}
      onArchiveCategory={(id, archived) => {
        setData(prev => ({
          ...prev,
          categories: prev.categories.map(c => c.id === id ? { ...c, isArchived: archived } : c)
        }))
        console.log('Archive Category:', id, archived)
      }}
      onAddTag={() => console.log('Add Tag')}
      onEditTag={(id) => console.log('Edit Tag:', id)}
      onDeleteTag={(id) => console.log('Delete Tag:', id)}
      onMergeTags={(sourceId, targetId) => console.log('Merge Tags:', sourceId, targetId)}
      onAddBudget={() => console.log('Add Budget')}
      onEditBudget={(id) => console.log('Edit Budget:', id)}
      onDeleteBudget={(id) => console.log('Delete Budget:', id)}
      onUpdateBudget={(id, updates) => {
        setData(prev => ({
          ...prev,
          budgets: prev.budgets.map(b => b.id === id ? { ...b, ...updates } : b)
        }))
        console.log('Update Budget:', id, updates)
      }}
      onUpdatePreferences={(updates) => {
        setData(prev => ({
          ...prev,
          preferences: { ...prev.preferences, ...updates }
        }))
        console.log('Update Preferences:', updates)
      }}
      onUpdateProfile={(updates) => {
        setData(prev => ({
          ...prev,
          profile: { ...prev.profile, ...updates }
        }))
        console.log('Update Profile:', updates)
      }}
      onExportData={(format, options) => console.log('Export Data:', format, options)}
      onImportData={(format, file) => console.log('Import Data:', format, file.name)}
      onDeleteAllData={() => console.log('Delete All Data')}
    />
  )
}

