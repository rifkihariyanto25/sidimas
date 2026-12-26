'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, isAdmin } from '@/lib/supabase'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    const { data, error: loginError } = await supabase.auth.signInWithPassword({ email, password })

    if (!loginError && isAdmin(data.user)) {
      router.push('/admin')
      return
    }

    if (!loginError) await supabase.auth.signOut()
    setError(loginError && loginError.status !== 400
      ? 'Tidak dapat menghubungi server. Coba lagi.'
      : 'Email atau password salah, atau akun ini bukan admin.')
    setIsLoading(false)
  }

  const field = 'mt-2 min-h-[48px] w-full rounded-lg border-2 border-daun-600 px-4'

  return (
    <main className="lumbon flex min-h-screen items-center justify-center bg-daun-900 p-5">
      <div className="w-full max-w-md rounded-lg bg-white p-6 md:p-10">
        <Image src="/logo.png" alt="SIDimas" width={256} height={229} className="h-20 w-auto" priority />
        <h1 className="mt-6 text-3xl">Masuk admin</h1>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
          <div>
            <label htmlFor="email" className="font-bold">Email</label>
            <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="font-bold">Password</label>
              <button type="button" className="tautan min-h-[44px]" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Sembunyikan' : 'Tampilkan'}
              </button>
            </div>
            <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
          </div>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-4 font-semibold text-red-800">{error}</p>}
          <button type="submit" disabled={isLoading} className="tombol disabled:opacity-60">
            {isLoading ? 'Memeriksa...' : 'Masuk'}
          </button>
        </form>
        <Link href="/" className="tautan mt-6 inline-flex min-h-[44px] items-center">Kembali ke beranda</Link>
      </div>
    </main>
  )
}
