import React from 'react'
import { motion } from 'framer-motion'

const EmptyState = ({ icon: IconComp, title, description, actionLabel, onAction }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25 }}
    className="text-center py-16 px-6"
  >
    {IconComp && (
      <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-4 text-gray-300">
        <IconComp size={28} strokeWidth={1.5} />
      </div>
    )}
    <h3 className="text-[15px] font-bold text-gray-700 mb-1.5">{title}</h3>
    {description && <p className="text-[13px] text-gray-400 max-w-xs mx-auto mb-5">{description}</p>}
    {actionLabel && onAction && (
      <button onClick={onAction} className="btn btn-primary">
        {actionLabel}
      </button>
    )}
  </motion.div>
)

export default EmptyState
