import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import StatsGrid from '../components/dashboard/StatsGrid'
import RecentApplications from '../components/dashboard/RecentApplications'
import ActivityFeed from '../components/dashboard/ActivityFeed'
import TrendAreaChart from '../components/charts/TrendAreaChart'
import StatusPieChart from '../components/charts/StatusPieChart'
import Modal from '../components/common/Modal'
import JobForm from '../components/forms/JobForm'
import Button from '../components/common/Button'
import { SkeletonStatsGrid } from '../components/common/Skeleton'
import { useJobs } from '../hooks/useJobs'
import { useAnalytics } from '../hooks/useAnalytics'
import { useAppSelector } from '../hooks/useRedux'
import { useAuth } from '../hooks/useAuth'

const DashboardPage = () => {
  const { jobs, addJob } = useJobs()
  const { user } = useAuth()
  const [showAdd, setShowAdd] = useState(false)
  const isLoading = useAppSelector((state) => state.jobs.status === 'loading')
  const { monthlyTrend } = useAnalytics()
  const firstName = user?.name?.split(' ')[0] || 'there'

  if (isLoading && jobs.length === 0) {
    return (
      <div className="page-transition">
        <SkeletonStatsGrid />
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-[22px] font-extrabold text-gray-900 tracking-tight mb-1">
            Good morning, {firstName} 👋
          </h1>
          <p className="text-[13.5px] text-gray-500">Here's your job search overview.</p>
        </div>
        <Button icon={Plus} onClick={() => setShowAdd(true)}>
          Add Application
        </Button>
      </div>

      <StatsGrid jobs={jobs} />

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5 mb-5">
        <div className="card">
          <div className="px-5 pt-4.5 pt-[18px]">
            <h3 className="text-sm font-bold text-gray-900">Applications Over Time</h3>
          </div>
          <div className="px-5 pb-5 pt-3">
            <TrendAreaChart data={monthlyTrend} />
          </div>
        </div>
        <div className="card">
          <div className="px-5 pt-4.5 pt-[18px]">
            <h3 className="text-sm font-bold text-gray-900">Status Breakdown</h3>
          </div>
          <div className="px-5 pb-5 pt-3">
            <StatusPieChart jobs={jobs} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5">
        <RecentApplications jobs={jobs} />
        <ActivityFeed />
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Application">
        <JobForm onSubmit={(data) => { addJob(data); setShowAdd(false) }} onCancel={() => setShowAdd(false)} />
      </Modal>
    </div>
  )
}

export default DashboardPage
