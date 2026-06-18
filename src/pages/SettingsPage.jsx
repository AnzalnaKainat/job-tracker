import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import { getInitials } from '../utils/formatters'

const TABS = [
  { id: 'profile', label: 'Profile' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'appearance', label: 'Appearance' },
  { id: 'privacy', label: 'Privacy' },
]

const Toggle = ({ checked, onChange }) => (
  <label className="relative inline-block w-[38px] h-[22px] flex-shrink-0">
    <input type="checkbox" checked={checked} onChange={onChange} className="opacity-0 w-0 h-0 peer" />
    <span
      className="absolute inset-0 rounded-full transition-colors duration-300 cursor-pointer bg-gray-300 peer-checked:bg-accent-600 before:content-[''] before:absolute before:w-4 before:h-4 before:left-[3px] before:bottom-[3px] before:bg-white before:rounded-full before:transition-transform before:duration-300 peer-checked:before:translate-x-4"
    />
  </label>
)

const ToggleRow = ({ label, desc, checked, onChange }) => (
  <div className="flex items-center justify-between py-3 border-b border-surface-border last:border-b-0">
    <div>
      <div className="text-[13.5px] font-semibold text-gray-900">{label}</div>
      <div className="text-xs text-gray-400">{desc}</div>
    </div>
    <Toggle checked={checked} onChange={onChange} />
  </div>
)

const SettingsPage = () => {
  const { user } = useAuth()
  const [tab, setTab] = useState('profile')
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Frontend engineer passionate about great UX',
    timezone: 'America/New_York',
  })
  const [toggles, setToggles] = useState({
    emailDigest: true,
    interviewReminders: true,
    offerAlerts: true,
    weeklyReport: false,
    newFeatures: true,
    tipsAndTricks: false,
  })

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }))
  const tog = (key) => () => setToggles((p) => ({ ...p, [key]: !p[key] }))

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[22px] font-extrabold text-gray-900 tracking-tight mb-1">Settings</h1>
        <p className="text-[13.5px] text-gray-500">Manage your account and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
        <div className="card p-2 h-fit md:sticky md:top-20">
          {TABS.map((t) => (
            <div
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2.5 rounded-lg text-[13.5px] font-medium cursor-pointer transition-colors ${
                tab === t.id ? 'bg-accent-50 text-accent-600 font-semibold' : 'text-gray-600 hover:bg-surface-subtle'
              }`}
            >
              {t.label}
            </div>
          ))}
        </div>

        <div className="card">
          {tab === 'profile' && (
            <div className="p-6">
              <h3 className="text-[15px] font-bold text-gray-900 mb-1">Personal Info</h3>
              <p className="text-[13px] text-gray-400 mb-5">Update your name and contact information.</p>

              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-600 to-purple-600 flex items-center justify-center text-white text-lg font-bold">
                  {getInitials(form.name)}
                </div>
                <button className="btn btn-secondary text-xs px-3 py-1.5">Change Photo</button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                <div className="mb-4">
                  <label className="label">Full Name</label>
                  <input className="input" value={form.name} onChange={set('name')} />
                </div>
                <div className="mb-4">
                  <label className="label">Email</label>
                  <input className="input" type="email" value={form.email} onChange={set('email')} />
                </div>
              </div>

              <div className="mb-4">
                <label className="label">Bio</label>
                <textarea className="input" rows={2} value={form.bio} onChange={set('bio')} />
              </div>

              <div className="mb-5">
                <label className="label">Timezone</label>
                <select className="input appearance-none" value={form.timezone} onChange={set('timezone')}>
                  {['America/New_York', 'America/Los_Angeles', 'America/Chicago', 'Europe/London', 'Asia/Tokyo'].map(
                    (tz) => (
                      <option key={tz}>{tz}</option>
                    )
                  )}
                </select>
              </div>

              <button className="btn btn-primary" onClick={() => toast.success('Profile saved')}>
                Save Changes
              </button>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="p-6">
              <h3 className="text-[15px] font-bold text-gray-900 mb-1">Notification Preferences</h3>
              <p className="text-[13px] text-gray-400 mb-4">Choose what you want to be notified about.</p>
              <ToggleRow
                label="Daily email digest"
                desc="Get a summary of your applications each morning"
                checked={toggles.emailDigest}
                onChange={tog('emailDigest')}
              />
              <ToggleRow
                label="Interview reminders"
                desc="Reminders 24 hours before scheduled interviews"
                checked={toggles.interviewReminders}
                onChange={tog('interviewReminders')}
              />
              <ToggleRow
                label="Offer notifications"
                desc="Instant alerts when you receive an offer"
                checked={toggles.offerAlerts}
                onChange={tog('offerAlerts')}
              />
              <ToggleRow
                label="Weekly report"
                desc="Summary of your week in job searching"
                checked={toggles.weeklyReport}
                onChange={tog('weeklyReport')}
              />
              <ToggleRow
                label="New features"
                desc="Updates about new JobFlow features"
                checked={toggles.newFeatures}
                onChange={tog('newFeatures')}
              />
              <ToggleRow
                label="Tips and tricks"
                desc="Helpful advice to improve your job search"
                checked={toggles.tipsAndTricks}
                onChange={tog('tipsAndTricks')}
              />
            </div>
          )}

          {tab === 'appearance' && (
            <div className="p-6">
              <h3 className="text-[15px] font-bold text-gray-900 mb-1">Appearance</h3>
              <p className="text-[13px] text-gray-400 mb-5">Customize how JobFlow looks for you.</p>

              <div className="mb-5">
                <label className="label">Theme</label>
                <div className="flex gap-2.5">
                  {['System', 'Light', 'Dark'].map((t) => (
                    <div
                      key={t}
                      className={`px-5 py-2 border-[1.5px] rounded-lg cursor-pointer text-[13px] font-semibold ${
                        t === 'Light'
                          ? 'border-accent-500 bg-accent-50 text-accent-600'
                          : 'border-surface-border text-gray-600'
                      }`}
                    >
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Default View</label>
                <div className="flex gap-2.5">
                  {[
                    { l: 'Table', v: 'table' },
                    { l: 'Kanban', v: 'grid' },
                  ].map((v) => (
                    <div
                      key={v.v}
                      className="px-5 py-2 border-[1.5px] border-surface-border rounded-lg cursor-pointer text-[13px] font-semibold text-gray-600"
                    >
                      {v.l}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'privacy' && (
            <div className="p-6">
              <h3 className="text-[15px] font-bold text-gray-900 mb-1">Privacy & Data</h3>
              <p className="text-[13px] text-gray-400 mb-5">Control your data and privacy settings.</p>
              <div className="flex flex-col gap-3 items-start">
                <button
                  className="btn btn-secondary"
                  onClick={() => toast('Data export started — check your email')}
                >
                  Export My Data
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => toast.error('Contact support to delete your account')}
                >
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
