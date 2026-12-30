import { useContext } from 'react'
import { AuthContext } from './AuthContext'
import Auth from './Auth'
import Dashboard from './Dashboard'
import Bin from './Bin'
import Filters from './Filters'

export default function App() {
  const { auth } = useContext(AuthContext)
  if (!auth) return <Auth />

  return (
    <>
      <Dashboard />
      <Bin />
      <Filters />
    </>
  )
}