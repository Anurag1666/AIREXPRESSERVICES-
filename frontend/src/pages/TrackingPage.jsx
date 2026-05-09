import { Search } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import StatusBadge from '../components/StatusBadge'
import { downloadInvoice } from '../utils/invoice'

const TrackingPage = () => {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [shipment, setShipment] = useState(null)
  const [loading, setLoading] = useState(false)

  const track = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.get(`/shipments/track/${trackingNumber.trim()}`)
      setShipment(data.shipment)
    } catch (error) {
      setShipment(null)
      toast.error(error.response?.data?.message || 'Shipment not found')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section min-h-[calc(100svh-4rem)] bg-slate-50 dark:bg-[#08111f]">
      <title>Track Shipment | AIREXPRESSERVICES</title>
      <div className="container">
        <h1 className="text-4xl font-black">Track shipment</h1>
        <form onSubmit={track} className="mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <input className="input" placeholder="Enter tracking number, e.g. AIX260509DLV82" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())} required />
          <button className="btn-primary" disabled={loading}><Search size={18} />{loading ? 'Tracking...' : 'Track'}</button>
        </form>
        {shipment && (
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between gap-4"><h2 className="text-2xl font-black">{shipment.shipmentId}</h2><StatusBadge status={shipment.status} /></div>
              <p className="mt-4 text-slate-600 dark:text-slate-300">Current location</p>
              <p className="text-xl font-bold">{shipment.currentLocation}</p>
              <p className="mt-4 text-slate-600 dark:text-slate-300">Estimated delivery</p>
              <p className="font-bold">{new Date(shipment.estimatedDeliveryDate).toLocaleDateString()}</p>
              <button className="btn-secondary mt-5 w-full" onClick={() => downloadInvoice(shipment)}>Generate invoice</button>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-xl font-black">Tracking history</h3>
              <div className="mt-5 space-y-4">
                {shipment.trackingHistory?.map((item) => <div key={item._id || item.timestamp} className="border-l-4 border-orange-500 pl-4"><div className="flex flex-wrap items-center gap-2"><StatusBadge status={item.status} /><span className="text-sm text-slate-500">{new Date(item.timestamp).toLocaleString()}</span></div><p className="mt-2 font-bold">{item.location}</p><p className="text-sm text-slate-600 dark:text-slate-300">{item.note}</p></div>)}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default TrackingPage
