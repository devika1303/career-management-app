
import { Link } from 'react-router'
import {
  BriefcaseBusiness,
  FileText,
  MessageSquare,
  ArrowUpRight
} from 'lucide-react'

function QuickActions() {
  const actions = [
    {
      title: 'Track Applications',
      description: 'Manage your job applications and monitor their progress.',
      icon: BriefcaseBusiness,
      color: 'bg-blue-50 text-blue-600',
      path: '/jobs'
    },
    {
      title: 'Build Your Resume',
      description: 'Create, update and maintain your professional resume.',
      icon: FileText,
      color: 'bg-purple-50 text-purple-600',
      path: '/resume'
    },
    {
      title: 'Prepare for Interviews',
      description: 'Practice interview questions and track your preparation.',
      icon: MessageSquare,
      color: 'bg-green-50 text-green-600',
      path: '/interview'
    }
  ]

  return (
    <div className="mt-6 sm:mt-8">

      {/* Section Heading */}
      <div className="mb-4 sm:mb-5">
        <h2 className="text-lg font-semibold text-gray-800">
          Quick Actions
        </h2>

        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Pick up where your career preparation needs you most.
        </p>
      </div>

      {/* Responsive Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">

        {actions.map(action => {
          const Icon = action.icon

          return (
            <Link
              key={action.title}
              to={action.path}
              className="
                group min-w-0 bg-white
                p-4 sm:p-5
                rounded-xl border border-gray-200 shadow-sm
                hover:shadow-md hover:border-indigo-200
                transition-all duration-200
              "
            >

              <div className="flex items-start justify-between">

                <div className={`p-3 rounded-lg ${action.color}`}>
                  <Icon size={21} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-gray-400 group-hover:text-indigo-600 transition-colors"
                />

              </div>

              <h3 className="text-base font-semibold text-gray-800 mt-4">
                {action.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                {action.description}
              </p>

            </Link>
          )
        })}

      </div>
    </div>
  )
}

export default QuickActions