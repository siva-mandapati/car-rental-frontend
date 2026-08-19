import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, Lock } from 'lucide-react'
import api, { getErrorMessage } from '../api/axios'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

const ResetPasswordPage = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''

  const [formData, setFormData] = useState({ password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading) return
    if (!validateForm()) return

    setLoading(true)
    try {
      const { data } = await api.post('/auth/reset-password', {
        token,
        password: formData.password
      })

      toast.success(data.message, {
        style: {
          border: '1px solid #e63022',
          background: '#0a0a0a',
          color: '#f5f2ee',
        },
      })
      navigate('/login')
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not reset your password'), {
        style: {
          border: '1px solid #ef4444',
          background: '#0a0a0a',
          color: '#f5f2ee',
        },
      })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Car Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200"
          alt="Luxury car"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a]/50"></div>
        <div className="absolute bottom-8 left-8 right-8">
          <h2 className="font-heading text-3xl text-white mb-2">Back in the Driver's Seat</h2>
          <p className="text-white/80">Choose a new password to continue</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 bg-[#0a0a0a] flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <div className="mb-8">
            <h1 className="font-heading text-4xl md:text-5xl text-[#f5f2ee] mb-2">
              RESET <span className="text-[#e63022]">PASSWORD</span>
            </h1>
            <p className="text-gray-400">Set a new password for your account</p>
          </div>

          <div className="bg-[#1a1a1a] rounded-lg p-8 border border-[#2a2a2a]">
            {!token ? (
              <div className="space-y-5">
                <p className="text-[#f5f2ee]">
                  This reset link is missing its token, so it can't be used.
                </p>
                <Link
                  to="/forgot-password"
                  className="inline-block text-[#e63022] hover:text-white transition-colors"
                >
                  Request a new reset link
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] text-[#f5f2ee] pl-10 pr-12 py-3 rounded border border-[#2a2a2a] focus:border-[#e63022] focus:outline-none transition-colors"
                      placeholder="Create a password (min 6 chars)"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-500 hover:text-[#e63022] transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-[#e63022] text-sm mt-1">{errors.password}</p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] text-[#f5f2ee] pl-10 pr-4 py-3 rounded border border-[#2a2a2a] focus:border-[#e63022] focus:outline-none transition-colors"
                      placeholder="Re-enter your new password"
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-[#e63022] text-sm mt-1">{errors.confirmPassword}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#e63022] text-white py-3 rounded font-medium hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <LoadingSpinner size="small" />
                      Updating password...
                    </span>
                  ) : (
                    'Reset Password'
                  )}
                </button>
              </form>
            )}

            <div className="mt-6 text-center">
              <Link to="/login" className="text-gray-400 hover:text-[#e63022] transition-colors">
                Back to sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPasswordPage
