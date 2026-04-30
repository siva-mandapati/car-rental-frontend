import { useState, useEffect } from 'react'
import { Plus, Edit, Trash, X, Car, Calendar, DollarSign, Users } from 'lucide-react'
import { MOCK_CARS } from '../data/mockCars'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('cars')
  const [cars, setCars] = useState(MOCK_CARS)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(false)
  const [showCarForm, setShowCarForm] = useState(false)
  const [editingCar, setEditingCar] = useState(null)
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    pricePerDay: '',
    seats: '',
    fuelType: 'Petrol',
    transmission: 'Manual',
    category: 'SEDAN',
    imageUrl: '',
    location: '',
    available: true
  })

  const categories = ['SUV', 'SEDAN', 'HATCHBACK', 'LUXURY']
  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid']
  const transmissions = ['Manual', 'Automatic']
  const bookingStatuses = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']

  useEffect(() => {
    // Load cars from localStorage or use MOCK_CARS
    const storedCars = JSON.parse(localStorage.getItem('adminCars'))
    if (storedCars && storedCars.length > 0) {
      setCars(storedCars)
    } else {
      setCars(MOCK_CARS)
      localStorage.setItem('adminCars', JSON.stringify(MOCK_CARS))
    }
    
    // Load bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem('myBookings') || '[]')
    setBookings(storedBookings)
  }, [activeTab])

  const saveCars = (updatedCars) => {
    setCars(updatedCars)
    localStorage.setItem('adminCars', JSON.stringify(updatedCars))
  }

  const saveBookings = (updatedBookings) => {
    setBookings(updatedBookings)
    localStorage.setItem('myBookings', JSON.stringify(updatedBookings))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    try {
      if (editingCar) {
        const updatedCars = cars.map(c => c.id === editingCar.id ? { ...formData, id: c.id } : c)
        saveCars(updatedCars)
        toast.success('Car updated to fleet ✅', {
          style: {
            border: '1px solid #e63022',
            background: '#0a0a0a',
            color: '#f5f2ee',
          },
        })
      } else {
        const newCar = { ...formData, id: 'admin-' + Date.now() }
        const updatedCars = [...cars, newCar]
        saveCars(updatedCars)
        toast.success('Car added to fleet ✅', {
          style: {
            border: '1px solid #e63022',
            background: '#0a0a0a',
            color: '#f5f2ee',
          },
        })
      }
      setShowCarForm(false)
      setEditingCar(null)
      resetForm()
    } catch (error) {
      toast.error('Operation failed', {
        style: {
          border: '1px solid #ef4444',
          background: '#0a0a0a',
          color: '#f5f2ee',
        },
      })
    }
  }

  const handleDelete = (carId) => {
    if (!confirm('Are you sure you want to delete this car?')) return
    const updatedCars = cars.filter(c => c.id !== carId)
    saveCars(updatedCars)
    toast.success('Car removed from fleet', {
      style: {
        border: '1px solid #e63022',
        background: '#0a0a0a',
        color: '#f5f2ee',
      },
    })
  }

  const handleEdit = (car) => {
    setEditingCar(car)
    setFormData({
      brand: car.brand,
      model: car.model,
      year: car.year,
      pricePerDay: car.pricePerDay,
      seats: car.seats,
      fuelType: car.fuelType,
      transmission: car.transmission,
      category: car.category,
      imageUrl: car.imageUrl || '',
      location: car.location,
      available: car.available
    })
    setShowCarForm(true)
  }

  const handleStatusUpdate = (bookingId, newStatus) => {
    const updatedBookings = bookings.map(b => 
      b.id === bookingId ? { ...b, status: newStatus } : b
    )
    saveBookings(updatedBookings)
    toast.success('Booking status updated', {
      style: {
        border: '1px solid #e63022',
        background: '#0a0a0a',
        color: '#f5f2ee',
      },
    })
  }

  const resetForm = () => {
    setFormData({
      brand: '',
      model: '',
      year: '',
      pricePerDay: '',
      seats: '',
      fuelType: 'Petrol',
      transmission: 'Manual',
      category: 'SEDAN',
      imageUrl: '',
      location: '',
      available: true
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-500 bg-opacity-20 text-yellow-500'
      case 'CONFIRMED':
        return 'bg-green-500 bg-opacity-20 text-green-500'
      case 'CANCELLED':
        return 'bg-red-500 bg-opacity-20 text-red-500'
      case 'COMPLETED':
        return 'bg-gray-500 bg-opacity-20 text-gray-400'
      default:
        return 'bg-gray-500 bg-opacity-20 text-gray-400'
    }
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-heading text-4xl md:text-5xl text-text-primary mb-8">
          ADMIN <span className="text-accent">DASHBOARD</span>
        </h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => { setActiveTab('cars'); setShowCarForm(false); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'cars'
                ? 'bg-accent text-white'
                : 'bg-card-bg text-text-secondary hover:text-white'
            }`}
          >
            <Car className="h-5 w-5" />
            Cars Management
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'bookings'
                ? 'bg-accent text-white'
                : 'bg-card-bg text-text-secondary hover:text-white'
            }`}
          >
            <Calendar className="h-5 w-5" />
            Bookings Management
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner size="large" />
          </div>
        ) : activeTab === 'cars' ? (
          <div>
            {!showCarForm ? (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-heading text-2xl text-text-primary">
                    All Cars ({cars.length})
                  </h2>
                  <button
                    onClick={() => { setShowCarForm(true); setEditingCar(null); resetForm(); }}
                    className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded hover:bg-opacity-90 transition-colors"
                  >
                    <Plus className="h-5 w-5" />
                    Add Car
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full bg-card-bg rounded-lg overflow-hidden">
                    <thead>
                      <tr className="border-b border-gray-800">
                        <th className="text-left p-4 text-text-secondary font-medium">Car</th>
                        <th className="text-left p-4 text-text-secondary font-medium">Category</th>
                        <th className="text-left p-4 text-text-secondary font-medium">Price/Day</th>
                        <th className="text-left p-4 text-text-secondary font-medium">Status</th>
                        <th className="text-left p-4 text-text-secondary font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cars.map((car) => (
                        <tr key={car.id} className="border-b border-gray-800 hover:bg-card-hover">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={car.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=100'}
                                alt={car.brand}
                                className="w-12 h-12 rounded object-cover"
                              />
                              <div>
                                <p className="text-text-primary font-medium">{car.brand} {car.model}</p>
                                <p className="text-text-secondary text-sm">{car.year}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="bg-card-hover text-text-secondary px-2 py-1 rounded text-sm">
                              {car.category}
                            </span>
                          </td>
                          <td className="p-4 text-text-primary">${car.pricePerDay}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded text-sm ${car.available ? 'bg-green-500 bg-opacity-20 text-green-500' : 'bg-red-500 bg-opacity-20 text-red-500'}`}>
                              {car.available ? 'Available' : 'Booked'}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEdit(car)}
                                className="p-2 text-accent hover:bg-accent hover:bg-opacity-20 rounded transition-colors"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(car.id)}
                                className="p-2 text-red-500 hover:bg-red-500 hover:bg-opacity-20 rounded transition-colors"
                              >
                                <Trash className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="bg-card-bg rounded-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-heading text-2xl text-text-primary">
                    {editingCar ? 'Edit Car' : 'Add New Car'}
                  </h2>
                  <button
                    onClick={() => setShowCarForm(false)}
                    className="text-text-secondary hover:text-accent"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Brand *</label>
                    <input
                      type="text"
                      required
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Model *</label>
                    <input
                      type="text"
                      required
                      value={formData.model}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Year *</label>
                    <input
                      type="number"
                      required
                      min="2010"
                      max="2030"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Price per Day ($) *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      step="0.01"
                      value={formData.pricePerDay}
                      onChange={(e) => setFormData({ ...formData, pricePerDay: parseFloat(e.target.value) })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Seats *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="10"
                      value={formData.seats}
                      onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Fuel Type *</label>
                    <select
                      value={formData.fuelType}
                      onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    >
                      {fuelTypes.map(fuel => (
                        <option key={fuel} value={fuel}>{fuel}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Transmission *</label>
                    <select
                      value={formData.transmission}
                      onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    >
                      {transmissions.map(trans => (
                        <option key={trans} value={trans}>{trans}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Location *</label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-text-secondary text-sm mb-2">Image URL</label>
                    <input
                      type="url"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      className="w-full bg-background text-text-primary px-4 py-3 rounded border border-gray-800 focus:border-accent focus:outline-none"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <div className="md:col-span-2 flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.available}
                        onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                        className="accent-accent"
                      />
                      <span className="text-text-secondary">Available for booking</span>
                    </label>
                  </div>
                  <div className="md:col-span-2 flex gap-4">
                    <button
                      type="submit"
                      className="flex-1 bg-accent text-white py-3 rounded font-medium hover:bg-opacity-90 transition-colors"
                    >
                      {editingCar ? 'Update Car' : 'Add Car'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCarForm(false)}
                      className="px-6 py-3 border border-gray-800 text-text-secondary rounded hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="font-heading text-2xl text-text-primary mb-6">
              All Bookings ({bookings.length})
            </h2>

            <div className="grid gap-6">
              {bookings.map((booking) => (
                <div key={booking.id} className="bg-card-bg rounded-lg p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex gap-4">
                      <img
                        src={booking.car?.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=100'}
                        alt={booking.car?.brand}
                        className="w-20 h-20 rounded object-cover"
                      />
                      <div>
                        <h3 className="font-heading text-xl text-text-primary">
                          {booking.car?.brand} {booking.car?.model}
                        </h3>
                        <p className="text-text-secondary text-sm">
                          User ID: {booking.userId}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <span className="flex items-center gap-1 text-text-secondary">
                            <Calendar className="h-4 w-4" />
                            {booking.startDate} to {booking.endDate}
                          </span>
                          <span className="flex items-center gap-1 text-text-secondary">
                            <DollarSign className="h-4 w-4" />
                            ${booking.totalPrice}
                          </span>
                          <span className="flex items-center gap-1 text-text-secondary">
                            <Users className="h-4 w-4" />
                            {booking.totalDays} days
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                      <span className={`px-3 py-1 rounded text-sm ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                      <select
                        value={booking.status}
                        onChange={(e) => handleStatusUpdate(booking.id, e.target.value)}
                        className="bg-[#0a0a0a] text-[#f5f2ee] px-3 py-1 rounded border border-[#2a2a2a] focus:border-[#e63022] focus:outline-none text-sm"
                      >
                        {bookingStatuses.map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminPage
