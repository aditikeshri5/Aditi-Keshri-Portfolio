import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-5 pt-24">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p className="text-mist">That address doesn't match anything on this site.</p>
      <Link className="btn btn-primary" to="/">Go to the home page</Link>
    </div>
  )
}
