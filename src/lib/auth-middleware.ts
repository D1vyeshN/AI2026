import { NextRequest, NextResponse } from 'next/server'
import { adminAuth } from './firebase-admin'

export interface AuthUser {
  uid: string
  email: string
  emailVerified: boolean
  displayName?: string
  photoURL?: string
}

export async function verifyToken(request: NextRequest): Promise<AuthUser | null> {
  try {
    const authHeader = request.headers.get('Authorization')
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null
    }

    const token = authHeader.substring(7)
    
    // Verify Firebase ID token
    const decodedToken = await adminAuth.verifyIdToken(token)
    
    return {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      emailVerified: decodedToken.email_verified || false,
      displayName: decodedToken.name,
      photoURL: decodedToken.picture,
    }
  } catch (error) {
    console.error('Token verification failed:', error)
    return null
  }
}

export function withAuth(
  handler: (request: NextRequest, user: AuthUser) => Promise<NextResponse>
) {
  return async (request: NextRequest): Promise<NextResponse> => {
    const user = await verifyToken(request)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    return handler(request, user)
  }
}

export function createAuthResponse(user: AuthUser) {
  return {
    user: {
      uid: user.uid,
      email: user.email,
      emailVerified: user.emailVerified,
      displayName: user.displayName,
      photoURL: user.photoURL,
    },
  }
}
