
import { useState, useEffect } from 'react'

import StatCard from '../components/dashboard/StatCard'
import RecentApplications from '../components/dashboard/RecentApplications'
import QuickActions from '../components/dashboard/QuickActions'
import { useAuth } from '../context/AuthContext'

import {
  Briefcase,
  CalendarDays,
  Trophy,
  UserRound
} from 'lucide-react'

const guestApplications = [
  { company: 'Google', status: 'Interview' },
  { company: 'Infosys', status: 'Applied' },
  { company: 'TCS', status: 'Rejected' },
  { company: 'Wipro', status: 'Offer' }
]

const getApplications = (email) => {
  if (!email) {
    return guestApplications
  }

  const storageKey = `careerOS_applications_${encodeURIComponent(
    email.toLowerCase()
  )}`

  const savedApplications = localStorage.getItem(storageKey)

  if (!savedApplications) {
    return []
  }

  try {
    return JSON.parse(savedApplications)
  } catch {
    return []
  }
}

function Dashboard() {
  const { user, isLoggedIn } = useAuth()

  const [applications, setApplications] = useState(() =>
    getApplications(isLoggedIn ? user?.email : null)
  )

  useEffect(() => {
    const currentApplications = getApplications(
      isLoggedIn ? user?.email : null
    )

    setApplications(currentApplications)
  }, [user?.email, isLoggedIn])

  const totalApplications = applications.length

  const interviews = applications.filter(
    application => application.status?.toLowerCase() === 'interview'
  ).length

  const offers = applications.filter(
    application => application.status?.toLowerCase() === 'offer'
  ).length

  const applied = applications.filter(
    application => application.status?.toLowerCase() === 'applied'
  ).length

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* Dashboard Heading */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Career Overview
        </h1>

        <p className="text-sm text-gray-500 leading-relaxed">
          Track your job search progress, applications and career goals in one place.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">

        <StatCard
          title="Total Applications"
          value={totalApplications}
          description="Applications submitted"
          icon={Briefcase}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Interviews Scheduled"
          value={interviews}
          description="Upcoming opportunities"
          icon={CalendarDays}
          color="bg-purple-100 text-purple-600"
        />

        <StatCard
          title="Offers Received"
          value={offers}
          description="Offers from employers"
          icon={Trophy}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title="Applications in Progress"
          value={applied}
          description="Applications awaiting updates"
          icon={UserRound}
          color="bg-orange-100 text-orange-600"
        />

      </div>

      {/* Recent Applications */}
      <RecentApplications />

      {/* Quick Actions */}
      <QuickActions />

    </div>
  )
}

export default Dashboard