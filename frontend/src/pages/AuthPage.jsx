import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const AuthPage = ({ mode }) => {
  const isRegister = mode === 'register'
  const isAdmin = mode === 'admin'
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const submit = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      const user = isRegister ? await register(form) : await login({ email: form.email, password: form.password }, isAdmin)
      toast.success(`Welcome ${user.name}`)
      navigate(user.role === 'admin' ? '/admin' : '/book')
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section min-h-[calc(100svh-4rem)] bg-slate-50 dark:bg-[#08111f]">
      <title>{isRegister ? 'Register' : isAdmin ? 'Admin Login' : 'Login'} | AIREXPRESSERVICES</title>
      <form onSubmit={submit} className="glass mx-auto max-w-md rounded-xl p-6">
        <h1 className="text-3xl font-black">{isRegister ? 'Create account' : isAdmin ? 'Admin login' : 'User login'}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Access bookings, tracking and logistics controls.</p>
        {isRegister && <input className="input mt-5" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
        <input className="input mt-3" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        {isRegister && <input className="input mt-3" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />}
        <input className="input mt-3" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="btn-primary mt-5 w-full" disabled={loading}>{loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}</button>
        <div className="mt-4 flex justify-between text-sm">
          <Link className="font-bold text-blue-700 dark:text-blue-300" to={isRegister ? '/login' : '/register'}>{isRegister ? 'Have an account?' : 'Create account'}</Link>
          {!isAdmin && <Link className="font-bold text-orange-500" to="/admin-login">Admin login</Link>}
        </div>
      </form>
    </section>
  )
}

export default AuthPage
