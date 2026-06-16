import React from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { STATUS_COLORS } from '../../constants'

const StatusPieChart = ({ jobs }) => {
  const data = Object.keys(STATUS_COLORS)
    .map((status) => ({ name: status, value: jobs.filter((j) => j.status === status).length }))
    .filter((d) => d.value > 0)

  if (data.length === 0) {
    return <div className="h-[220px] flex items-center justify-center text-sm text-gray-400">No data yet</div>
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} dataKey="value">
          {data.map((d) => (
            <Cell key={d.name} fill={STATUS_COLORS[d.name]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e8e8e5', fontSize: 12 }} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default StatusPieChart
