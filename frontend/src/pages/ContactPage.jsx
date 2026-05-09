import { Mail, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const submit = async (event) => {
    event.preventDefault()
    try {
      const { data } = await api.post('/contact', form)
      toast.success(data.message)
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Message could not be sent')
    }
  }

  return (
    <section className="section bg-slate-50 dark:bg-[#08111f]">
      <title>Contact | AIREXPRESSERVICES</title>
      <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h1 className="text-4xl font-black">Contact AIREXPRESSERVICES</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">For bookings, business logistics and urgent delivery assistance.</p>
          <div className="mt-6 space-y-4">
            <p className="flex gap-3"><Mail className="text-orange-500" /> AIREXPRESSERVICES@gmail.com</p>
            <p className="flex gap-3"><Phone className="text-orange-500" /> +91 88002 62022</p>
            <p className="flex gap-3"><MapPin className="text-orange-500" /> Delhi, India</p>
          </div>
          <div className="mt-6 flex gap-3 text-blue-700 dark:text-blue-300"><Share2 /><MessageCircle /><Mail /></div>
          <iframe title="AIREXPRESSERVICES Delhi map" className="mt-8 h-72 w-full rounded-xl border-0" loading="lazy" src="https://www.google.com/maps?q=Delhi%20India&output=embed" />
        </div>
        <form onSubmit={submit} className="glass rounded-xl p-6">
          <h2 className="text-2xl font-black">Send a message</h2>
          {['name', 'email', 'phone', 'subject'].map((field) => <input key={field} className="input mt-3" type={field === 'email' ? 'email' : 'text'} placeholder={field[0].toUpperCase() + field.slice(1)} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} required={field !== 'phone'} />)}
          <textarea className="input mt-3 min-h-40" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          <button className="btn-primary mt-4 w-full">Submit enquiry</button>
        </form>
      </div>
    </section>
  )
}

export default ContactPage
