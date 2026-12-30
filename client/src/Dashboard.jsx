import { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import Summary from './Summary'

const API = '/api/transactions'
const newForm = () => ({ type: 'expense', amount: '', category: '', date: new Date().toLocaleDateString('en-CA'), note: '' })

const CATEGORIES = {
  expense: ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Health', 'Fun', 'Other'],
  income: ['Salary', 'Pocket money', 'Freelance', 'Gift', 'Other']
}
const LOOK = {
  Food: ['🍔', 'bg-orange-100'], Rent: ['🏠', 'bg-violet-100'], Travel: ['🚌', 'bg-sky-100'],
  Shopping: ['🛍️', 'bg-pink-100'], Bills: ['💡', 'bg-yellow-100'], Health: ['💊', 'bg-red-100'],
  Fun: ['🎬', 'bg-fuchsia-100'], Salary: ['💼', 'bg-emerald-100'], 'Pocket money': ['👛', 'bg-lime-100'],
  Freelance: ['💻', 'bg-cyan-100'], Gift: ['🎁', 'bg-rose-100'], Other: ['✨', 'bg-slate-100']
}
const money = (n) => `${n < 0 ? '-' : ''}₹${Math.abs(n).toLocaleString('en-IN')}`

export default function Dashboard() {
  const { auth, logout } = useContext(AuthContext)
  const [list, setList] = useState([])
  const [form, setForm] = useState(newForm)
  const [tab, setTab] = useState('home')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  const request = async (url, options = {}) => {
    try {
      const res = await fetch(url, {
        ...options,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.token}` }
      })
      if (res.status === 401) return logout()
      const data = await res.json()
      if (!res.ok) return setError(data.message)
      setError('')
      return data
    } catch {
      setError('Could not connect to the server')
    }
  }

  const load = async () => {
    const data = await request(API)
    if (data) setList(data)
  }

  useEffect(() => { load() }, [])

  const add = async (e) => {
    e.preventDefault()
    if (!form.category) return setError('Please choose a category')
    const data = await request(API, { method: 'POST', body: JSON.stringify(form) })
    if (data) {
      setForm(newForm())
      await load()
      setTab('home')
    }
  }

  const remove = async (id) => {
    await request(`${API}/${id}`, { method: 'DELETE' })
    load()
  }

  const total = (type) => list.filter((t) => t.type === type).reduce((sum, t) => sum + t.amount, 0)
  const income = total('income')
  const expense = total('expense')
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const input = 'w-full rounded-2xl bg-violet-50 border-2 border-transparent p-3 outline-none focus:border-violet-500'

  const rows = (items) => (
    <ul className="space-y-3">
      {items.length === 0 && <li className="text-center text-slate-500 py-6">No entries yet. Tap Add to create one.</li>}
      {items.map((t) => {
        const [icon, color] = LOOK[t.category] || LOOK.Other
        return (
          <li key={t._id} className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-sm">
            <span className={`${color} rounded-2xl w-12 h-12 flex items-center justify-center text-2xl`}>{icon}</span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold">{t.category}</p>
              <p className="text-sm text-slate-500 truncate">{new Date(t.date).toLocaleDateString('en-IN')} {t.note}</p>
            </div>
            <span className={`font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
              {t.type === 'income' ? '+' : '-'}{money(t.amount)}
            </span>
            <button onClick={() => remove(t._id)} aria-label="Delete">🗑️</button>
          </li>
        )
      })}
    </ul>
  )

  return (
    <div className="min-h-screen bg-violet-50 text-slate-800 pb-28">
      <header className="bg-violet-700 text-white rounded-b-[2.5rem] px-6 pt-6 pb-8">
        <div className="max-w-xl mx-auto">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">Hi, {auth.user.name} 👋</h1>
            <button onClick={logout} className="bg-white/20 rounded-full px-4 py-1 text-sm">Logout</button>
          </div>
          {tab === 'home' && (
            <>
              <p className="mt-6 text-violet-200">Your balance</p>
              <p className="text-4xl font-extrabold">{money(income - expense)}</p>
              <div className="grid grid-cols-2 gap-3 mt-5">
                <div className="bg-emerald-300 text-emerald-950 rounded-3xl p-4">
                  <p className="text-sm">💰 Income</p>
                  <p className="text-xl font-bold">{money(income)}</p>
                </div>
                <div className="bg-amber-300 text-amber-950 rounded-3xl p-4">
                  <p className="text-sm">💸 Expense</p>
                  <p className="text-xl font-bold">{money(expense)}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      <main className="max-w-xl mx-auto p-5 space-y-4">
        {error && <p className="bg-rose-100 text-rose-700 rounded-2xl p-3">{error}</p>}

        {tab === 'home' && (
          <>
            <Summary list={list} />
            <h2 className="text-lg font-bold">Recent entries</h2>
            {rows(list.slice(0, 5))}
          </>
        )}

        {tab === 'add' && (
          <form onSubmit={add} className="bg-white rounded-3xl p-5 space-y-4 shadow-sm">
            <div className="grid grid-cols-2 gap-2 bg-slate-100 rounded-2xl p-1">
              {['expense', 'income'].map((type) => (
                <button key={type} type="button" onClick={() => setForm({ ...form, type, category: '' })}
                  className={`rounded-xl p-2 font-semibold capitalize ${form.type !== type ? 'text-slate-500' : type === 'income' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                  {type}
                </button>
              ))}
            </div>
            <input className="w-full text-center text-4xl font-extrabold text-violet-700 outline-none border-b-2 border-violet-100 pb-2"
              name="amount" type="number" min="1" placeholder="₹0" value={form.amount} onChange={change} required />
            <div className="grid grid-cols-4 gap-2">
              {CATEGORIES[form.type].map((c) => (
                <button key={c} type="button" onClick={() => setForm({ ...form, category: c })}
                  className={`${LOOK[c][1]} rounded-2xl py-3 text-xs font-semibold border-2 ${form.category === c ? 'border-violet-600' : 'border-transparent'}`}>
                  <span className="block text-2xl">{LOOK[c][0]}</span>{c}
                </button>
              ))}
            </div>
            <input className={input} name="date" type="date" value={form.date} onChange={change} required />
            <input className={input} name="note" placeholder="Note (optional)" value={form.note} onChange={change} />
            <button className="w-full bg-violet-700 text-white font-bold rounded-2xl p-3">Add entry</button>
          </form>
        )}

        {tab === 'history' && (
          <>
            <h2 className="text-lg font-bold">History</h2>
            <div className="flex gap-2">
              {['all', 'income', 'expense'].map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`rounded-full px-4 py-1 capitalize ${filter === f ? 'bg-violet-700 text-white' : 'bg-white'}`}>
                  {f}
                </button>
              ))}
            </div>
            {rows(list.filter((t) => filter === 'all' || t.type === filter))}
          </>
        )}

        {tab === 'charts' && <Summary list={list} />}
      </main>

      <nav className="fixed bottom-0 inset-x-0 bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(76,29,149,0.12)] flex justify-around p-3">
        {[['home', '🏠', 'Home'], ['add', '➕', 'Add'], ['history', '📜', 'History'], ['charts', '📊', 'Charts']].map(([id, icon, label]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`rounded-2xl px-4 py-1 text-sm font-semibold ${tab === id ? 'bg-violet-100 text-violet-700' : 'text-slate-500'}`}>
            <span className="block text-xl">{icon}</span>{label}
          </button>
        ))}
      </nav>
    </div>
  )
}