import React from 'react'
import { AlertTriangle } from 'lucide-react'

const ErrorState = ({ message = 'Something went wrong.', onRetry }) => (
  <div className="text-center py-16 px-6">
    <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4 text-red-400">
      <AlertTriangle size={26} strokeWidth={1.5} />
    </div>
    <h3 className="text-[15px] font-bold text-gray-700 mb-1.5">Couldn't load this page</h3>
    <p className="text-[13px] text-gray-400 max-w-xs mx-auto mb-5">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn btn-secondary">
        Try again
      </button>
    )}
  </div>
)

export default ErrorState
