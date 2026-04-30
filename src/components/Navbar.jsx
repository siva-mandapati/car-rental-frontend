import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { Car, User, LogOut, LayoutDashboard, Menu, X, Sun, Moon, UserCircle } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

const Navbar = () => {
  const { isAuthenticated, isAdmin, logout, user } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success('See you soon! 👋', {
      style: {
        border: '1px solid #e63022',
        background: '#0a0a0a',
        color: '#f5f2ee',
      },
    })
    navigate('/')
  }

  // Get first name for greeting
  const getFirstName = () => {
    if (!user?.name) return 'User'
    return user.name.split(' ')[0]
  }

  return (
    <nav className="bg-card-bg border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-accent" />
            <span className="font-heading text-2xl text-text-primary">LUXE RENTALS</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-text-secondary hover:text-accent transition-colors">
              Home
            </Link>
            <Link to="/cars" className="text-text-secondary hover:text-accent transition-colors">
              Cars
            </Link>
            
            {isAuthenticated && !isAdmin && (
              <>
                <Link to="/dashboard" className="text-text-secondary hover:text-accent transition-colors flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link to="/profile" className="text-text-secondary hover:text-accent transition-colors flex items-center gap-1">
                  <UserCircle className="h-4 w-4" />
                  Profile
                </Link>
              </>
            )}
            
            {isAdmin && (
              <Link to="/admin" className="text-text-secondary hover:text-accent transition-colors flex items-center gap-1">
                <LayoutDashboard className="h-4 w-4" />
                Admin
              </Link>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-text-secondary hover:text-accent transition-colors"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-text-secondary hidden lg:block">
                  Hi, <span className="text-accent font-medium">{getFirstName()}</span> 👋
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-accent hover:text-white transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-accent text-white px-4 py-2 rounded hover:bg-opacity-90 transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-text-primary">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 w-full py-2 text-text-secondary hover:text-accent"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
            
            <Link to="/" className="block py-2 text-text-secondary hover:text-accent">Home</Link>
            <Link to="/cars" className="block py-2 text-text-secondary hover:text-accent">Cars</Link>
            {isAuthenticated && !isAdmin && (
              <>
                <Link to="/dashboard" className="block py-2 text-text-secondary hover:text-accent">Dashboard</Link>
                <Link to="/profile" className="block py-2 text-text-secondary hover:text-accent">Profile</Link>
              </>
            )}
            {isAdmin && (
              <Link to="/admin" className="block py-2 text-text-secondary hover:text-accent">Admin</Link>
            )}
            {isAuthenticated ? (
              <>
                <div className="block py-2 text-text-secondary">
                  Hi, <span className="text-accent">{getFirstName()}</span> 👋
                </div>
                <button onClick={handleLogout} className="block py-2 text-accent">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-2 text-text-secondary hover:text-accent">Login</Link>
                <Link to="/register" className="block py-2 text-accent">Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
