import React from 'react'
import { useNavigate } from 'react-router-dom'
import CompanyLogo from '../common/CompanyLogo'
import Badge from '../common/Badge'
import { daysAgo } from '../../utils/formatters'
import { ROUTES } from '../../constants'

const RecentApplications = ({ jobs }) => {
  const navigate = useNavigate()

  return (
    <div className="card">
      <div className="px-5 pt-4.5 pt-[18px] flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900">Recent Applications</h3>
        <button onClick={() => navigate(ROUTES.JOBS)} className="btn btn-ghost text-xs px-2 py-1">
          View all →
        </button>
      </div>
      <div className="pt-2">
        {jobs.slice(0, 5).map((job) => (
          <div
            key={job.id}
            className="flex items-center gap-3 px-5 py-2.5 border-b border-surface-border last:border-b-0 hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={() => navigate(ROUTES.JOBS)}
          >
            <CompanyLogo name={job.company} color={job.color} size={32} />
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] font-semibold text-gray-900 truncate">{job.title}</div>
              <div className="text-xs text-gray-500">
                {job.company} · {job.location}
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <Badge status={job.status} />
              <span className="text-[11px] text-gray-400">{daysAgo(job.applied)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentApplications
