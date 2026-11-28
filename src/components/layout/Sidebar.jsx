
import { NavLink } from 'react-router'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  BookOpen
} from 'lucide-react'

function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Job Tracker', path: '/jobs', icon: BriefcaseBusiness },
    { name: 'Resume Builder', path: '/resume', icon: FileText },
    { name: 'Interview Prep', path: '/interview', icon: BookOpen }
  ]

  return (
    <aside className="
      w-full shrink-0 bg-white border-b border-gray-200 p-3
      flex flex-col
      sm:w-20 sm:h-screen sm:sticky sm:top-0
      sm:border-b-0 sm:border-r sm:p-3
      lg:w-64 lg:p-5
    ">

      <h1 className="
        text-xl font-bold text-blue-600 mb-3 text-center
        sm:text-sm sm:mb-6
        lg:text-2xl lg:text-left lg:mb-10
      ">
        <span className="sm:hidden lg:inline">Career OS</span>
        <span className="hidden sm:inline lg:hidden">CO</span>
      </h1>

      <nav className="
        flex gap-2 overflow-x-auto
        sm:flex-col sm:overflow-x-visible
      ">
        {navItems.map(item => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={item.name}
              className={({ isActive }) =>
                `flex shrink-0 items-center justify-center gap-2 px-3 py-3 rounded-lg font-medium transition-colors
                sm:justify-center sm:px-2
                lg:justify-start lg:px-4
                ${
                  isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <Icon size={20} className="shrink-0" />
              <span className="text-sm sm:hidden lg:inline">
                {item.name}
              </span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar