import React from 'react'
import { List, LayoutGrid, Search } from 'lucide-react'
import { JOB_STATUSES } from '../../constants'

const JobFilters = ({ filters, setSearch, setStatusFilter, setSortBy, resetFilters, viewMode, setViewMode }) => (
  <div className="flex items-center gap-2.5 flex-wrap mb-5">
    <div className="flex items-center gap-2 bg-surface-subtle border border-surface-border rounded-lg px-3 py-1.5 w-56 focus-within:border-accent-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-accent-50 transition-all">
      <Search size={14} className="text-gray-400 flex-shrink-0" />
      <input
        placeholder="Search..."
        value={filters.search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-transparent border-none outline-none text-[13px] text-gray-900 w-full placeholder:text-gray-400"
      />
    </div>

    {['All', ...JOB_STATUSES].map((s) => (
      <button
        key={s}
        onClick={() => setStatusFilter(s)}
        className={`px-3 py-1.5 rounded-full border-[1.5px] text-xs font-semibold transition-colors ${
          filters.status === s
            ? 'border-accent-500 bg-accent-50 text-accent-600'
            : 'border-surface-border bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900'
        }`}
      >
        {s}
      </button>
    ))}

    <div className="ml-auto flex items-center gap-2">
      {(filters.search || filters.status !== 'All' || filters.sortBy !== 'date') && (
        <button onClick={resetFilters} className="text-xs font-semibold text-gray-400 hover:text-gray-700 px-2">
          Reset
        </button>
      )}
      <select
        value={filters.sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="input py-1.5 px-2.5 text-xs w-auto appearance-none pr-7"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%239a9a94' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 8px center',
        }}
      >
        <option value="date">Sort: Date</option>
        <option value="company">Sort: Company</option>
        <option value="status">Sort: Status</option>
      </select>

      <div className="flex gap-1 bg-surface-subtle rounded-lg p-1 border border-surface-border">
        <button
          onClick={() => setViewMode('table')}
          className={`w-8 h-7 flex items-center justify-center rounded-md transition-colors ${
            viewMode === 'table' ? 'bg-white text-accent-600 shadow-sm' : 'text-gray-500'
          }`}
        >
          <List size={15} />
        </button>
        <button
          onClick={() => setViewMode('grid')}
          className={`w-8 h-7 flex items-center justify-center rounded-md transition-colors ${
            viewMode === 'grid' ? 'bg-white text-accent-600 shadow-sm' : 'text-gray-500'
          }`}
        >
          <LayoutGrid size={15} />
        </button>
      </div>
    </div>
  </div>
)

export default JobFilters
