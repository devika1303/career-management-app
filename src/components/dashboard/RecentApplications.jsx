
import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../../context/AuthContext'

const guestApplications = [
  {
    id: 1,
    company: 'Google',
    role: 'Frontend Developer',
    date: '2026-11-12',
    status: 'Interview'
  },
  {
    id: 2,
    company: 'Infosys',
    role: 'React Developer',
    date: '2026-11-10',
    status: 'Applied'
  },
  {
    id: 3,
    company: 'TCS',
    role: 'Web Developer',
    date: '2026-11-08',
    status: 'Rejected'
  },
  {
    id: 4,
    company: 'Wipro',
    role: 'Junior Developer',
    date: '2026-11-06',
    status: 'Offer'
  }
]

const getStorageKey = (email) => {
  return `careerOS_applications_${encodeURIComponent(email.toLowerCase())}`
}

const getApplications = (email) => {
  if (!email) {
    return guestApplications
  }

  const savedApplications = localStorage.getItem(getStorageKey(email))

  if (!savedApplications) {
    return []
  }

  try {
    return JSON.parse(savedApplications)
  } catch {
    return []
  }
}

function RecentApplications() {
  const { user, isLoggedIn } = useAuth()

  const currentEmail = isLoggedIn ? user?.email : null

  const [applications, setApplications] = useState(() =>
    getApplications(currentEmail)
  )

  useEffect(() => {
    setApplications(getApplications(currentEmail))
  }, [currentEmail])

  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3)

  const statusStyles = {
    Interview: 'bg-purple-50 text-purple-700',
    Applied: 'bg-blue-50 text-blue-700',
    Rejected: 'bg-red-50 text-red-600',
    Offer: 'bg-green-50 text-green-700'
  }

  return (
    <div className="
      w-full min-w-0 bg-white
      rounded-xl border border-gray-200 shadow-sm
      p-4 sm:p-6 mt-6
    ">

      {/* Section Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-5">

        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Latest Applications
          </h2>

          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            A quick overview of your recent job activity
          </p>
        </div>

        <Link
          to="/jobs"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors self-start"
        >
          View all
        </Link>

      </div>

      {/* Responsive Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">

          <thead>
            <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-400">
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Position</th>
              <th className="px-4 py-3">Date Applied</th>
              <th className="px-4 py-3">Application Status</th>
            </tr>
          </thead>

          <tbody>
            {recentApplications.map(application => (
              <tr
                key={application.id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70 transition-colors"
              >
                <td className="px-4 py-4">
                  <span className="font-medium text-gray-800 text-sm">
                    {application.company}
                  </span>
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {application.role}
                </td>

                <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                  {new Date(application.date + 'T00:00:00').toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${
                      statusStyles[application.status] || 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}

            {recentApplications.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  className="px-4 py-10 text-center text-sm text-gray-500"
                >
                  No applications added yet. Start tracking your job applications!
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

    </div>
  )
}

export default RecentApplications