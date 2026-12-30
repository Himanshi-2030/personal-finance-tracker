import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import Budget from './Budget'

const COLORS = ['#f97316', '#8b5cf6', '#0ea5e9', '#ec4899', '#eab308', '#10b981', '#ef4444', '#64748b']

export default function Summary({ list }) {
  const categories = {}
  const months = {}

  list.forEach((t) => {
    const month = t.date.slice(0, 7)
    months[month] ??= { month, income: 0, expense: 0 }
    months[month][t.type] += t.amount
    if (t.type === 'expense') categories[t.category] = (categories[t.category] || 0) + t.amount
  })

  const pieData = Object.entries(categories).map(([name, value], i) => ({ name, value, fill: COLORS[i % COLORS.length] }))
  const barData = Object.values(months).sort((a, b) => a.month.localeCompare(b.month))

  return (
    <div className="space-y-4">
      <Budget list={list} />
      {pieData.length > 0 && (
        <div className="bg-white rounded-3xl p-4">
          <h2 className="font-bold">Where your money goes</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} />
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
      {barData.length > 0 && (
        <div className="bg-white rounded-3xl p-4">
          <h2 className="font-bold">Month by month</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#10b981" />
              <Bar dataKey="expense" fill="#f43f5e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}