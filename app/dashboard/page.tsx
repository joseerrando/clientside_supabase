// app/dashboard/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<any>(null)

  useEffect(() => {
    checkAuthAndFetchProfile()
  }, [])

  const checkAuthAndFetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/login')
        return
      }

      // Fetch profile data
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single()

      setProfile(profileData)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Dashboard Profile</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          {profile ? (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Data Profil Anda:</h2>
              <p><strong>Nama:</strong> {profile.nama || 'Belum diisi'}</p>
              <p><strong>Alamat:</strong> {profile.alamat || 'Belum diisi'}</p>
              <p><strong>No. KTP:</strong> {profile.no_ktp || 'Belum diisi'}</p>
              
              {profile.avatar_url && (
                <div>
                  <p><strong>Foto Profil:</strong></p>
                  <img
                    src={profile.avatar_url}
                    alt="Avatar"
                    className="w-32 h-32 rounded-full mt-2 border-2 border-gray-300"
                  />
                </div>
              )}
              
              <button
                onClick={() => router.push('/dashboard/edit')}
                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Edit Profil
              </button>
            </div>
          ) : (
            <div>
              <p>Profil belum diisi. Silakan lengkapi data Anda:</p>
              <button
                onClick={() => router.push('/dashboard/edit')}
                className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Lengkapi Profil
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}