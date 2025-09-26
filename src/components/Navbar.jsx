import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  const getNavigationItems = () => {
    if (!user) {
      return [
        { path: '/', label: 'Home' },
        { path: '/search', label: 'Search Certificates' },
        { path: '/login', label: 'Login' }
      ]
    }

    switch (user.userType) {
      case 'student':
        return [
          { path: '/', label: 'Home' },
          { path: '/user-dashboard', label: 'My Certificates' },
          { path: '/search', label: 'Search' }
        ]
      case 'university':
        return [
          { path: '/', label: 'Home' },
          { path: '/university-dashboard', label: 'University Dashboard' },
          { path: '/search', label: 'Search' }
        ]
      case 'verifier':
        return [
          { path: '/', label: 'Home' },
          { path: '/approval-dashboard', label: 'Verifier Dashboard' },
          { path: '/search', label: 'Search' }
        ]
      default:
        return [{ path: '/', label: 'Home' }]
    }
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="text-2xl">🛡️</div>
              <span className="text-xl font-bold text-gray-800">E-Prabha</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {getNavigationItems().map((item) => (
              <Link 
                key={item.path} 
                to={item.path} 
                className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-700 font-medium">{user.name}</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full capitalize">
                  {user.userType}
                </span>
                <button 
                  onClick={handleLogout} 
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar