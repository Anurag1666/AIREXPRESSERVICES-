import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import StatusBadge from '../components/StatusBadge'
import { downloadInvoice } from '../utils/invoice'

const blankAddress = { name: '', phone: '', email: '', address: '', city: '', state: '', pincode: '' }

const BookingPage = () => {
  const [form, setForm] = useState({ sender: blankAddress, receiver: blankAddress, packageType: 'Parcel', deliverySpeed: 'Standard', weight: 1, distance: 10 })
  const [price, setPrice] = useState(0)
  const [shipments, setShipments] = useState([])

  const updateAddress = (type, field, value) => setForm((prev) => ({ ...prev, [type]: { ...prev[type], [field]: value } }))
  const loadShipments = async () => {
    const { data } = await api.get('/shipments/my')
    setShipments(data.shipments)
  }

  useEffect(() => {
    api.post('/shipments/calculate', form).then(({ data }) => setPrice(data.price)).catch(() => {})
    // Recalculate only when pricing inputs change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.packageType, form.deliverySpeed, form.weight, form.distance])

  useEffect(() => {
    const loadInitialShipments = async () => {
      await loadShipments()
    }
    loadInitialShipments().catch(() => {})
    // The user's shipment list is loaded once on page entry.
  }, [])

  const submit = async (event) => {
    event.preventDefault()
    try {
      const { data } = await api.post('/shipments', form)
      toast.success(`Shipment ${data.shipment.shipmentId} created`)
      setForm({ sender: blankAddress, receiver: blankAddress, packageType: 'Parcel', deliverySpeed: 'Standard', weight: 1, distance: 10 })
      loadShipments()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not create shipment')
    }
  }

  const fields = ['name', 'phone', 'email', 'address', 'city', 'state', 'pincode']

  return (
    <section className="section bg-slate-50 dark:bg-[#08111f]">
      <title>Book Pickup | AIREXPRESSERVICES</title>
      <div className="container">
        <h1 className="text-4xl font-black">Book pickup</h1>
        <form onSubmit={submit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-6 lg:grid-cols-2">
            {['sender', 'receiver'].map((type) => <div key={type} className="glass rounded-xl p-6"><h2 className="text-xl font-black capitalize">{type} details</h2>{fields.map((field) => <input key={field} className="input mt-3" placeholder={field[0].toUpperCase() + field.slice(1)} value={form[type][field]} onChange={(e) => updateAddress(type, field, e.target.value)} required={field !== 'email'} />)}</div>)}
          </div>
          <aside className="glass h-fit rounded-xl p-6">
            <h2 className="text-xl font-black">Package</h2>
            <select className="input mt-3" value={form.packageType} onChange={(e) => setForm({ ...form, packageType: e.target.value })}>{['Document', 'Parcel', 'Fragile', 'Heavy'].map((v) => <option key={v}>{v}</option>)}</select>
            <select className="input mt-3" value={form.deliverySpeed} onChange={(e) => setForm({ ...form, deliverySpeed: e.target.value })}>{['Standard', 'Express', 'Priority'].map((v) => <option key={v}>{v}</option>)}</select>
            <input className="input mt-3" type="number" min="0.1" step="0.1" placeholder="Weight kg" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
            <input className="input mt-3" type="number" min="1" placeholder="Distance km" value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} />
            <div className="mt-5 rounded-lg bg-blue-700 p-4 text-white"><p>Estimated price</p><p className="text-3xl font-black">₹{price}</p></div>
            <button className="btn-primary mt-4 w-full">Create shipment</button>
          </aside>
        </form>

        <h2 className="mt-12 text-2xl font-black">My shipments</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-900"><tr><th className="p-4">Shipment</th><th>Receiver</th><th>Status</th><th>Price</th><th>Invoice</th></tr></thead>
            <tbody>{shipments.map((s) => <tr key={s._id} className="border-t border-slate-200 dark:border-slate-800"><td className="p-4 font-bold">{s.shipmentId}</td><td>{s.receiver.name}</td><td><StatusBadge status={s.status} /></td><td>₹{s.price}</td><td><button className="text-sm font-bold text-blue-700 dark:text-blue-300" onClick={() => downloadInvoice(s)}>Download</button></td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default BookingPage
