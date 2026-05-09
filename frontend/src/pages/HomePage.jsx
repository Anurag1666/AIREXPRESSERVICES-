import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Clock3, Globe2, Package, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  ['Express Courier', 'Priority movement for time-sensitive packages.', Clock3],
  ['Domestic Freight', 'Reliable metro-to-metro and regional logistics.', Truck],
  ['Document Delivery', 'Secure handling for contracts, KYC and legal files.', Package],
  ['Business Logistics', 'Recurring pickup, returns and COD-ready workflows.', Globe2],
]

const HomePage = () => (
  <>
    <title>AIREXPRESSERVICES | Fast, Safe & Reliable Courier Solutions</title>
    <section className="relative overflow-hidden bg-white dark:bg-slate-950">
      <div className="container grid min-h-[calc(100svh-4rem)] items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-200">Delhi based courier network for modern businesses</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-950 md:text-6xl dark:text-white">Fast, Safe & Reliable Courier Solutions</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-300">Book pickups, track shipments, manage delivery status and keep customers informed with AIREXPRESSERVICES.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/track" className="btn-primary">Track Shipment <ArrowRight size={18} /></Link>
            <Link to="/book" className="btn-secondary">Book Pickup</Link>
          </div>
        </motion.div>
        <motion.div className="relative min-h-[420px]" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65 }}>
          <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(135deg,#0b64d8,#ffffff,#f97316)] opacity-80" />
          <motion.div animate={{ x: [0, 18, 0] }} transition={{ duration: 3.5, repeat: Infinity }} className="glass absolute left-6 right-6 top-14 rounded-xl p-6">
            <Truck className="text-orange-500" size={64} />
            <h2 className="mt-5 text-2xl font-black">AIX260509DLV82</h2>
            <p className="text-slate-600 dark:text-slate-300">Out For Delivery • Connaught Place, Delhi</p>
          </motion.div>
          <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 4, repeat: Infinity }} className="glass absolute bottom-10 left-10 right-10 rounded-xl p-5">
            <div className="flex items-center justify-between"><span className="font-bold">Estimated delivery</span><span className="text-orange-500">Today</span></div>
            <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-2 w-4/5 rounded-full bg-orange-500" /></div>
          </motion.div>
        </motion.div>
      </div>
    </section>

    <section className="section bg-slate-50 dark:bg-[#08111f]">
      <div className="container grid gap-4 md:grid-cols-4">
        {services.map(([title, text, Icon]) => <div key={title} className="glass rounded-xl p-6"><Icon className="text-blue-700 dark:text-blue-300" /><h3 className="mt-4 font-black">{title}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{text}</p></div>)}
      </div>
    </section>

    <section className="section bg-white dark:bg-slate-950">
      <div className="container grid gap-10 lg:grid-cols-2">
        <div><h2 className="text-3xl font-black">Why choose us</h2><p className="mt-4 text-slate-600 dark:text-slate-300">Operational visibility, disciplined delivery workflows and responsive support for small teams and growing businesses.</p></div>
        <div className="grid gap-4 sm:grid-cols-2">
          {['GPS-ready tracking updates', 'Transparent price calculation', 'Secure package handling', 'Admin delivery controls'].map((item) => <div key={item} className="flex gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800"><BadgeCheck className="text-orange-500" /><span className="font-bold">{item}</span></div>)}
        </div>
      </div>
    </section>

    <section className="section bg-blue-700 text-white">
      <div className="container grid gap-6 text-center md:grid-cols-4">
        {['25K+ Parcels', '98% On-time', '120+ Cities', '24/7 Support'].map((stat) => <div key={stat}><p className="text-3xl font-black">{stat.split(' ')[0]}</p><p>{stat.substring(stat.indexOf(' ') + 1)}</p></div>)}
      </div>
    </section>

    <section className="section bg-slate-50 dark:bg-[#08111f]">
      <div className="container grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1"><h2 className="text-3xl font-black">Customers trust the route</h2><p className="mt-3 text-slate-600 dark:text-slate-300">Built for repeat shipping, not one-off guesswork.</p></div>
        {['Excellent pickup discipline and clear tracking.', 'The admin panel makes our dispatch desk much faster.'].map((quote, i) => <div key={quote} className="glass rounded-xl p-6"><ShieldCheck className="text-orange-500" /><p className="mt-4 text-lg font-semibold">“{quote}”</p><p className="mt-4 text-sm text-slate-500">Business customer {i + 1}</p></div>)}
      </div>
    </section>

    <section className="section bg-white dark:bg-slate-950">
      <div className="container grid gap-8 lg:grid-cols-2">
        <div><h2 className="text-3xl font-black">FAQ</h2>{['How do I track a shipment?', 'Can I book a pickup online?', 'Do you support express delivery?'].map((q) => <details key={q} className="mt-4 rounded-lg border border-slate-200 p-4 dark:border-slate-800"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 text-slate-600 dark:text-slate-300">Yes. Use the web app to track, book and manage courier requests end to end.</p></details>)}</div>
        <form className="glass rounded-xl p-6"><h3 className="text-xl font-black">Newsletter</h3><p className="mt-2 text-slate-600 dark:text-slate-300">Get logistics updates and service alerts.</p><input className="input mt-5" type="email" placeholder="Email address" /><button className="btn-primary mt-3 w-full" type="button">Subscribe</button></form>
      </div>
    </section>
  </>
)

export default HomePage
