import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const TYPE_COLORS = { Remote: '#4f46e5', Hybrid: '#d97706', Onsite: '#16a34a' }

const WorkTypePieChart = ({ jobs }) => {
  const data = Object.keys(TYPE_COLORS)
    .map((type) => ({ name: type, value: jobs.filter((j) => j.type === type).length, fill: TYPE_COLORS[type] }))
    .filter((d) => d.value > 0)

  if (data.length === 0) {
    return <div className="h-[240px] flex items-center justify-center text-sm text-gray-400">No data yet</div>
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          outerRadius={80}
          paddingAngle={4}
          dataKey="value"
          label={({ name, value }) => `${name}: ${value}`}
        >
          {data.map((d) => (
            <Cell key={d.name} fill={d.fill} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e8e8e5', fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default WorkTypePieChart
