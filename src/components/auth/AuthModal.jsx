
import { useState, useEffect } from 'react'
import { X, BriefcaseBusiness } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

function AuthModal({ isOpen, onClose, onSuccess }) {
  const { login, signup } = useAuth()

  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  // Reset modal whenever it opens
  useEffect(() => {
    if (isOpen) {
      setMode('login')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setError('')
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    let result

    if (mode === 'signup') {
      if (password !== confirmPassword) {
        setError('Passwords do not match.')
        return
      }

      result = signup(email.trim(), password)
    } else {
      result = login(email.trim(), password)
    }

    if (!result.success) {
      setError(result.message)
      return
    }

    setEmail('')
    setPassword('')
    setConfirmPassword('')
    setError('')

    onSuccess?.()
    onClose()
  }

  const changeMode = () => {
    setMode(prev => prev === 'login' ? 'signup' : 'login')
    setError('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-xl">

        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
        >
          <X size={22} />
        </button>

        <div className="mb-6 text-center">

          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100">
            <BriefcaseBusiness className="text-indigo-600" size={25} />
          </div>

          <h2 className="text-2xl font-bold text-gray-800">
            {mode === 'login' ? 'Welcome Back!' : 'Create Your Account'}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {mode === 'login'
              ? 'Log in to save your career progress.'
              : 'Sign up to start managing your career.'}
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              minLength={6}
              required
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                required
              />
            </div>
          )}

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            {mode === 'login' ? 'Log In' : 'Create Account'}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          {mode === 'login'
            ? "Don't have an account?"
            : 'Already have an account?'}

          <button
            type="button"
            onClick={changeMode}
            className="ml-1 font-semibold text-indigo-600 hover:text-indigo-800"
          >
            {mode === 'login' ? 'Sign Up' : 'Log In'}
          </button>
        </p>

      </div>
    </div>
  )
}

export default AuthModal