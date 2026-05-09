import { Link } from 'react-router-dom'

const NotFound = () => (
  <section className="grid min-h-[calc(100svh-4rem)] place-items-center bg-slate-50 px-4 text-center dark:bg-[#08111f]">
    <title>404 | AIREXPRESSERVICES</title>
    <div>
      <p className="text-sm font-black text-orange-500">404</p>
      <h1 className="mt-2 text-4xl font-black">This route is off the manifest</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">The page you requested is not available.</p>
      <Link className="btn-primary mt-6" to="/">Return home</Link>
    </div>
  </section>
)

export default NotFound
