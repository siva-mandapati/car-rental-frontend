import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft } from 'lucide-react'
import api, { getErrorMessage } from '../api/axios'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading) return

    if (!email.trim()) {
      setError('Email is required')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email')
      return
    }
    setError('')

    setLoading(true)
    try {
      const { data } = await api.post('/auth/forgot-password', { email: email.trim().toLowerCase() })
      setSent(true)

      if (import.meta.env.DEV && data.resetToken) {
        console.info('[dev] password reset link:', `${window.location.origin}/reset-password?token=${data.resetToken}`)
      }

      toast.success(data.message, {
        style: {
          border: '1px solid #e63022',
          background: '#0a0a0a',
          color: '#f5f2ee',
        },
      })
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not send the reset link'), {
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

  return (
    <div className="min-h-screen flex">
      {/* Left side - Car Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200"
          alt="Luxury car"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a]/50"></div>
        <div className="absolute bottom-8 left-8 right-8">
          <h2 className="font-heading text-3xl text-white mb-2">Locked Out?</h2>
          <p className="text-white/80">We'll get you back on the road</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 bg-[#0a0a0a] flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <div className="mb-8">
            <h1 className="font-heading text-4xl md:text-5xl text-[#f5f2ee] mb-2">
              FORGOT <span className="text-[#e63022]">PASSWORD</span>
            </h1>
            <p className="text-gray-400">
              Enter your email and we'll send you a link to reset your password
            </p>
          </div>

          <div className="bg-[#1a1a1a] rounded-lg p-8 border border-[#2a2a2a]">
            {sent ? (
              <div className="space-y-5">
                <p className="text-[#f5f2ee]">
                  If an account exists for <span className="text-[#e63022]">{email}</span>, a password
                  reset link is on its way.
                </p>
                <p className="text-gray-400 text-sm">
                  The link expires in 30 minutes. Check your spam folder if it doesn't arrive.
                </p>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-[#e63022] hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to sign in
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (error) setError('')
                      }}
                      className="w-full bg-[#0a0a0a] text-[#f5f2ee] pl-10 pr-4 py-3 rounded border border-[#2a2a2a] focus:border-[#e63022] focus:outline-none transition-colors"
                      placeholder="Enter your email"
                    />
                  </div>
                  {error && <p className="text-[#e63022] text-sm mt-1">{error}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#e63022] text-white py-3 rounded font-medium hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <LoadingSpinner size="small" />
                      Sending link...
                    </span>
                  ) : (
                    'Send Reset Link'
                  )}
                </button>
              </form>
            )}

            {!sent && (
              <div className="mt-6 text-center">
                <Link to="/login" className="text-gray-400 hover:text-[#e63022] transition-colors">
                  Back to sign in
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordPage
