export interface User {
  id: string
  email: string
  password: string
  created_at: string
}

export interface Profile {
  id: string
  user_id: string
  nama: string
  alamat: string
  no_ktp: string
  avatar_url: string
  created_at: string
  updated_at: string
}