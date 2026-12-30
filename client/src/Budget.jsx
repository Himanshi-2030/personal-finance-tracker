import { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'

const API = '/api/budget'

export default function Budget({ list }) {
  const { auth } = useContext(AuthContext)
  const [form, setForm] = useState({ monthlyIncome: '', limit: '' })
  const [limit, setLimit] = useState(0)
  const month = new Date().toLocaleDateString('en-CA').slice(0, 7)
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.token}` }

  useEffect(() => {
    fetch(`${API}?month=${month}`, { headers })
      .then((res) => res.ok && res.json())
      .then((data) => {
        if (!data) return
        setForm({ monthlyIncome: data.monthlyIncome || '', limit: data.limit || '' })
        setLimit(data.limit)
      })
      .catch(() => {})
  }, [])

  const save = async (e) => {
    e.preventDefault()
    const res = await fetch(API, { method: 'PUT', headers, body: JSON.stringify({ ...form, month }) })
    if (res.ok) window.location.reload()
  }

  const spent = list
    .filter((t) => t.type === 'expense' && t.date.startsWith(month))
    .reduce((sum, t) => sum + t.amount, 0)
  const over = limit > 0 && spent > limit
  const percent = limit > 0 ? Math.min(100, (spent / limit) * 100) : 0
  const input = 'w-full rounded-2xl bg-violet-50 p-3'

  return (
    <div className="space-y-4">
      {over && (
        <p role="alert" className="bg-red-600 text-white font-bold rounded-3xl p-4">
          🚨 Limit crossed! You spent ₹{spent - limit} more than your limit.
        </p>
      )}
      {limit > 0 && (
        <div className="bg-white rounded-3xl p-4">
          <p className="font-bold">This month: ₹{spent} of ₹{limit}</p>
          <div className="h-3 bg-slate-100 rounded-full mt-2">
            <div className={`h-3 rounded-full ${over ? 'bg-red-600' : 'bg-emerald-500'}`} style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}
      <form onSubmit={save} className="bg-white rounded-3xl p-4 space-y-2">
        <h2 className="font-bold">Monthly setup</h2>
        <label className="block text-sm">Monthly income
          <input className={input} type="number" min="0" value={form.monthlyIncome} onChange={(e) => setForm({ ...form, monthlyIncome: e.target.value })} required />
        </label>
        <label className="block text-sm">Spending limit
          <input className={input} type="number" min="0" value={form.limit} onChange={(e) => setForm({ ...form, limit: e.target.value })} required />
        </label>
        <button className="w-full bg-violet-700 text-white rounded-2xl p-3 font-bold">Save</button>
      </form>
    </div>
  )
}