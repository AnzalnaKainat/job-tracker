import React from 'react'
import MonthlyBarChart from '../components/charts/MonthlyBarChart'
import WorkTypePieChart from '../components/charts/WorkTypePieChart'
import FunnelChart from '../components/charts/FunnelChart'
import ConversionLineChart from '../components/charts/ConversionLineChart'
import { SkeletonStatsGrid } from '../components/common/Skeleton'
import { useJobs } from '../hooks/useJobs'
import { useAnalytics } from '../hooks/useAnalytics'

const AnalyticsPage = () => {
  const { jobs, isLoading } = useJobs()
  const { monthlyTrend } = useAnalytics()
  const total = jobs.length || 1

  const interviewRate = Math.round(
    (jobs.filter((j) => ['Interview', 'Offer'].includes(j.status)).length / total) * 100
  )
  const offerRate = Math.round((jobs.filter((j) => j.status === 'Offer').length / total) * 100)
  const activePipeline = jobs.filter((j) => !['Rejected', 'Withdrawn'].includes(j.status)).length

  if (isLoading && jobs.length === 0) {
    return <SkeletonStatsGrid />
  }

  const stats = [
    { label: 'Total Applied', value: jobs.length, color: '#4f46e5' },
    { label: 'Interview Rate', value: `${interviewRate}%`, color: '#d97706' },
    { label: 'Offer Rate', value: `${offerRate}%`, color: '#16a34a' },
    { label: 'Active Pipeline', value: activePipeline, color: '#7c3aed' },
  ]

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[22px] font-extrabold text-gray-900 tracking-tight mb-1">Analytics</h1>
        <p className="text-[13.5px] text-gray-500">Insights into your job search performance.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="card p-[18px]">
            <div className="text-[28px] font-extrabold tracking-tight" style={{ color: s.color }}>
              {s.value}
            </div>
            <div className="text-[11.5px] font-semibold text-gray-400 uppercase tracking-wide mt-2">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5 mb-5">
        <div className="card">
          <div className="px-5 pt-4.5 pt-[18px]">
            <h3 className="text-sm font-bold text-gray-900">Monthly Application Trend</h3>
          </div>
          <div className="px-5 pb-5 pt-3">
            <MonthlyBarChart data={monthlyTrend} />
          </div>
        </div>
        <div className="card">
          <div className="px-5 pt-4.5 pt-[18px]">
            <h3 className="text-sm font-bold text-gray-900">Work Type Split</h3>
          </div>
          <div className="px-5 pb-5 pt-3">
            <WorkTypePieChart jobs={jobs} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card">
          <div className="px-5 pt-4.5 pt-[18px]">
            <h3 className="text-sm font-bold text-gray-900">Application Funnel</h3>
          </div>
          <div className="p-5">
            <FunnelChart jobs={jobs} />
          </div>
        </div>
        <div className="card">
          <div className="px-5 pt-4.5 pt-[18px]">
            <h3 className="text-sm font-bold text-gray-900">Interview Conversion</h3>
          </div>
          <div className="px-5 pb-5 pt-3">
            <ConversionLineChart data={monthlyTrend} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage
