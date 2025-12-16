import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabaseServer'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get profile data
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (error && error.code !== 'PGRST116') {
      console.error('Get profile error:', error)
    }

    return NextResponse.json({ 
      profile: profile || null 
    })

  } catch (error) {
    console.error('Profile API error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan' },
      { status: 500 }
    )
  }
}

// ... setelah GET method ...

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const nama = formData.get('nama') as string
    const alamat = formData.get('alamat') as string
    const no_ktp = formData.get('no_ktp') as string

    // Validasi
    if (!nama || !alamat || !no_ktp) {
      return NextResponse.json(
        { error: 'Semua field harus diisi' },
        { status: 400 }
      )
    }

    if (no_ktp.length !== 16 || !/^\d+$/.test(no_ktp)) {
      return NextResponse.json(
        { error: 'No KTP harus 16 digit angka' },
        { status: 400 }
      )
    }

    // Save profile data
    const { error } = await supabase
      .from('profiles')
      .upsert({
        user_id: user.id,
        nama,
        alamat,
        no_ktp,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id'
      })

    if (error) {
      console.error('Save profile error:', error)
      return NextResponse.json(
        { error: 'Gagal menyimpan profil' },
        { status: 500 }
      )
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Profil berhasil disimpan' 
    })

  } catch (error: any) {
    console.error('Save profile API error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat menyimpan profil' },
      { status: 500 }
    )
  }
}