
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  // Registered accounts
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('careerOS_users')

    try {
      return savedUsers ? JSON.parse(savedUsers) : []
    } catch {
      return []
    }
  })

  // Current logged-in user
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('careerOS_user')

    try {
      return savedUser ? JSON.parse(savedUser) : null
    } catch {
      return null
    }
  })

  // Signup
  const signup = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = users.find(
      (item) => item.email === normalizedEmail
    )

    if (existingUser) {
      return {
        success: false,
        message: 'This email is already registered. Please log in.'
      }
    }

    const newUser = {
      email: normalizedEmail,
      password
    }

    const updatedUsers = [...users, newUser]

    localStorage.setItem(
      'careerOS_users',
      JSON.stringify(updatedUsers)
    )

    setUsers(updatedUsers)

    const userData = { email: normalizedEmail }

    localStorage.setItem(
      'careerOS_user',
      JSON.stringify(userData)
    )

    setUser(userData)

    return { success: true }
  }

  // Login
  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = users.find(
      (item) => item.email === normalizedEmail
    )

    if (!existingUser) {
      return {
        success: false,
        message: 'Account not found. Please sign up first.'
      }
    }

    if (existingUser.password !== password) {
      return {
        success: false,
        message: 'Incorrect password. Please try again.'
      }
    }

    const userData = { email: normalizedEmail }

    localStorage.setItem(
      'careerOS_user',
      JSON.stringify(userData)
    )

    setUser(userData)

    return { success: true }
  }

  // Logout
  const logout = () => {
    localStorage.removeItem('careerOS_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isLoggedIn: Boolean(user),
        login,
        signup,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}