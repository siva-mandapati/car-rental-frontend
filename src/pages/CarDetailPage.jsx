import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Users, Fuel, Settings, Calendar, MapPin, ChevronLeft, Check, DollarSign } from 'lucide-react'
import api from '../api/axios'
import { MOCK_CARS } from '../data/mockCars'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

const CarDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState(false)

  useEffect(() => {
    fetchCar()
  }, [id])

  const fetchCar = async () => {
    setLoading(true)
    try {
      // Check if it's a mock car
      if (id && id.startsWith('mock-')) {
        const mockCar = MOCK_CARS.find(c => c.id === id)
        if (mockCar) {
          setCar(mockCar)
        } else {
          setCar(null)
        }
      } else {
        // Real MongoDB car - fetch from API
        const response = await api.get(`/cars/${id}`)
        setCar(response.data)
      }
    } catch (error) {
      console.error('Error fetching car:', error)
      // Try to find in mock cars as fallback
      const mockCar = MOCK_CARS.find(c => c.id === id)
      if (mockCar) {
        setCar(mockCar)
      } else {
        setCar(null)
      }
    } finally {
      setLoading(false)
    }
  }

  const calculateTotalDays = () => {
    if (!pickupDate || !returnDate) return 0
    const start = new Date(pickupDate)
    const end = new Date(returnDate)
    const diffTime = end - start
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  }

  const calculateTotalPrice = () => {
    const days = calculateTotalDays()
    if (!days || !car) return 0
    return (days * parseFloat(car.pricePerDay)).toFixed(2)
  }

  const handleBookNow = () => {
    if (!pickupDate || !returnDate) {
      toast.error('Please select both pickup and return dates', {
        style: {
          border: '1px solid #ef4444',
          background: '#0a0a0a',
          color: '#f5f2ee',
        },
      })
      return
    }

    if (new Date(returnDate) <= new Date(pickupDate)) {
      toast.error('Return date must be after pickup date', {
        style: {
          border: '1px solid #ef4444',
          background: '#0a0a0a',
          color: '#f5f2ee',
        },
      })
      return
    }

    const totalDays = calculateTotalDays()
    const totalPrice = calculateTotalPrice()

    // Create booking object
    const booking = {
      id: Date.now().toString(),
      carId: id,
      carName: `${car.brand} ${car.model}`,
      imageUrl: car.imageUrl,
      pickupDate,
      returnDate,
      totalDays,
      totalPrice,
      status: 'CONFIRMED',
      bookedAt: new Date().toISOString()
    }

    // Save to localStorage
    const existingBookings = JSON.parse(localStorage.getItem('myBookings') || '[]')
    localStorage.setItem('myBookings', JSON.stringify([...existingBookings, booking]))

    setBookingSuccess(true)
    
    toast.success('Car booked successfully! 🚗', {
      style: {
        border: '1px solid #e63022',
        background: '#0a0a0a',
        color: '#f5f2ee',
      },
    })
    
    // Reset after 4 seconds
    setTimeout(() => {
      setBookingSuccess(false)
      setPickupDate('')
      setReturnDate('')
    }, 4000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    )
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text-secondary">Car not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-6"
        >
          <ChevronLeft className="h-5 w-5" />
          Back to Cars
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Car Image */}
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={car.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800'}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-64 sm:h-80 md:h-96 object-cover"
              />
              {!car.available && (
                <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                  <span className="bg-accent text-white px-4 sm:px-6 py-2 sm:py-3 rounded font-heading text-lg sm:text-2xl">CURRENTLY UNAVAILABLE</span>
                </div>
              )}
            </div>
          </div>

          {/* Car Details */}
          <div className="space-y-6">
            <div>
              <span className="bg-accent text-white px-3 py-1 rounded text-sm">{car.category}</span>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl text-text-primary mt-4">{car.brand}</h1>
              <p className="text-xl sm:text-2xl text-text-secondary">{car.model} {car.year}</p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-card-bg p-4 rounded-lg text-center">
                <Users className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-text-secondary text-sm">Seats</p>
                <p className="text-text-primary font-medium">{car.seats}</p>
              </div>
              <div className="bg-card-bg p-4 rounded-lg text-center">
                <Fuel className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-text-secondary text-sm">Fuel Type</p>
                <p className="text-text-primary font-medium">{car.fuelType}</p>
              </div>
              <div className="bg-card-bg p-4 rounded-lg text-center">
                <Settings className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-text-secondary text-sm">Transmission</p>
                <p className="text-text-primary font-medium">{car.transmission}</p>
              </div>
              <div className="bg-card-bg p-4 rounded-lg text-center">
                <DollarSign className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-text-secondary text-sm">Price/Day</p>
                <p className="text-text-primary font-medium">${car.pricePerDay}</p>
              </div>
              <div className="bg-card-bg p-4 rounded-lg text-center">
                <MapPin className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-text-secondary text-sm">Location</p>
                <p className="text-text-primary font-medium">{car.location}</p>
              </div>
              <div className="bg-card-bg p-4 rounded-lg text-center">
                <Calendar className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-text-secondary text-sm">Year</p>
                <p className="text-text-primary font-medium">{car.year}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-text-secondary">
              <MapPin className="h-5 w-5 text-accent" />
              <span>Available at: {car.location}</span>
            </div>

            <div className="bg-card-bg p-6 rounded-lg">
              <h3 className="font-heading text-2xl text-text-primary mb-4">Book This Car</h3>
              
              {car.available ? (
                bookingSuccess ? (
                  <div className="bg-green-500 bg-opacity-20 border border-green-500 text-green-400 p-6 rounded-lg mb-6 text-center">
                    <p className="text-2xl font-bold mb-2">Booked Successfully!</p>
                    <p className="text-lg">Your car has been reserved.</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-text-secondary text-sm mb-2">
                          <Calendar className="inline h-4 w-4 mr-1" />
                          Pickup Date
                        </label>
                        <input
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-text-secondary text-sm mb-2">
                          <Calendar className="inline h-4 w-4 mr-1" />
                          Return Date
                        </label>
                        <input
                          type="date"
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          min={pickupDate || new Date().toISOString().split('T')[0]}
                          className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    {pickupDate && returnDate && (
                      <div className="bg-background p-4 rounded mb-6">
                        <div className="flex justify-between text-text-secondary mb-2">
                          <span>Duration:</span>
                          <span>{calculateTotalDays()} days</span>
                        </div>
                        <div className="flex justify-between text-text-secondary mb-2">
                          <span>Price per day:</span>
                          <span>${car.pricePerDay}</span>
                        </div>
                        <div className="flex justify-between text-text-primary font-bold text-xl pt-2 border-t border-gray-800">
                          <span>Total:</span>
                          <span className="text-accent">${calculateTotalPrice()}</span>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={handleBookNow}
                      className="w-full bg-accent text-white py-4 rounded font-medium text-lg hover:bg-opacity-90 transition-colors"
                    >
                      Book Now
                    </button>
                  </>
                )
              ) : (
                <div className="text-center py-8">
                  <p className="text-text-secondary text-xl">This car is currently unavailable for booking.</p>
                  <button
                    onClick={() => navigate('/cars')}
                    className="mt-4 text-accent hover:text-white transition-colors"
                  >
                    Browse other cars
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-text-secondary">
                <Check className="h-5 w-5 text-accent" />
                <span>Free cancellation up to 24 hours before pickup</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Check className="h-5 w-5 text-accent" />
                <span>Instant confirmation</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Check className="h-5 w-5 text-accent" />
                <span>24/7 roadside assistance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarDetailPage
