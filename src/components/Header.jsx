import { Link, useLocation } from 'react-router-dom'

const Header = () => {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <header className="bg-white shadow-sm border-b">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-gray-900">
            Mateus Bolsoni
          </Link>
          
          <div className="flex space-x-8">
            <Link
              to="/"
              className={`${
                isActive('/') 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-700 hover:text-blue-600'
              } py-2 transition-colors duration-200`}
            >
              Home
            </Link>
            <Link
              to="/projects"
              className={`${
                isActive('/projects') || location.pathname.startsWith('/projects/')
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-700 hover:text-blue-600'
              } py-2 transition-colors duration-200`}
            >
              Projects
            </Link>
            <Link
              to="/about"
              className={`${
                isActive('/about') 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-700 hover:text-blue-600'
              } py-2 transition-colors duration-200`}
            >
              About
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header