import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Login() {
   
   const navigate = useNavigate()
   const [credentials, setCredentials] = useState({ email: '', password: '' })
   const [error, setError] = useState('')
   const [loading, setLoading] = useState(false)

   const handleChange = (e) => {
     setCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }))
   }

   const handleSubmit = async (e) => {
     e.preventDefault()
     setLoading(true)
     setError('')

     try {
      const response=await api.post('/auth/login', credentials);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem("user",JSON.stringify(response.data.user))
      alert("Login successful")
      navigate("/dashboard");
     } catch (err) {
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
<label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  name="email"
                  value={credentials.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
                  placeholder="Email address"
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
                 className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2  text-white"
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
onClick={() => setCredentials({ email: 'admin@example.com', password: 'password' })}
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
