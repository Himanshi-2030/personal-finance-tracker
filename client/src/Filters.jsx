import { useContext, useState } from 'react'
import { AuthContext } from './AuthContext'

export default function Filters() {
  const { auth } = useContext(AuthContext)
  const [open, setOpen] = useState(false)
  const [list, setList] = useState([])
  const [f, setF] = useState({ type: '', category: '', from: '', to: '' })

  const show = async () => {
    setOpen(true)
    const res = await fetch('/api/transactions', {
      headers: { Authorization: `Bearer ${auth.token}` }
    })
    if (res.ok) setList(await res.json())
  }

  if (!open)
    return (
      <button onClick={show} className="fixed bottom-24 left-4 bg-white shadow-lg rounded-full px-4 py-3 font-semibold">
        🔍 Filter
      </button>
    )

  const shown = list.filter((t) => {
    const date = t.date.slice(0, 10)
    return (!f.type || t.type === f.type) && (!f.category || t.category === f.category) &&
      (!f.from || date >= f.from) && (!f.to || date <= f.to)
  })
  const total = shown.reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0)

  const download = () => {
    const rows = [['Date', 'Type', 'Category', 'Amount', 'Note'],
      ...shown.map((t) => [t.date.slice(0, 10), t.type, t.category, t.amount, t.note || ''])]
    const csv = rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }))
    link.download = 'transactions.csv'
    link.click()
  }

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value })
  const input = 'w-full rounded-2xl bg-white p-3'

  return (
    <div className="fixed inset-0 z-50 bg-violet-50 overflow-y-auto p-5 text-slate-800">
      <div className="max-w-xl mx-auto space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Filter entries</h2>
          <button onClick={() => setOpen(false)} className="bg-violet-700 text-white rounded-full px-4 py-1">Back</button>
        </div>
        <select className={input} name="type" value={f.type} onChange={change}>
          <option value="">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className={input} name="category" value={f.category} onChange={change}>
          <option value="">All categories</option>
          {[...new Set(list.map((t) => t.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
        <div className="grid grid-cols-2 gap-2">
          <label className="text-sm">From<input className={input} type="date" name="from" value={f.from} onChange={change} /></label>
          <label className="text-sm">To<input className={input} type="date" name="to" value={f.to} onChange={change} /></label>
        </div>
        <p className="font-bold">{shown.length} entries, net ₹{total}</p>
        <button onClick={download} className="w-full bg-emerald-500 text-white rounded-2xl p-3 font-bold">📤 Export CSV</button>
        {shown.map((t) => (
          <div key={t._id} className="bg-white rounded-2xl p-3 flex justify-between">
            <span>{t.category} <small className="text-slate-500">{new Date(t.date).toLocaleDateString('en-IN')}</small></span>
            <span className={t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}>
              {t.type === 'income' ? '+' : '-'}₹{t.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}