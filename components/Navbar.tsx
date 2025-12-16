'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [userEmail, setUserEmail] = useState('')

  useEffect(() => {
    checkAuth()
    
    // Setup real-time auth listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event)
        
        if (event === 'SIGNED_IN' && session?.user) {
          setIsLoggedIn(true)
          setUserEmail(session.user.email || '')
          await fetchProfile(session.user.id)
          router.refresh() // Refresh page untuk update server components
        } else if (event === 'SIGNED_OUT') {
          setIsLoggedIn(false)
          setAvatarUrl('')
          setUserEmail('')
          router.refresh()
        }
      }
    )

    return () => {
      subscription.unsubscribe()
    }
  }, [router])

  const checkAuth = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        setIsLoggedIn(true)
        setUserEmail(user.email || '')
        await fetchProfile(user.id)
      } else {
        setIsLoggedIn(false)
      }
    } catch (error) {
      console.error('Auth check error:', error)
      setIsLoggedIn(false)
    } finally {
      setLoading(false)
    }
  }

  const fetchProfile = async (userId: string) => {
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('avatar_url')
        .eq('user_id', userId)
        .single()
      
      if (error && error.code !== 'PGRST116') {
        console.error('Fetch profile error:', error)
      }
      
      if (profile?.avatar_url) {
        setAvatarUrl(profile.avatar_url)
      }
    } catch (error) {
      console.error('Fetch profile error:', error)
    }
  }

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      setIsLoggedIn(false)
      setAvatarUrl('')
      setUserEmail('')
      router.push('/login')
      router.refresh()
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  if (loading) {
    return (
      <nav className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              ProfileKu
            </Link>
            <div className="text-gray-500">Checking auth...</div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600 hover:text-blue-700">
            ProfileKu
          </Link>
          
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <div className="text-sm text-gray-600 hidden md:block">
                  Hi, {userEmail?.split('@')[0] || 'User'}
                </div>
                
                <Link 
                  href="/dashboard" 
                  className={`text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg transition-colors ${
                    pathname === '/dashboard' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  Dashboard
                </Link>
                
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Avatar"
                    className="w-10 h-10 rounded-full border-2 border-gray-300 object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center border-2 border-blue-200">
                    <span className="text-blue-600 font-bold">
                      {userEmail?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                )}
                
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className={`text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg transition-colors ${
                    pathname === '/login' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  Login
                </Link>
                <Link 
                  href="/register" 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}