import { NextRequest } from 'next/server'
import { verifyToken, withAuth } from '../auth-middleware'

// Mock Firebase Admin
jest.mock('../firebase-admin', () => ({
  adminAuth: {
    verifyIdToken: jest.fn(),
  },
}))

const mockVerifyIdToken = jest.requireMock('../firebase-admin').adminAuth.verifyIdToken

describe('Auth Middleware', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('verifyToken', () => {
    it('returns null when no authorization header', async () => {
      const request = new NextRequest('http://localhost:3000')
      
      const result = await verifyToken(request)
      
      expect(result).toBeNull()
    })

    it('returns null when authorization header is malformed', async () => {
      const request = new NextRequest('http://localhost:3000', {
        headers: {
          'Authorization': 'InvalidToken',
        },
      })
      
      const result = await verifyToken(request)
      
      expect(result).toBeNull()
    })

    it('returns null when authorization header does not start with Bearer', async () => {
      const request = new NextRequest('http://localhost:3000', {
        headers: {
          'Authorization': 'Basic token123',
        },
      })
      
      const result = await verifyToken(request)
      
      expect(result).toBeNull()
    })

    it('returns user data when token is valid', async () => {
      const mockUser = {
        uid: 'user123',
        email: 'test@example.com',
        email_verified: true,
        name: 'Test User',
        picture: 'https://example.com/avatar.jpg',
      }
      
      mockVerifyIdToken.mockResolvedValue(mockUser)
      
      const request = new NextRequest('http://localhost:3000', {
        headers: {
          'Authorization': 'Bearer valid-token',
        },
      })
      
      const result = await verifyToken(request)
      
      expect(mockVerifyIdToken).toHaveBeenCalledWith('valid-token')
      expect(result).toEqual({
        uid: 'user123',
        email: 'test@example.com',
        emailVerified: true,
        displayName: 'Test User',
        photoURL: 'https://example.com/avatar.jpg',
      })
    })

    it('returns null when token verification fails', async () => {
      mockVerifyIdToken.mockRejectedValue(new Error('Invalid token'))
      
      const request = new NextRequest('http://localhost:3000', {
        headers: {
          'Authorization': 'Bearer invalid-token',
        },
      })
      
      const result = await verifyToken(request)
      
      expect(mockVerifyIdToken).toHaveBeenCalledWith('invalid-token')
      expect(result).toBeNull()
    })

    it('handles user without optional fields', async () => {
      const mockUser = {
        uid: 'user123',
        email: 'test@example.com',
        email_verified: false,
      }
      
      mockVerifyIdToken.mockResolvedValue(mockUser)
      
      const request = new NextRequest('http://localhost:3000', {
        headers: {
          'Authorization': 'Bearer valid-token',
        },
      })
      
      const result = await verifyToken(request)
      
      expect(result).toEqual({
        uid: 'user123',
        email: 'test@example.com',
        emailVerified: false,
        displayName: undefined,
        photoURL: undefined,
      })
    })
  })

  describe('withAuth', () => {
    it('calls handler with user when token is valid', async () => {
      const mockUser = {
        uid: 'user123',
        email: 'test@example.com',
        email_verified: true,
      }
      
      mockVerifyIdToken.mockResolvedValue(mockUser)
      
      const mockHandler = jest.fn()
      mockHandler.mockResolvedValue(new Response('Success'))
      
      const wrappedHandler = withAuth(mockHandler)
      
      const request = new NextRequest('http://localhost:3000', {
        headers: {
          'Authorization': 'Bearer valid-token',
        },
      })
      
      const response = await wrappedHandler(request)
      
      expect(mockHandler).toHaveBeenCalledWith(request, {
        uid: 'user123',
        email: 'test@example.com',
        emailVerified: true,
        displayName: undefined,
        photoURL: undefined,
      })
      expect(response).toEqual(new Response('Success'))
    })

    it('returns 401 when no token', async () => {
      const mockHandler = jest.fn()
      
      const wrappedHandler = withAuth(mockHandler)
      
      const request = new NextRequest('http://localhost:3000')
      
      const response = await wrappedHandler(request)
      
      expect(mockHandler).not.toHaveBeenCalled()
      expect(response.status).toBe(401)
      
      const body = await response.json()
      expect(body).toEqual({ error: 'Unauthorized' })
    })

    it('returns 401 when token is invalid', async () => {
      mockVerifyIdToken.mockRejectedValue(new Error('Invalid token'))
      
      const mockHandler = jest.fn()
      
      const wrappedHandler = withAuth(mockHandler)
      
      const request = new NextRequest('http://localhost:3000', {
        headers: {
          'Authorization': 'Bearer invalid-token',
        },
      })
      
      const response = await wrappedHandler(request)
      
      expect(mockHandler).not.toHaveBeenCalled()
      expect(response.status).toBe(401)
      
      const body = await response.json()
      expect(body).toEqual({ error: 'Unauthorized' })
    })
  })
})
