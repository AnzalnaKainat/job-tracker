import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const MonthlyBarChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={240}>
    <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e8e8e5" vertical={false} />
      <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9a9a94' }} axisLine={false} tickLine={false} />
      <YAxis tick={{ fontSize: 11, fill: '#9a9a94' }} axisLine={false} tickLine={false} />
      <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e8e8e5', fontSize: 12 }} />
      <Bar dataKey="applied" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Applied" />
      <Bar dataKey="interviews" fill="#d97706" radius={[4, 4, 0, 0]} name="Interviews" />
      <Bar dataKey="offers" fill="#16a34a" radius={[4, 4, 0, 0]} name="Offers" />
      <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
    </BarChart>
  </ResponsiveContainer>
)

export default MonthlyBarChart
