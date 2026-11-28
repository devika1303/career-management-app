

import { useState, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import {
  Plus,
  BriefcaseBusiness,
  Send,
  CalendarDays,
  Trophy,
  X,
  Pencil,
  Trash2,
  Search
} from 'lucide-react'

import AuthModal from '../components/auth/AuthModal'
import { useAuth } from '../context/AuthContext'

import {
  setApplications,
  addApplication,
  updateApplication,
  deleteApplication as deleteApplicationAction
} from '../redux/slices/jobSlices'

// Guest demo applications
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

const getAccountApplications = (email) => {
  const savedApplications = localStorage.getItem(getStorageKey(email))

  if (savedApplications) {
    try {
      const parsedApplications = JSON.parse(savedApplications)

      return Array.isArray(parsedApplications) ? parsedApplications : []
    } catch {
      return []
    }
  }

  return []
}

function JobTracker() {
  const dispatch = useDispatch()

  const applications = useSelector(
    state => state.jobs.applications
  )

  const { user, isLoggedIn } = useAuth()

  const currentEmail = user?.email?.toLowerCase() || null

  const [loadedUserEmail, setLoadedUserEmail] = useState(currentEmail)

  const [showAuthModal, setShowAuthModal] = useState(false)
  const [pendingAction, setPendingAction] = useState(null)

  const authSucceededRef = useRef(false)

  // Authentication modal handlers
  const handleAuthSuccess = () => {
    authSucceededRef.current = true
  }

  const handleAuthClose = () => {
    setShowAuthModal(false)

    if (!authSucceededRef.current) {
      setPendingAction(null)
    }

    authSucceededRef.current = false
  }

  // Load account-specific applications into Redux
  useEffect(() => {
    if (currentEmail) {
      const accountApplications = getAccountApplications(currentEmail)

      dispatch(setApplications(accountApplications))
      setLoadedUserEmail(currentEmail)
    } else {
      dispatch(
        setApplications(
          guestApplications.map(application => ({ ...application }))
        )
      )

      setLoadedUserEmail(null)
    }
  }, [currentEmail, dispatch])

  // Save Redux applications to the current account
  useEffect(() => {
    if (
      isLoggedIn &&
      currentEmail &&
      loadedUserEmail === currentEmail
    ) {
      localStorage.setItem(
        getStorageKey(currentEmail),
        JSON.stringify(applications)
      )
    }
  }, [applications, currentEmail, loadedUserEmail, isLoggedIn])

  // Run pending action after account data has loaded
  useEffect(() => {
    if (
      isLoggedIn &&
      currentEmail &&
      loadedUserEmail === currentEmail &&
      pendingAction
    ) {
      const action = pendingAction

      setPendingAction(null)
      action()
    }
  }, [
    isLoggedIn,
    currentEmail,
    loadedUserEmail,
    pendingAction
  ])

  // Form state
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    date: '',
    status: 'Applied'
  })

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }))
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingId(null)

    setFormData({
      company: '',
      role: '',
      date: '',
      status: 'Applied'
    })
  }

  // Edit application
  const handleEdit = (application) => {
    const openEditor = () => {
      const accountApplication = applications.find(
        item => item.id === application.id
      )

      if (!accountApplication) {
        alert('This application is not available in your account.')
        return
      }

      setFormData({
        company: accountApplication.company,
        role: accountApplication.role,
        date: accountApplication.date,
        status: accountApplication.status
      })

      setEditingId(accountApplication.id)
      setShowForm(true)
    }

    if (!isLoggedIn) {
      // Guest demo records cannot be edited in an account.
      // Ask the user to sign up, then start with a new application.
      setPendingAction(null)
      setShowAuthModal(true)
      return
    }

    openEditor()
  }

  // Add or update application
  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !formData.company.trim() ||
      !formData.role.trim() ||
      !formData.date
    ) {
      alert('Please fill in all required fields.')
      return
    }

    const saveApplication = () => {
      if (editingId !== null) {
        dispatch(
          updateApplication({
            id: editingId,
            ...formData,
            company: formData.company.trim(),
            role: formData.role.trim()
          })
        )
      } else {
        const newApplication = {
          id: Date.now(),
          ...formData,
          company: formData.company.trim(),
          role: formData.role.trim()
        }

        dispatch(addApplication(newApplication))
      }

      handleCloseForm()
    }

    if (!isLoggedIn) {
      setPendingAction(() => saveApplication)
      setShowAuthModal(true)
      return
    }

    saveApplication()
  }

  // Delete application
  const handleDelete = (id) => {
    if (!isLoggedIn) {
      setPendingAction(null)
      setShowAuthModal(true)
      return
    }

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (confirmDelete) {
      dispatch(deleteApplicationAction(id))

      if (editingId === id) {
        handleCloseForm()
      }
    }
  }

  // Search and filter
  const filteredApplications = applications.filter(application => {
    const matchesSearch =
      application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.role.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || application.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // Summary statistics
  const stats = [
    {
      title: 'Total Applications',
      value: applications.length,
      icon: BriefcaseBusiness,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Applied',
      value: applications.filter(app => app.status === 'Applied').length,
      icon: Send,
      color: 'bg-indigo-50 text-indigo-600'
    },
    {
      title: 'Interviews',
      value: applications.filter(app => app.status === 'Interview').length,
      icon: CalendarDays,
      color: 'bg-purple-50 text-purple-600'
    },
    {
      title: 'Offers',
      value: applications.filter(app => app.status === 'Offer').length,
      icon: Trophy,
      color: 'bg-green-50 text-green-600'
    }
  ]

  const statusStyles = {
    Applied: 'bg-blue-50 text-blue-700',
    Interview: 'bg-purple-50 text-purple-700',
    Rejected: 'bg-red-50 text-red-600',
    Offer: 'bg-green-50 text-green-700'
  }

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Job Tracker
          </h1>

          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            Organize your job applications and keep track of every opportunity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            handleCloseForm()
            setShowForm(true)
          }}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus size={18} />
          Add Application
        </button>

      </div>

      {/* Add / Edit Application Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 sm:p-6"
        >

          <div className="flex items-center justify-between gap-3 mb-5">

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {editingId !== null
                  ? 'Edit Application'
                  : 'Add New Application'}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Enter the details of your job application.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCloseForm}
              className="text-gray-500 hover:text-gray-800 shrink-0"
            >
              <X size={20} />
            </button>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Enter company name"
                className="w-full min-w-0 border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Position
              </label>

              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Enter job position"
                className="w-full min-w-0 border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date Applied
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full min-w-0 border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Application Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full min-w-0 border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Rejected">Rejected</option>
                <option value="Offer">Offer</option>
              </select>
            </div>

          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-6">

            <button
              type="button"
              onClick={handleCloseForm}
              className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
            >
              {editingId !== null
                ? 'Update Application'
                : 'Save Application'}
            </button>

          </div>

        </form>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">

        {stats.map(stat => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="min-w-0 bg-white p-4 sm:p-5 rounded-xl border border-gray-200 shadow-sm"
            >

              <div className="flex items-center justify-between gap-2">

                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <div className={`p-2 rounded-lg shrink-0 ${stat.color}`}>
                  <Icon size={20} />
                </div>

              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-4">
                {stat.value}
              </h2>

            </div>
          )
        })}

      </div>

      {/* Applications Table */}
      <div className="w-full min-w-0 bg-white rounded-xl border border-gray-200 shadow-sm p-4 sm:p-6">

        <div className="mb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            All Applications
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Review and manage your job application activity.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">

          <div className="relative flex-1 min-w-0">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by company or role..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full min-w-0 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full sm:w-auto min-w-0 border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500"
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

        {/* Horizontally Scrollable Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">

            <thead>
              <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-400">
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Position</th>
                <th className="px-4 py-3 font-medium">Date Applied</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredApplications.map(application => (
                <tr
                  key={application.id}
                  className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70 transition-colors"
                >

                  <td className="px-4 py-4 text-sm font-medium text-gray-800">
                    {application.company}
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
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${
                        statusStyles[application.status] || 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-4">

                      <button
                        type="button"
                        onClick={() => handleEdit(application)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(application.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={15} />
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No applications found. Try changing your search or filter.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>

      </div>

      {/* Login / Signup Popup */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={handleAuthClose}
        onSuccess={handleAuthSuccess}
      />

    </div>
  )
}

export default JobTracker