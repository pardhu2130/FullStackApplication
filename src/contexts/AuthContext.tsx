import React, { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { User, AuthContextType } from '../types'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true)
    
    // Simulate API call - in real app, this would be an actual API request
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock users for demo
    const mockUsers: User[] = [
      {
        id: '1',
        email: 'admin@university.edu',
        name: 'Admin User',
        role: 'admin',
        department: 'Computer Science'
      },
      {
        id: '2',
        email: 'student@university.edu',
        name: 'John Student',
        role: 'student',
        studentId: 'STU001',
        department: 'Computer Science',
        year: '3rd'
      }
    ]
    
    const foundUser = mockUsers.find(u => u.email === email)
    
    if (foundUser && password === 'password') {
      setUser(foundUser)
      localStorage.setItem('user', JSON.stringify(foundUser))
      setLoading(false)
      return true
    }
    
    setLoading(false)
    return false
  }

  const register = async (userData: Omit<User, 'id'> & { password: string }): Promise<boolean> => {
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // In a real app, this would create a new user in the database
    const newUser: User = {
      ...userData,
      id: Date.now().toString()
    }
    
    setUser(newUser)
    localStorage.setItem('user', JSON.stringify(newUser))
    setLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}