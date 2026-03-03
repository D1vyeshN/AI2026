'use client'

import { useState, useEffect } from 'react'

export interface AuthUser {
  uid: string
  email: string | null
  displayName?: string | null
  photoURL?: string | null
  emailVerified: boolean
}

export function useAuthMock() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])

  const signIn = async (email: string, password: string) => {
    // Mock successful login
    const mockUser = {
      uid: 'mock-user-123',
      email,
      displayName: 'Test User',
      emailVerified: true,
    }
    setUser(mockUser)
    return mockUser
  }

  const signUp = async (email: string, password: string) => {
    // Mock successful signup
    const mockUser = {
      uid: 'mock-user-' + Date.now(),
      email,
      displayName: 'New User',
      emailVerified: false,
    }
    setUser(mockUser)
    return mockUser
  }

  const signInWithGoogle = async () => {
    // Mock Google sign-in
    const mockUser = {
      uid: 'google-user-123',
      email: 'user@gmail.com',
      displayName: 'Google User',
      photoURL: 'https://example.com/avatar.jpg',
      emailVerified: true,
    }
    setUser(mockUser)
    return mockUser
  }

  const resetPassword = async (email: string) => {
    // Mock password reset
    console.log('Password reset email sent to:', email)
  }

  const logout = async () => {
    setUser(null)
  }

  return {
    user,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    resetPassword,
    logout,
  }
}
