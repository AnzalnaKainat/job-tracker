import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Briefcase, BarChart3, Settings, LogOut } from 'lucide-react'
import { ROUTES } from '../../constants'
import { useAuth } from '../../hooks/useAuth'
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux'
import { closeSidebar } from '../../redux/slices/uiSlice'
import { getInitials } from '../../utils/formatters'

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.JOBS, label: 'Applications', icon: Briefcase },
  { to: ROUTES.ANALYTICS, label: 'Analytics', icon: BarChart3 },
  { to: ROUTES.SETTINGS, label: 'Settings', icon: Settings },
]

const Sidebar = () => {
  const { user, logout } = useAuth()
  const dispatch = useAppDispatch()
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen)
  const navigate = useNavigate()

  const handleNav = () => dispatch(closeSidebar())

  const handleLogout = () => {
    logout()
    navigate(ROUTES.LANDING)
  }

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[99] md:hidden"
          onClick={() => dispatch(closeSidebar())}
        />
      )}
      <nav
        className={`fixed top-0 left-0 h-screen w-60 bg-white border-r border-surface-border flex flex-col z-[100] transition-transform duration-250 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="px-5 pt-5 pb-3 flex items-center gap-2.5 border-b border-surface-border">
          <div className="w-7.5 h-7.5 w-[30px] h-[30px] rounded-lg bg-gradient-to-br from-accent-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            J
          </div>
          <span className="text-[15px] font-extrabold text-gray-900 tracking-tight">JobFlow</span>
        </div>

        <div className="px-2.5 py-3 flex-1 overflow-y-auto">
          <div className="px-2.5 mb-1.5 text-[10px] font-bold tracking-wider text-gray-400 uppercase">
            Navigation
          </div>
          {NAV_ITEMS.map(({ to, label, icon: IconComp }) => (
            <NavLink
              key={to}
              to={to}
              onClick={handleNav}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors mb-0.5 ${
                  isActive
                    ? 'bg-accent-50 text-accent-600 font-semibold'
                    : 'text-gray-600 hover:bg-surface-subtle hover:text-gray-900'
                }`
              }
            >
              <IconComp size={16} />
              {label}
            </NavLink>
          ))}
        </div>

        <div className="px-2.5 py-3 border-t border-surface-border">
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-surface-subtle transition-colors">
            <div className="w-7.5 h-7.5 w-[30px] h-[30px] rounded-full bg-gradient-to-br from-accent-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {getInitials(user?.name || 'User')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold text-gray-900 truncate">{user?.name}</div>
              <div className="text-[11px] text-gray-400">{user?.role || 'Job Seeker'}</div>
            </div>
            <button
              onClick={handleLogout}
              title="Log out"
              className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors flex-shrink-0"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Sidebar
