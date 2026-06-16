import React from 'react'
import { Briefcase, Star, Calendar, CheckCircle2 } from 'lucide-react'
import StatCard from './StatCard'

const StatsGrid = ({ jobs }) => {
  const total = jobs.length
  const active = jobs.filter((j) => !['Rejected', 'Withdrawn'].includes(j.status)).length
  const interviews = jobs.filter((j) => j.status === 'Interview').length
  const offers = jobs.filter((j) => j.status === 'Offer').length
  const interviewRate = total ? Math.round((jobs.filter((j) => ['Interview', 'Offer'].includes(j.status)).length / total) * 100) : 0

  const stats = [
    {
      label: 'Total Applications',
      value: total,
      icon: Briefcase,
      color: '#4f46e5',
      bg: '#eef2ff',
      change: '+3 this week',
      trend: 'up',
    },
    {
      label: 'Active Applications',
      value: active,
      icon: Star,
      color: '#7c3aed',
      bg: '#f5f3ff',
      change: total ? `${Math.round((active / total) * 100)}% of total` : '—',
      trend: null,
    },
    {
      label: 'Interviews',
      value: interviews,
      icon: Calendar,
      color: '#d97706',
      bg: '#fffbeb',
      change: `${interviewRate}% interview rate`,
      trend: 'up',
    },
    {
      label: 'Offers Received',
      value: offers,
      icon: CheckCircle2,
      color: '#16a34a',
      bg: '#f0fdf4',
      change: offers > 0 ? 'Congratulations!' : 'Keep going',
      trend: offers > 0 ? 'up' : null,
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
      {stats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>
  )
}

export default StatsGrid
