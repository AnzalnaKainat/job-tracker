import React from 'react'
import CompanyLogo from '../../components/common/CompanyLogo'
import { JOB_STATUSES, WORK_TYPE_CLASSES } from '../../constants'

const COL_STYLES = {
  Applied: { bg: '#f0f9ff', col: '#0ea5e9' },
  Screening: { bg: '#faf5ff', col: '#a855f7' },
  Interview: { bg: '#fffbeb', col: '#d97706' },
  Offer: { bg: '#f0fdf4', col: '#16a34a' },
  Rejected: { bg: '#fef2f2', col: '#dc2626' },
  Withdrawn: { bg: '#f9fafb', col: '#6b7280' },
}

const JobKanban = ({ jobs, onEdit }) => (
  <div className="flex gap-4 overflow-x-auto pb-2">
    {JOB_STATUSES.map((status) => {
      const colJobs = jobs.filter((j) => j.status === status)
      const style = COL_STYLES[status]
      return (
        <div key={status} className="w-64 flex-shrink-0">
          <div
            className="px-3.5 py-2.5 rounded-t-lg flex items-center justify-between mb-2"
            style={{ background: style.bg }}
          >
            <span className="text-xs font-bold uppercase tracking-wide" style={{ color: style.col }}>
              {status}
            </span>
            <span
              className="text-[11px] font-bold rounded-full px-1.5 py-0.5"
              style={{ background: style.bg, color: style.col }}
            >
              {colJobs.length}
            </span>
          </div>

          {colJobs.length === 0 && (
            <div className="py-5 px-3.5 text-center text-gray-400 text-xs bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
              No applications
            </div>
          )}

          {colJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => onEdit(job)}
              className="bg-white border border-surface-border rounded-lg p-3.5 mb-2 cursor-pointer shadow-card hover:shadow-cardHover hover:-translate-y-0.5 hover:border-gray-300 transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <CompanyLogo name={job.company} color={job.color} size={24} />
                <span className="text-[11px] text-gray-400 font-medium">{job.company}</span>
              </div>
              <div className="text-[13.5px] font-bold text-gray-900 mb-2 leading-snug">{job.title}</div>
              <div className="flex items-center gap-2 text-[11px] text-gray-400">
                <span
                  className={`inline-flex px-1.5 py-0.5 rounded-md border text-[10.5px] font-semibold ${
                    WORK_TYPE_CLASSES[job.type] || ''
                  }`}
                >
                  {job.type}
                </span>
                {job.salary && <span>{job.salary}</span>}
              </div>
            </div>
          ))}
        </div>
      )
    })}
  </div>
)

export default JobKanban
