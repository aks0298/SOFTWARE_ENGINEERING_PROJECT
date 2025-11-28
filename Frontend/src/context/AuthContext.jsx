import React, { createContext, useState, useContext, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'}/api/auth`

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
  }, [])

  const signup = async (userData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed')
      }

      // After successful signup, automatically log in
      await login({ email: userData.email, password: userData.password })
      
      setLoading(false)
      return { success: true, message: data.message }
    } catch (err) {
      setLoading(false)
      setError(err.message)
      return { success: false, message: err.message }
    }
  }

  const login = async (credentials) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      const userData = {
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        role: data.user.role || 'user',
      }

      setUser(userData)
      setIsAuthenticated(true)
      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('userId', data.user.id)
      
      setLoading(false)
      return { success: true, message: data.message }
    } catch (err) {
      setLoading(false)
      setError(err.message)
      return { success: false, message: err.message }
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setError(null)
    localStorage.removeItem('user')
    localStorage.removeItem('userId')
  }

  const changePassword = async (currentPassword, newPassword) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.email,
          currentPassword,
          newPassword
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to change password')
      }

      // On successful password change, immediately log the user out for security
      setLoading(false)
      logout()
      return { success: true, message: data.message }
    } catch (err) {
      setLoading(false)
      setError(err.message)
      return { success: false, message: err.message }
    }
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, signup, logout, changePassword, loading, error }}>
      {children}
    </AuthContext.Provider>
  )
}
