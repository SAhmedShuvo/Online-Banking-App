'use client'

import React, { createContext, useContext, useState } from 'react'

interface User {
  id?: number
  name: string
  email: string
  number: string
  role: string
  balance: number
}

interface UserContextType {
  user: User | null
  setUser: (user: User | null) => void
  isLoggedIn: boolean
  logout: () => void
}

const defaultUser: User = {
  name: '',
  email: '',
  number: '',
  role: '',
  balance: 0
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)

  const logout = () => {
    setUser(null)
  }

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      isLoggedIn: !!user,
      logout
    }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
