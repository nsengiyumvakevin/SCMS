import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [credentials, setCredentials] = useState({ usernameOrEmail: '', password: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await login(credentials)
      navigate('/')
    } catch (err) {
      console.error('Login failed', err)
      setError(err.response?.data?.message || 'Login failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-white dark:bg-gray-900 rounded-xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="hidden md:flex items-center justify-center bg-linear-to-br from-blue-500 to-indigo-600 p-8">
          <div className="text-center text-white px-4">
            <h3 className="text-3xl font-semibold mb-2">Welcome Back</h3>
            <p className="opacity-90">Sign in to manage suppliers, shipments and deliveries.</p>
            <svg className="mx-auto mt-6 w-40 h-40 opacity-90" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L20 7v6c0 5-4 9-8 9s-8-4-8-9V7l8-5z" fill="rgba(255,255,255,0.12)" />
            </svg>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">Admin Sign In</h2>

          {error && (
            <div className="mb-4 text-sm text-red-700 bg-red-50 p-3 rounded">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Username or Email</label>
              <input
                name="usernameOrEmail"
                value={credentials.usernameOrEmail}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
                placeholder="username or email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                name="password"
                type="password"
                value={credentials.password}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
                placeholder="Your password"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md shadow-sm font-medium"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>

              <button
                type="button"
                onClick={() => setCredentials({ usernameOrEmail: 'admin', password: 'password' })}
                className="text-sm text-indigo-600 hover:underline"
              >
                Use demo admin
              </button>
            </div>

            <div className="text-sm text-gray-500">Forgot password? Contact your system administrator.</div>
          </form>
        </div>
      </div>
    </div>
  )
}
