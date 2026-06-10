import React from 'react'

export const SkeletonLine = ({ width = '100%', height = 14, className = '' }) => (
  <div className={`skeleton rounded-md ${className}`} style={{ width, height }} />
)

export const SkeletonCard = () => (
  <div className="card p-5">
    <SkeletonLine width="40%" height={11} className="mb-3" />
    <SkeletonLine width="60%" height={28} className="mb-2" />
    <SkeletonLine width="50%" height={11} />
  </div>
)

export const SkeletonStatsGrid = ({ count = 4 }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
)

export const SkeletonTableRow = () => (
  <tr>
    <td className="px-4 py-3.5">
      <div className="flex items-center gap-2.5">
        <div className="skeleton w-8 h-8 rounded-lg flex-shrink-0" />
        <div className="flex-1">
          <SkeletonLine width="70%" height={13} className="mb-1.5" />
          <SkeletonLine width="50%" height={11} />
        </div>
      </div>
    </td>
    <td className="px-4 py-3.5">
      <SkeletonLine width={70} height={20} />
    </td>
    <td className="px-4 py-3.5">
      <SkeletonLine width={60} height={20} />
    </td>
    <td className="px-4 py-3.5">
      <SkeletonLine width={80} height={13} />
    </td>
    <td className="px-4 py-3.5">
      <SkeletonLine width={70} height={13} />
    </td>
  </tr>
)

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="rounded-xl2 border border-surface-border overflow-hidden">
    <table className="w-full">
      <tbody>
        {Array.from({ length: rows }).map((_, i) => (
          <SkeletonTableRow key={i} />
        ))}
      </tbody>
    </table>
  </div>
)

export default SkeletonLine
