import React from 'react'
import { Edit2, Trash2 } from 'lucide-react'
import CompanyLogo from '../../components/common/CompanyLogo'
import Badge from '../../components/common/Badge'
import { WORK_TYPE_CLASSES } from '../../constants'
import { formatDate, daysAgo } from '../../utils/formatters'

const JobTable = ({ jobs, onEdit, onDelete }) => (
  <div className="rounded-xl2 border border-surface-border overflow-x-auto">
    <table className="w-full border-collapse">
      <thead>
        <tr>
          {['Position', 'Status', 'Type', 'Salary', 'Applied', ''].map((h) => (
            <th
              key={h}
              className="text-[11px] font-bold text-gray-400 uppercase tracking-wide px-4 py-2.5 bg-surface-subtle border-b border-surface-border text-left whitespace-nowrap"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {jobs.map((job) => (
          <tr key={job.id} className="hover:bg-gray-50 transition-colors">
            <td className="px-4 py-3.5 border-b border-surface-border">
              <div className="flex items-center gap-2.5">
                <CompanyLogo name={job.company} color={job.color} size={32} />
                <div>
                  <div className="text-[13.5px] font-semibold text-gray-900">{job.title}</div>
                  <div className="text-xs text-gray-500">
                    {job.company} · {job.location}
                  </div>
                </div>
              </div>
            </td>
            <td className="px-4 py-3.5 border-b border-surface-border">
              <Badge status={job.status} />
            </td>
            <td className="px-4 py-3.5 border-b border-surface-border">
              <span
                className={`inline-flex text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                  WORK_TYPE_CLASSES[job.type] || ''
                }`}
              >
                {job.type}
              </span>
            </td>
            <td className="px-4 py-3.5 border-b border-surface-border text-[12.5px] text-gray-600 font-medium">
              {job.salary || '—'}
            </td>
            <td className="px-4 py-3.5 border-b border-surface-border">
              <div className="text-[12.5px] text-gray-400">{formatDate(job.applied)}</div>
              <div className="text-[11px] text-gray-300">{daysAgo(job.applied)}</div>
            </td>
            <td className="px-4 py-3.5 border-b border-surface-border">
              <div className="flex gap-1">
                <button
                  onClick={() => onEdit(job)}
                  title="Edit"
                  className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  onClick={() => onDelete(job)}
                  title="Delete"
                  className="w-7 h-7 flex items-center justify-center rounded-md text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default JobTable
