import React from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const TrendAreaChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={220}>
    <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e8e8e5" vertical={false} />
      <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9a9a94' }} axisLine={false} tickLine={false} />
      <YAxis tick={{ fontSize: 11, fill: '#9a9a94' }} axisLine={false} tickLine={false} />
      <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e8e8e5', fontSize: 12 }} />
      <Area type="monotone" dataKey="applied" stroke="#4f46e5" fill="#eef2ff" strokeWidth={2} name="Applied" />
      <Area
        type="monotone"
        dataKey="interviews"
        stroke="#d97706"
        fill="#fffbeb"
        strokeWidth={2}
        name="Interviews"
      />
      <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
    </AreaChart>
  </ResponsiveContainer>
)

export default TrendAreaChart
