import { useState, useEffect } from 'react'
import { User, Mail, Phone, Car, DollarSign, Calendar, Edit2, Check, X } from 'lucide-react'
import toast from 'react-hot-toast'

const ProfilePage = () => {
  const [user, setUser] = useState(null)
  const [bookings, setBookings] = useState([])
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ name: '', phone: '' })

  useEffect(() => {
    // Load user from localStorage
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
    setUser(storedUser)
    setEditForm({ name: storedUser.name || '', phone: storedUser.phone || '' })

    // Load bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem('myBookings') || '[]')
    setBookings(storedBookings)
  }, [])

  const handleSaveProfile = () => {
    if (!editForm.name.trim()) {
      toast.error('Name is required', {
        style: {
          border: '1px solid #ef4444',
          background: '#0a0a0a',
          color: '#f5f2ee',
        },
      })
      return
    }

    const updatedUser = { ...user, name: editForm.name, phone: editForm.phone }
    localStorage.setItem('user', JSON.stringify(updatedUser))
    setUser(updatedUser)
    setIsEditing(false)
    
    toast.success('Profile updated successfully', {
      style: {
        border: '1px solid #e63022',
        background: '#0a0a0a',
        color: '#f5f2ee',
      },
    })
  }

  const handleCancel = () => {
    setEditForm({ name: user.name || '', phone: user.phone || '' })
    setIsEditing(false)
  }

  // Calculate stats
  const totalBookings = bookings.length
  const totalSpent = bookings.reduce((sum, b) => sum + parseFloat(b.totalPrice || 0), 0)
  const activeBookings = bookings.filter(b => b.status === 'CONFIRMED').length

  // Get recent bookings (last 3)
  const recentBookings = [...bookings].reverse().slice(0, 3)

  // Get first name
  const firstName = user?.name?.split(' ')[0] || 'User'
  // Get first letter for avatar
  const avatarLetter = firstName.charAt(0).toUpperCase()

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#e63022]"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl md:text-5xl text-[#f5f2ee] mb-8">
          MY <span className="text-[#e63022]">PROFILE</span>
        </h1>

        {/* Profile Header */}
        <div className="bg-[#1a1a1a] rounded-lg p-6 md:p-8 border border-[#2a2a2a] mb-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#e63022] flex items-center justify-center flex-shrink-0">
              <span className="font-heading text-4xl md:text-5xl text-white">{avatarLetter}</span>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Full Name</label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full md:w-80 bg-[#0a0a0a] text-[#f5f2ee] px-4 py-2 rounded border border-[#2a2a2a] focus:border-[#e63022] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      className="w-full md:w-80 bg-[#0a0a0a] text-[#f5f2ee] px-4 py-2 rounded border border-[#2a2a2a] focus:border-[#e63022] focus:outline-none"
                    />
                  </div>
                  <div className="flex gap-3 justify-center md:justify-start">
                    <button
                      onClick={handleSaveProfile}
                      className="flex items-center gap-2 bg-[#e63022] text-white px-4 py-2 rounded hover:bg-opacity-90 transition-colors"
                    >
                      <Check className="h-4 w-4" />
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 bg-[#2a2a2a] text-gray-400 px-4 py-2 rounded hover:text-white transition-colors"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="font-heading text-3xl text-[#f5f2ee] mb-2">{user.name}</h2>
                  <div className="space-y-2 text-gray-400">
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{user.email}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{user.phone || 'No phone added'}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="mt-4 flex items-center gap-2 text-[#e63022] hover:text-white transition-colors"
                  >
                    <Edit2 className="h-4 w-4" />
                    Edit Profile
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#e63022]/20 flex items-center justify-center">
                <Car className="h-5 w-5 text-[#e63022]" />
              </div>
              <span className="text-gray-400 text-sm">Total Bookings</span>
            </div>
            <p className="font-heading text-3xl text-[#f5f2ee]">{totalBookings}</p>
          </div>

          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#e63022]/20 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-[#e63022]" />
              </div>
              <span className="text-gray-400 text-sm">Total Spent</span>
            </div>
            <p className="font-heading text-3xl text-[#f5f2ee]">${totalSpent.toFixed(2)}</p>
          </div>

          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#e63022]/20 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-[#e63022]" />
              </div>
              <span className="text-gray-400 text-sm">Active Bookings</span>
            </div>
            <p className="font-heading text-3xl text-[#f5f2ee]">{activeBookings}</p>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
          <h3 className="font-heading text-2xl text-[#f5f2ee] mb-4">Recent Bookings</h3>
          
          {recentBookings.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No bookings yet</p>
          ) : (
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a]"
                >
                  <img
                    src={booking.imageUrl}
                    alt={booking.carName}
                    className="w-16 h-16 rounded object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="text-[#f5f2ee] font-medium">{booking.carName}</h4>
                    <p className="text-gray-400 text-sm">
                      {booking.pickupDate} → {booking.returnDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#e63022] font-medium">${booking.totalPrice}</p>
                    <p className="text-gray-400 text-sm">{booking.totalDays} days</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
