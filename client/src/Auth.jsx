import { useContext, useState } from 'react'
import { AuthContext } from './AuthContext'

export default function Auth() {
  const { login } = useContext(AuthContext)
  const [isSignup, setIsSignup] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(`/api/auth/${isSignup ? 'register' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (!res.ok) return setError(data.message)
      login(data)
    } catch {
      setError('Could not connect to the server')
    }
  }

  const input = 'w-full rounded-2xl bg-violet-50 border-2 border-transparent p-3 outline-none focus:border-violet-500'

  return (
    <div className="min-h-screen bg-violet-700 flex flex-col items-center justify-center p-5">
      <div className="text-center text-white mb-6">
        <p className="text-6xl">💰</p>
        <h1 className="text-3xl font-extrabold mt-2">Finance Tracker</h1>
        <p className="text-violet-200">Know where your money goes</p>
      </div>
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-3">
        <h2 className="text-xl font-bold text-slate-800">{isSignup ? 'Create your account' : 'Welcome back'}</h2>
        {isSignup && <input className={input} name="name" placeholder="Name" onChange={change} required />}
        <input className={input} name="email" type="email" placeholder="Email" onChange={change} required />
        <input className={input} name="password" type="password" placeholder="Password" onChange={change} required minLength={6} />
        {error && <p className="bg-rose-100 text-rose-700 rounded-xl p-2 text-sm">{error}</p>}
        <button className="w-full bg-amber-400 text-amber-950 font-bold rounded-2xl p-3">{isSignup ? 'Create account' : 'Login'}</button>
        <button type="button" className="w-full text-sm text-violet-700" onClick={() => { setIsSignup(!isSignup); setError('') }}>
          {isSignup ? 'Already have an account? Login' : 'New here? Sign up'}
        </button>
      </form>
    </div>
  )
}