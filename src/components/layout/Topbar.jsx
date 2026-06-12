import React from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, Search, Bell } from 'lucide-react'
import { useAppDispatch } from '../../hooks/useRedux'
import { toggleSidebar } from '../../redux/slices/uiSlice'
import { useJobs } from '../../hooks/useJobs'
import { ROUTES } from '../../constants'

const PAGE_TITLES = {
  [ROUTES.DASHBOARD]: 'Dashboard',
  [ROUTES.JOBS]: 'Applications',
  [ROUTES.ANALYTICS]: 'Analytics',
  [ROUTES.SETTINGS]: 'Settings',
}

const Topbar = () => {
  const dispatch = useAppDispatch()
  const location = useLocation()
  const { filters, setSearch } = useJobs()
  const title = PAGE_TITLES[location.pathname] || ''
  const showSearch = location.pathname === ROUTES.JOBS

  return (
    <header className="bg-white border-b border-surface-border h-[58px] px-7 flex items-center gap-4 sticky top-0 z-50">
      <button
        className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 hover:bg-surface-subtle"
        onClick={() => dispatch(toggleSidebar())}
      >
        <Menu size={20} />
      </button>
      <h1 className="text-[16px] font-bold text-gray-900 flex-1">{title}</h1>

      {showSearch && (
        <div className="hidden md:flex items-center gap-2 bg-surface-subtle border border-surface-border rounded-lg px-3 py-1.5 w-60 focus-within:border-accent-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-accent-50 transition-all">
          <Search size={14} className="text-gray-400 flex-shrink-0" />
          <input
            placeholder="Search applications..."
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-[13px] text-gray-900 w-full placeholder:text-gray-400"
          />
        </div>
      )}

      <div className="relative">
        <button className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 hover:bg-surface-subtle transition-colors">
          <Bell size={18} />
        </button>
        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
      </div>
    </header>
  )
}

export default Topbar
