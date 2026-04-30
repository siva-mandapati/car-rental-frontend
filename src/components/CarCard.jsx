import { Link } from 'react-router-dom'
import { Users, Fuel, Settings } from 'lucide-react'

const CarCard = ({ car }) => {
  return (
    <Link to={`/cars/${car.id}`}>
      <div className="bg-card-bg rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300 group">
        <div className="relative h-48 overflow-hidden">
          <img
            src={car.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=500'}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {!car.available && (
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
              <span className="bg-accent text-white px-4 py-2 rounded font-heading text-xl">BOOKED</span>
            </div>
          )}
          <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded text-sm font-medium">
            ${car.pricePerDay}/day
          </div>
        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-heading text-2xl text-text-primary">{car.brand}</h3>
              <p className="text-text-secondary">{car.model} {car.year}</p>
            </div>
            <span className="bg-card-hover text-text-secondary px-2 py-1 rounded text-xs">
              {car.category}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-text-secondary text-sm mt-4">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{car.seats} seats</span>
            </div>
            <div className="flex items-center gap-1">
              <Fuel className="h-4 w-4" />
              <span>{car.fuelType}</span>
            </div>
            <div className="flex items-center gap-1">
              <Settings className="h-4 w-4" />
              <span>{car.transmission}</span>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-800">
            <p className="text-text-secondary text-sm">
              <span className="text-accent">Location:</span> {car.location}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CarCard
