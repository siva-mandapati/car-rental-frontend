import { useState, useEffect } from 'react'
import { Calendar, Clock, DollarSign, X, Car, MapPin, Check, Package, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const DashboardPage = () => {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    // Load bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem('myBookings') || '[]')
    setBookings(storedBookings)
  }, [])

  const handleCancel = (bookingId) => {
    const updatedBookings = bookings.filter(b => b.id !== bookingId)
    localStorage.setItem('myBookings', JSON.stringify(updatedBookings))
    setBookings(updatedBookings)
    toast.success('Booking cancelled', {
      style: {
        border: '1px solid #e63022',
        background: '#0a0a0a',
        color: '#f5f2ee',
      },
    })
  }

  // Determine the current step based on booking status and dates
  const getBookingStep = (booking) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const pickupDate = new Date(booking.pickupDate)
    pickupDate.setHours(0, 0, 0, 0)

    if (booking.status === 'COMPLETED') return 4
    if (booking.status === 'CONFIRMED') {
      if (pickupDate <= today) return 3
      return 2
    }
    if (booking.status === 'PENDING') return 1
    if (booking.status === 'CANCELLED') return 0
    return 1
  }

  // Calculate total amount spent
  const totalSpent = bookings.reduce((sum, booking) => {
    return sum + parseFloat(booking.totalPrice || 0)
  }, 0)

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl text-text-primary mb-2">
            MY <span className="text-accent">BOOKINGS</span>
          </h1>
          <p className="text-text-secondary mb-4">
            0 bookings found
          </p>

          <div className="bg-card-bg rounded-lg p-12 text-center">
            <Car className="h-16 w-16 text-text-secondary mx-auto mb-4" />
            <h3 className="font-heading text-2xl text-text-primary mb-2">No Bookings Yet</h3>
            <p className="text-text-secondary mb-6">
              You haven't made any car rentals yet. Browse our fleet and book your dream car today!
            </p>
            <Link
              to="/cars"
              className="inline-block bg-accent text-white px-6 py-3 rounded font-medium hover:bg-opacity-90 transition-colors"
            >
              Browse Cars
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-heading text-4xl md:text-5xl text-text-primary mb-2">
          MY <span className="text-accent">BOOKINGS</span>
        </h1>
        <p className="text-text-secondary mb-4">
          {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'} found
        </p>

        {/* Total Spent Card */}
        <div className="bg-card-bg rounded-lg p-6 mb-8 border border-gray-800">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-text-secondary text-sm">Total Amount Spent</p>
              <p className="font-heading text-3xl text-accent">${totalSpent.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2 text-green-500 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>All payments completed</span>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-card-bg rounded-lg overflow-hidden"
            >
              <div className="flex flex-col md:flex-row">
                {/* Car Image */}
                <div className="md:w-48 h-48 md:h-auto flex-shrink-0">
                  <img
                    src={booking.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=300'}
                    alt={booking.carName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Booking Details */}
                <div className="flex-1 p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-2xl text-text-primary">
                        {booking.carName}
                      </h3>
                      <p className="text-text-secondary">
                        Booked on {new Date(booking.bookedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="px-4 py-2 rounded font-medium bg-green-500 bg-opacity-20 text-green-500">
                      {booking.status}
                    </span>
                  </div>

                  {/* Status Timeline */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      {/* Step 1 - Booked */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          getBookingStep(booking) >= 1 
                            ? 'bg-[#e63022] text-white' 
                            : 'bg-[#2a2a2a] text-gray-500'
                        }`}>
                          {getBookingStep(booking) > 1 ? (
                            <Check className="h-5 w-5" />
                          ) : (
                            <CheckCircle className="h-5 w-5" />
                          )}
                        </div>
                        <span className={`text-xs mt-2 ${getBookingStep(booking) >= 1 ? 'text-[#e63022]' : 'text-gray-500'}`}>
                          Booked
                        </span>
                      </div>

                      {/* Connector 1-2 */}
                      <div className={`flex-1 h-1 mx-2 ${getBookingStep(booking) >= 2 ? 'bg-[#e63022]' : 'bg-[#2a2a2a]'}`}></div>

                      {/* Step 2 - Confirmed */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          getBookingStep(booking) >= 2 
                            ? 'bg-[#e63022] text-white' 
                            : 'bg-[#2a2a2a] text-gray-500'
                        }`}>
                          {getBookingStep(booking) > 2 ? (
                            <Check className="h-5 w-5" />
                          ) : (
                            <CheckCircle className="h-5 w-5" />
                          )}
                        </div>
                        <span className={`text-xs mt-2 ${getBookingStep(booking) >= 2 ? 'text-[#e63022]' : 'text-gray-500'}`}>
                          Confirmed
                        </span>
                      </div>

                      {/* Connector 2-3 */}
                      <div className={`flex-1 h-1 mx-2 ${getBookingStep(booking) >= 3 ? 'bg-[#e63022]' : 'bg-[#2a2a2a]'}`}></div>

                      {/* Step 3 - Ready for Pickup */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          getBookingStep(booking) >= 3 
                            ? 'bg-[#e63022] text-white' 
                            : 'bg-[#2a2a2a] text-gray-500'
                        }`}>
                          {getBookingStep(booking) > 3 ? (
                            <Check className="h-5 w-5" />
                          ) : (
                            <Package className="h-5 w-5" />
                          )}
                        </div>
                        <span className={`text-xs mt-2 ${getBookingStep(booking) >= 3 ? 'text-[#e63022]' : 'text-gray-500'}`}>
                          Ready for Pickup
                        </span>
                      </div>

                      {/* Connector 3-4 */}
                      <div className={`flex-1 h-1 mx-2 ${getBookingStep(booking) >= 4 ? 'bg-[#e63022]' : 'bg-[#2a2a2a]'}`}></div>

                      {/* Step 4 - Completed */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          getBookingStep(booking) >= 4 
                            ? 'bg-[#e63022] text-white' 
                            : 'bg-[#2a2a2a] text-gray-500'
                        }`}>
                          <CheckCircle className="h-5 w-5" />
                        </div>
                        <span className={`text-xs mt-2 ${getBookingStep(booking) >= 4 ? 'text-[#e63022]' : 'text-gray-500'}`}>
                          Completed
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-accent" />
                      <div>
                        <p className="text-text-secondary text-xs">Pickup Date</p>
                        <p className="text-text-primary">{booking.pickupDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-accent" />
                      <div>
                        <p className="text-text-secondary text-xs">Return Date</p>
                        <p className="text-text-primary">{booking.returnDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-accent" />
                      <div>
                        <p className="text-text-secondary text-xs">Duration</p>
                        <p className="text-text-primary">{booking.totalDays} days</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-accent" />
                      <div>
                        <p className="text-text-secondary text-xs">Total Price</p>
                        <p className="text-text-primary font-bold">${booking.totalPrice}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <button
                      onClick={() => handleCancel(booking.id)}
                      className="flex items-center gap-2 bg-red-500 bg-opacity-20 text-red-500 px-4 py-2 rounded hover:bg-opacity-30 transition-colors"
                    >
                      <X className="h-4 w-4" />
                      Cancel Booking
                    </button>
                    <div className="flex items-center gap-2 text-green-500">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">Ready for pickup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
