import React from 'react'
import { ArrowUp } from 'lucide-react'

const StatCard = ({ icon: IconComp, label, value, change, trend, color = '#4f46e5', bg = '#eef2ff' }) => (
  <div className="card p-4.5 p-[18px] hover:-translate-y-0.5 hover:shadow-cardHover transition-all duration-200">
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
      style={{ background: bg }}
    >
      <IconComp size={16} color={color} />
    </div>
    <div className="text-[28px] font-extrabold text-gray-900 tracking-tight leading-none mb-1">{value}</div>
    <div className="text-[11.5px] font-semibold text-gray-400 uppercase tracking-wide mb-2">{label}</div>
    {change && (
      <div
        className={`text-[11.5px] font-semibold flex items-center gap-1 ${
          trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-400'
        }`}
      >
        {trend === 'up' && <ArrowUp size={11} />}
        {change}
      </div>
    )}
  </div>
)

export default StatCard
