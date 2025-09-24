import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api'

type User = { id: string, role: 'ADMIN'|'CUSTOMER' }
type Ctx = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}
const AuthCtx = createContext<Ctx>({
  user: null, loading: true, login: async()=>{}, logout: async()=>{},
})

export function AuthProvider({ children }: { children: React.ReactNode }){
  const [user, setUser] = useState<User|null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/auth/me').then(res => setUser(res.data)).catch(()=>{}).finally(()=>setLoading(false))
  }, [])

  async function login(email: string, password: string){
    await api.post('/auth/login', { email, password })
    const me = await api.get('/auth/me')
    setUser(me.data)
  }

  async function logout(){
    await api.post('/auth/logout')
    setUser(null)
  }

  return <AuthCtx.Provider value={{ user, loading, login, logout }}>{children}</AuthCtx.Provider>
}

export function useAuth(){ return useContext(AuthCtx) }
