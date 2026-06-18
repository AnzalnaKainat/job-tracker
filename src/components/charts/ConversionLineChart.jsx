import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const ConversionLineChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={220}>
    <LineChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e8e8e5" vertical={false} />
      <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9a9a94' }} axisLine={false} tickLine={false} />
      <YAxis tick={{ fontSize: 11, fill: '#9a9a94' }} axisLine={false} tickLine={false} />
      <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e8e8e5', fontSize: 12 }} />
      <Line type="monotone" dataKey="applied" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4, fill: '#4f46e5' }} name="Applied" />
      <Line type="monotone" dataKey="interviews" stroke="#d97706" strokeWidth={2} dot={{ r: 4, fill: '#d97706' }} name="Interviews" />
      <Line type="monotone" dataKey="offers" stroke="#16a34a" strokeWidth={2} dot={{ r: 4, fill: '#16a34a' }} name="Offers" />
      <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
    </LineChart>
  </ResponsiveContainer>
)

export default ConversionLineChart
