import React from 'react'
import { ACTIVITY_FEED } from '../../constants/sampleData'

const ActivityFeed = () => (
  <div className="card">
    <div className="px-5 pt-4.5 pt-[18px]">
      <h3 className="text-sm font-bold text-gray-900">Recent Activity</h3>
    </div>
    <div className="px-5 pb-5 pt-2">
      {ACTIVITY_FEED.map((a) => (
        <div key={a.id} className="flex gap-3 py-3 border-b border-surface-border last:border-b-0">
          <span className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: a.color }} />
          <div className="flex-1">
            <p className="text-[13px] text-gray-900 leading-relaxed">{a.text}</p>
            <p className="text-[11.5px] text-gray-400 mt-0.5">{a.time}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)

export default ActivityFeed
