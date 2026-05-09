import { BarChart3, Search, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import api from '../api/client'
import Skeleton from '../components/Skeleton'
import StatusBadge from '../components/StatusBadge'

const statuses = ['Pending', 'Picked Up', 'In Transit', 'Out For Delivery', 'Delivered']

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null)
  const [shipments, setShipments] = useState([])
  const [users, setUsers] = useState([])
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ q: '', status: '' })

  const load = async () => {
    setLoading(true)
    try {
      const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString()
      const [a, s, u, m] = await Promise.all([
        api.get('/admin/analytics'),
        api.get(`/admin/shipments${query ? `?${query}` : ''}`),
        api.get('/admin/users'),
        api.get('/admin/messages'),
      ])
      setAnalytics(a.data)
      setShipments(s.data.shipments)
      setUsers(u.data.users)
      setMessages(m.data.messages)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Admin data failed to load')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const loadInitialData = async () => {
      await load()
    }
    loadInitialData()
    // The initial admin snapshot intentionally runs once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const updateStatus = async (shipment, status) => {
    const location = window.prompt('Current location', shipment.currentLocation || 'Delhi, India')
    if (!location) return
    await api.post(`/admin/shipments/${shipment._id}/tracking`, { status, location, note: `Status updated to ${status}` })
    toast.success('Shipment updated')
    load()
  }

  const removeShipment = async (id) => {
    await api.delete(`/admin/shipments/${id}`)
    toast.success('Shipment deleted')
    load()
  }

  return (
    <section className="section bg-slate-50 dark:bg-[#08111f]">
      <title>Admin Dashboard | AIREXPRESSERVICES</title>
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-4xl font-black">Admin dashboard</h1><p className="mt-2 text-slate-600 dark:text-slate-300">Users, shipments, bookings, analytics and tracking control.</p></div><BarChart3 className="text-orange-500" size={42} /></div>
        {loading && <div className="mt-8"><Skeleton rows={4} /></div>}
        {!loading && analytics && (
          <>
            <div className="mt-8 grid gap-4 md:grid-cols-5">
              {Object.entries(analytics.totals).map(([key, value]) => <div key={key} className="glass rounded-xl p-5"><p className="text-sm capitalize text-slate-500">{key}</p><p className="text-2xl font-black">{key === 'revenue' ? `₹${value}` : value}</p></div>)}
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="glass rounded-xl p-5"><h2 className="font-black">Monthly performance</h2><div className="mt-4 h-72"><ResponsiveContainer><BarChart data={analytics.monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Legend /><Bar dataKey="shipments" fill="#0b64d8" /><Bar dataKey="revenue" fill="#f97316" /></BarChart></ResponsiveContainer></div></div>
              <div className="glass rounded-xl p-5"><h2 className="font-black">Delivery stats</h2><div className="mt-4 h-72"><ResponsiveContainer><BarChart data={analytics.statusBreakdown}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="status" /><YAxis /><Tooltip /><Bar dataKey="count" fill="#f97316" /></BarChart></ResponsiveContainer></div></div>
            </div>
          </>
        )}

        <div className="mt-10 flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={18} /><input className="input pl-10" placeholder="Search shipment, sender, receiver" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} /></div>
          <select className="input md:w-56" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}><option value="">All statuses</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
          <button className="btn-secondary" onClick={load}>Filter</button>
        </div>

        <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-900"><tr><th className="p-4">ID</th><th>User</th><th>Route</th><th>Status</th><th>Update</th><th>Price</th><th>Delete</th></tr></thead>
            <tbody>{shipments.map((s) => <tr key={s._id} className="border-t border-slate-200 dark:border-slate-800"><td className="p-4 font-bold">{s.shipmentId}</td><td>{s.user?.name || 'User'}</td><td>{s.sender.city} to {s.receiver.city}</td><td><StatusBadge status={s.status} /></td><td><select className="input py-2" value={s.status} onChange={(e) => updateStatus(s, e.target.value)}>{statuses.map((st) => <option key={st}>{st}</option>)}</select></td><td>₹{s.price}</td><td><button className="text-red-600" onClick={() => removeShipment(s._id)} aria-label="Delete shipment"><Trash2 size={18} /></button></td></tr>)}</tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-xl p-5"><h2 className="font-black">Users</h2><div className="mt-4 space-y-3">{users.slice(0, 8).map((u) => <div key={u._id} className="flex justify-between rounded-lg border border-slate-200 p-3 dark:border-slate-800"><span>{u.name}<br /><small>{u.email}</small></span><strong>{u.role}</strong></div>)}</div></div>
          <div className="glass rounded-xl p-5"><h2 className="font-black">Contact messages</h2><div className="mt-4 space-y-3">{messages.slice(0, 8).map((m) => <div key={m._id} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800"><strong>{m.subject}</strong><p className="text-sm text-slate-600 dark:text-slate-300">{m.name} • {m.email}</p></div>)}</div></div>
        </div>
      </div>
    </section>
  )
}

export default AdminDashboard
