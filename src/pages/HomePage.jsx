import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Shield, Clock, Headphones, Car, Users, MapPin, ChevronRight } from 'lucide-react'
import api from '../api/axios'
import { MOCK_CARS } from '../data/mockCars'
import CarCard from '../components/CarCard'
import LoadingSpinner from '../components/LoadingSpinner'

// Animated counter hook
const useCounter = (target, duration = 2000) => {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [target, duration])
  
  return count
}

const HomePage = () => {
  const [featuredCars, setFeaturedCars] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const carCount = useCounter(500, 2000)
  const customerCount = useCounter(10000, 2500)
  const cityCount = useCounter(50, 1500)

  useEffect(() => {
    fetchFeaturedCars()
  }, [])

  const fetchFeaturedCars = async () => {
    try {
      const response = await api.get('/cars')
      const apiCars = response.data
      if (apiCars.length > 0) {
        setFeaturedCars(apiCars.slice(0, 6))
      } else {
        setFeaturedCars(MOCK_CARS.slice(0, 6))
      }
    } catch (error) {
      console.error('Error fetching cars:', error)
      setFeaturedCars(MOCK_CARS.slice(0, 6))
    } finally {
      setLoading(false)
    }
  }

  const handleBrowseFleet = () => {
    navigate('/cars')
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600"
            alt="Luxury car"
            className="w-full h-full object-cover animate-floating"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-text-primary mb-4 sm:mb-6 animate-hero-heading">
              DRIVE YOUR <span className="text-accent">DREAMS</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-text-secondary mb-6 sm:mb-10 max-w-xl animate-hero-heading" style={{ animationDelay: '0.3s' }}>
              Premium car rentals for every journey. Experience luxury, performance, and comfort.
            </p>
            
            <button
              onClick={handleBrowseFleet}
              className="bg-accent text-white px-6 sm:px-10 py-3 sm:py-4 rounded font-medium text-base sm:text-lg hover:bg-opacity-90 transition-all transform hover:scale-105 flex items-center gap-2 sm:gap-3 animate-hero-heading"
              style={{ animationDelay: '0.6s' }}
            >
              Browse Our Fleet
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-16 bg-card-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="h-8 w-8 text-accent" />
              </div>
              <p className="font-heading text-3xl sm:text-4xl md:text-5xl text-text-primary mb-2">
                {carCount}+
              </p>
              <p className="text-text-secondary text-lg">Cars Available</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <p className="font-heading text-3xl sm:text-4xl md:text-5xl text-text-primary mb-2">
                {customerCount.toLocaleString()}+
              </p>
              <p className="text-text-secondary text-lg">Happy Customers</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-accent" />
              </div>
              <p className="font-heading text-3xl sm:text-4xl md:text-5xl text-text-primary mb-2">
                {cityCount}+
              </p>
              <p className="text-text-secondary text-lg">Cities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl text-text-primary mb-4">
            FEATURED <span className="text-accent">CARS</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Choose from our premium selection of luxury and performance vehicles
          </p>
        </div>

        {loading ? (
          <LoadingSpinner size="large" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/cars"
            className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors text-lg font-medium"
          >
            View All Cars
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-card-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl text-text-primary mb-4">
              WHY CHOOSE <span className="text-accent">US</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-heading text-2xl text-text-primary mb-2">Premium Quality</h3>
              <p className="text-text-secondary">
                All vehicles are meticulously maintained and regularly serviced for your safety and comfort.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-heading text-2xl text-text-primary mb-2">24/7 Availability</h3>
              <p className="text-text-secondary">
                Book anytime, anywhere. Our platform is always open for your convenience.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-heading text-2xl text-text-primary mb-2">24/7 Support</h3>
              <p className="text-text-secondary">
                Our dedicated support team is always ready to assist you with any questions or concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h2 className="font-heading text-4xl md:text-5xl text-text-primary mb-4">
          READY TO <span className="text-accent">HIT THE ROAD</span>?
        </h2>
        <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied customers who trust Luxe Rentals for their premium car rental needs.
        </p>
        <Link
          to="/register"
          className="inline-block bg-accent text-white px-8 py-4 rounded font-medium text-lg hover:bg-opacity-90 transition-colors"
        >
          Get Started Today
        </Link>
      </section>
    </div>
  )
}

export default HomePage
