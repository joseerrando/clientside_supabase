// app/dashboard/edit/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function EditProfilePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    nama: '',
    alamat: '',
    no_ktp: ''
  })
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState('')

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/login')
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (profile) {
        setForm({
          nama: profile.nama || '',
          alamat: profile.alamat || '',
          no_ktp: profile.no_ktp || ''
        })
        
        if (profile.avatar_url) {
          setPreview(profile.avatar_url)
        }
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      // Save profile data
      const profileRes = await fetch('/api/profile', {
        method: 'POST',
        body: new URLSearchParams({
          nama: form.nama,
          alamat: form.alamat,
          no_ktp: form.no_ktp
        })
      })

      const profileData = await profileRes.json()
      
      if (!profileRes.ok) {
        throw new Error(profileData.error || 'Gagal menyimpan profil')
      }

      // Upload photo if exists
      if (file) {
        const uploadFormData = new FormData()
        uploadFormData.append('file', file)

        const uploadRes = await fetch('/api/profile/upload', {
          method: 'POST',
          body: uploadFormData
        })

        const uploadData = await uploadRes.json()
        
        if (!uploadRes.ok) {
          throw new Error(uploadData.error || 'Gagal upload foto')
        }
      }

      setMessage('Profil berhasil diperbarui!')
      
      // Redirect after 2 seconds
      setTimeout(() => {
        router.push('/dashboard')
      }, 2000)

    } catch (err: any) {
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFile(file)
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Edit Profil</h1>

          {message && (
            <div className={`p-4 rounded-lg mb-6 ${
              message.includes('berhasil') 
                ? 'bg-green-50 text-green-700' 
                : 'bg-red-50 text-red-700'
            }`}>
              {message}
            </div>
          )}

          <div className="bg-white rounded-xl shadow-lg p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Foto Profil */}
              <div>
                <label className="block text-sm font-medium mb-2">Foto Profil</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full p-3 border rounded-lg"
                />
                
                {preview && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-700 mb-2">Preview:</p>
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-32 h-32 rounded-full border-2 border-gray-300 object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Nama */}
              <div>
                <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={form.nama}
                  onChange={(e) => setForm({...form, nama: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Nama lengkap Anda"
                />
              </div>

              {/* Alamat */}
              <div>
                <label className="block text-sm font-medium mb-2">Alamat</label>
                <textarea
                  required
                  value={form.alamat}
                  onChange={(e) => setForm({...form, alamat: e.target.value})}
                  rows={3}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Alamat lengkap"
                />
              </div>

              {/* No KTP */}
              <div>
                <label className="block text-sm font-medium mb-2">No. KTP</label>
                <input
                  type="text"
                  required
                  pattern="[0-9]{16}"
                  title="Harus 16 digit angka"
                  value={form.no_ktp}
                  onChange={(e) => setForm({...form, no_ktp: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  placeholder="16 digit angka"
                />
                <p className="text-sm text-gray-500 mt-1">16 digit angka</p>
              </div>

              {/* Buttons */}
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Menyimpan...' : 'Simpan Profil'}
                </button>
                
                <button
                  type="button"
                  onClick={() => router.push('/dashboard')}
                  className="flex-1 bg-gray-200 text-gray-800 p-3 rounded-lg hover:bg-gray-300"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}