import React from 'react'
import { JOB_STATUSES, STATUS_COLORS } from '../../constants'

const FunnelChart = ({ jobs }) => {
  const total = jobs.length || 1
  return (
    <div>
      {JOB_STATUSES.map((status) => {
        const value = jobs.filter((j) => j.status === status).length
        const pct = Math.round((value / total) * 100)
        return (
          <div key={status} className="mb-3">
            <div className="flex justify-between mb-1 text-xs">
              <span className="font-semibold text-gray-900">{status}</span>
              <span className="text-gray-400">
                {value} ({pct}%)
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${Math.max(pct, 0)}%`, background: STATUS_COLORS[status] }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FunnelChart
