import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const { login } = useAuth()
  const nav = useNavigate()
  const loc = useLocation() as any
  const from = loc.state?.from?.pathname || '/dashboard'

  async function submit(e: React.FormEvent){
    e.preventDefault(); setErr('')
    try { await login(email, password); nav(from, { replace: true }) }
    catch { setErr('Invalid email or password') }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Login</h1>
      <form onSubmit={submit} className="space-y-4">
        <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Email"/>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full border rounded px-3 py-2" placeholder="Password"/>
        {err && <p className="text-red-600">{err}</p>}
        <button className="w-full bg-blue-600 text-white py-2 rounded">Sign In</button>
      </form>
      <p className="text-sm text-gray-500 mt-4">No account? Ask an admin to register you for now.</p>
    </div>
  )
}
