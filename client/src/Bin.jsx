import { useContext, useState } from 'react'
import { AuthContext } from './AuthContext'

const API = '/api/transactions'

export default function Bin() {
  const { auth } = useContext(AuthContext)
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState([])
  const headers = { Authorization: `Bearer ${auth.token}` }

  const load = async () => {
    const res = await fetch(`${API}/bin`, { headers })
    if (res.ok) setItems(await res.json())
  }

  const show = () => {
    setOpen(true)
    load()
  }

  const restore = async (id) => {
    await fetch(`${API}/${id}/restore`, { method: 'PUT', headers })
    load()
  }

  const removeForever = async (id) => {
    await fetch(`${API}/${id}/forever`, { method: 'DELETE', headers })
    load()
  }

  if (!open)
    return (
      <button onClick={show} className="fixed bottom-24 right-4 bg-white shadow-lg rounded-full px-4 py-3 font-semibold">
        🗑️ Bin
      </button>
    )

  return (
    <div className="fixed inset-0 z-50 bg-violet-50 overflow-y-auto p-5 text-slate-800">
      <div className="max-w-xl mx-auto space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Recycle Bin</h2>
          <button onClick={() => window.location.reload()} className="bg-violet-700 text-white rounded-full px-4 py-1">Back</button>
        </div>
        {items.length === 0 && <p className="text-center text-slate-500">Bin is empty.</p>}
        {items.map((t) => (
          <div key={t._id} className="bg-white rounded-2xl p-4">
            <p className="font-semibold">{t.category}: {t.type === 'income' ? '+' : '-'}₹{t.amount}</p>
            <p className="text-sm text-slate-500">Date: {new Date(t.date).toLocaleDateString('en-IN')} {t.note}</p>
            <p className="text-sm text-slate-500">Deleted: {new Date(t.deletedAt).toLocaleString('en-IN')}</p>
            <div className="flex gap-2 mt-2">
              <button onClick={() => restore(t._id)} className="bg-emerald-500 text-white rounded-xl px-3 py-1">Restore</button>
              <button onClick={() => removeForever(t._id)} className="bg-rose-100 text-rose-700 rounded-xl px-3 py-1">Delete forever</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}