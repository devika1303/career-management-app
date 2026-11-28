
import { useState } from 'react'
import { LogOut, LogIn } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import AuthModal from '../auth/AuthModal'

function Header() {
  const { user, isLoggedIn, logout } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)

  return (
    <>
      <header className="
        sticky top-0 z-50 w-full bg-white
        border-b border-gray-200 shadow-sm
        px-4 py-3 sm:px-5 sm:py-4 lg:px-6
        flex flex-wrap items-center justify-between gap-3
      ">

        {/* Welcome Message */}
        <div className="min-w-0 flex-1">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Welcome Back!
          </h2>

          <p className="text-xs sm:text-sm text-gray-500 truncate">
            {isLoggedIn
              ? `Logged in as ${user.email}`
              : 'You are currently exploring as a guest.'}
          </p>
        </div>

        {/* Account Actions */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">

          {isLoggedIn ? (
            <>
              <div className="
                w-8 h-8 sm:w-10 sm:h-10 rounded-full
                bg-blue-100 flex items-center justify-center
              ">
                <span className="font-semibold text-blue-700">
                  {user.email.charAt(0).toUpperCase()}
                </span>
              </div>

              <button
                type="button"
                onClick={logout}
                className="
                  flex items-center gap-1 sm:gap-2
                  text-xs sm:text-sm font-medium
                  text-red-600 hover:text-red-800 transition-colors
                "
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <span className="text-xs sm:text-sm font-medium text-gray-500">
                Guest Mode
              </span>

              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="
                  flex items-center gap-1 sm:gap-2
                  bg-indigo-600 text-white
                  px-3 py-2 sm:px-4
                  rounded-lg text-xs sm:text-sm font-medium
                  hover:bg-indigo-700 transition-colors
                "
              >
                <LogIn size={16} />
                Login
              </button>
            </>
          )}

        </div>
      </header>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  )
}

export default Header