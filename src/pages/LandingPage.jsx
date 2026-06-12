import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../constants'

const STATS = [
  { v: '10K+', l: 'Jobs tracked' },
  { v: '94%', l: 'Success rate' },
  { v: '3x', l: 'Faster search' },
]

const FEATURES = [
  {
    icon: '📊',
    title: 'Visual Analytics',
    desc: 'Charts and insights to understand your job search performance at a glance.',
    bg: '#eef2ff',
  },
  {
    icon: '🗂️',
    title: 'Kanban Board',
    desc: 'Move applications through stages — Applied, Screening, Interview, Offer.',
    bg: '#f5f3ff',
  },
  {
    icon: '🔔',
    title: 'Smart Reminders',
    desc: 'Never miss a follow-up. Get notified about interviews and deadlines.',
    bg: '#f0fdf4',
  },
]

const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'linear-gradient(135deg, #0f0f23 0%, #1a1035 50%, #0f1729 100%)' }}
    >
      <nav className="px-6 md:px-14 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7.5 h-7.5 w-[30px] h-[30px] rounded-lg bg-gradient-to-br from-accent-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
            J
          </div>
          <span className="text-white font-bold text-base">JobFlow</span>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate(ROUTES.LOGIN)}
            className="px-5 py-2 text-sm font-bold rounded-lg bg-white/[0.08] text-white border border-white/[0.15] hover:bg-white/[0.12] transition-colors"
          >
            Log in
          </button>
          <button
            onClick={() => navigate(ROUTES.REGISTER)}
            className="px-5 py-2 text-sm font-bold rounded-lg text-white transition-all hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              boxShadow: '0 4px 20px rgba(79,70,229,.4)',
            }}
          >
            Get started
          </button>
        </div>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-14">
        <div className="inline-flex items-center gap-1.5 bg-accent-600/20 border border-accent-500/40 rounded-full px-3.5 py-1.5 text-xs font-semibold text-indigo-300 mb-6 tracking-wide">
          ✦ The modern job tracker
        </div>
        <h1 className="text-4xl md:text-[52px] font-black text-white tracking-tight leading-[1.05] mb-4 max-w-2xl">
          Track every application.
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #818cf8, #c084fc)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Land your dream job.
          </span>
        </h1>
        <p className="text-base md:text-lg text-white/55 max-w-md leading-relaxed mb-9">
          Stay organized, never miss a follow-up, and visualize your progress — all in one beautiful
          dashboard.
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(ROUTES.REGISTER)}
            className="px-7 py-3.5 text-[15px] font-bold rounded-xl text-white transition-all hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              boxShadow: '0 4px 20px rgba(79,70,229,.4)',
            }}
          >
            Start for free →
          </button>
          <button
            onClick={() => navigate(ROUTES.LOGIN)}
            className="px-7 py-3.5 text-[15px] font-bold rounded-xl bg-white/[0.08] text-white border border-white/[0.15] hover:bg-white/[0.12] transition-colors"
          >
            Sign in
          </button>
        </div>

        <div className="flex gap-6 md:gap-10 mt-12">
          {STATS.map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-2xl md:text-[26px] font-extrabold text-white tracking-tight">{s.v}</div>
              <div className="text-xs text-white/45 font-medium">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-6 pb-20 w-full">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-6 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 text-lg"
              style={{ background: f.bg }}
            >
              {f.icon}
            </div>
            <div className="text-sm font-bold text-white mb-1.5">{f.title}</div>
            <div className="text-[13px] text-white/50 leading-relaxed">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LandingPage
