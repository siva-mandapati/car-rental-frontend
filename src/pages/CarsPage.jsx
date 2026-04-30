import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, X, Search } from 'lucide-react'
import api from '../api/axios'
import { MOCK_CARS } from '../data/mockCars'
import CarCard from '../components/CarCard'
import LoadingSpinner from '../components/LoadingSpinner'

const CarsPage = () => {
  const [cars, setCars] = useState([])
  const [displayCars, setDisplayCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [usingMockData, setUsingMockData] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    fuel: searchParams.get('fuel') || '',
    transmission: searchParams.get('transmission') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || ''
  })

  const categories = ['SUV', 'SEDAN', 'HATCHBACK', 'LUXURY']
  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid']
  const transmissions = ['Manual', 'Automatic']

  useEffect(() => {
    fetchCars()
  }, [])

  const filterCars = (carList) => {
    return carList.filter(car => {
      // Search filter (brand or model, case insensitive)
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const brandMatch = car.brand.toLowerCase().includes(query)
        const modelMatch = car.model.toLowerCase().includes(query)
        if (!brandMatch && !modelMatch) return false
      }
      
      // Category filter
      if (filters.category && car.category !== filters.category) return false
      
      // Fuel filter
      if (filters.fuel && car.fuelType !== filters.fuel) return false
      
      // Transmission filter
      if (filters.transmission && car.transmission !== filters.transmission) return false
      
      // Price filters
      if (filters.minPrice && car.pricePerDay < parseFloat(filters.minPrice)) return false
      if (filters.maxPrice && car.pricePerDay > parseFloat(filters.maxPrice)) return false
      
      return true
    })
  }

  const fetchCars = async () => {
    setLoading(true)
    try {
      const response = await api.get('/cars')
      const apiCars = response.data
      
      if (apiCars.length === 0) {
        setCars(MOCK_CARS)
        setDisplayCars(filterCars(MOCK_CARS))
        setUsingMockData(true)
      } else {
        setCars(apiCars)
        setDisplayCars(filterCars(apiCars))
        setUsingMockData(false)
      }
    } catch (error) {
      console.error('Error fetching cars:', error)
      setCars(MOCK_CARS)
      setDisplayCars(filterCars(MOCK_CARS))
      setUsingMockData(true)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    
    const params = new URLSearchParams()
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.append(k, v)
    })
    if (searchQuery) params.append('search', searchQuery)
    setSearchParams(params)
    
    setDisplayCars(filterCars(cars))
  }

  const handleSearchChange = (e) => {
    const query = e.target.value
    setSearchQuery(query)
    
    const params = new URLSearchParams(searchParams)
    if (query) {
      params.set('search', query)
    } else {
      params.delete('search')
    }
    setSearchParams(params)
    
    setDisplayCars(filterCars(cars))
  }

  const clearFilters = () => {
    setFilters({
      category: '',
      fuel: '',
      transmission: '',
      minPrice: '',
      maxPrice: ''
    })
    setSearchParams({})
    setDisplayCars(cars)
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading text-4xl md:text-5xl text-text-primary mb-2">
            OUR <span className="text-accent">FLEET</span>
          </h1>
          <p className="text-text-secondary mb-6">
            {displayCars.length} {displayCars.length === 1 ? 'car' : 'cars'} available
            {usingMockData && (
              <span className="ml-2 text-yellow-500 text-sm">(Demo Mode)</span>
            )}
          </p>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search by brand or model..."
                className="w-full bg-[#1a1a1a] text-[#f5f2ee] pl-10 pr-4 py-3 rounded-lg border border-[#2a2a2a] focus:border-[#e63022] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('')
                    const params = new URLSearchParams(searchParams)
                    params.delete('search')
                    setSearchParams(params)
                    setDisplayCars(filterCars(cars))
                  }}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#e63022]"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => handleFilterChange('category', '')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filters.category === ''
                  ? 'bg-accent text-white'
                  : 'bg-card-bg text-text-secondary hover:text-accent border border-gray-800'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilterChange('category', cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filters.category === cat
                    ? 'bg-accent text-white'
                    : 'bg-card-bg text-text-secondary hover:text-accent border border-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="lg:hidden flex items-center gap-2 bg-card-bg px-4 py-2 rounded text-text-primary"
          >
            <Filter className="h-5 w-5" />
            Filters
          </button>

          {/* Filter Sidebar */}
          <div className={`lg:w-64 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-card-bg rounded-lg p-6 sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-heading text-2xl text-text-primary">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-text-secondary hover:text-accent text-sm flex items-center gap-1"
                >
                  <X className="h-4 w-4" />
                  Clear
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="text-text-primary font-medium mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={filters.category === cat}
                        onChange={() => handleFilterChange('category', cat)}
                        className="accent-accent"
                      />
                      <span className="text-text-secondary">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Fuel Type Filter */}
              <div className="mb-6">
                <h4 className="text-text-primary font-medium mb-3">Fuel Type</h4>
                <div className="space-y-2">
                  {fuelTypes.map((fuel) => (
                    <label key={fuel} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="fuel"
                        checked={filters.fuel === fuel}
                        onChange={() => handleFilterChange('fuel', fuel)}
                        className="accent-accent"
                      />
                      <span className="text-text-secondary">{fuel}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Transmission Filter */}
              <div className="mb-6">
                <h4 className="text-text-primary font-medium mb-3">Transmission</h4>
                <div className="space-y-2">
                  {transmissions.map((trans) => (
                    <label key={trans} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="transmission"
                        checked={filters.transmission === trans}
                        onChange={() => handleFilterChange('transmission', trans)}
                        className="accent-accent"
                      />
                      <span className="text-text-secondary">{trans}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h4 className="text-text-primary font-medium mb-3">Price Range ($/day)</h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="w-full bg-background text-text-primary px-3 py-2 rounded border border-gray-800 focus:border-accent focus:outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="w-full bg-background text-text-primary px-3 py-2 rounded border border-gray-800 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Cars Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center py-20">
                <LoadingSpinner size="large" />
              </div>
            ) : displayCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {displayCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-text-secondary text-xl">No cars found matching your filters.</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 text-accent hover:text-white transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarsPage
