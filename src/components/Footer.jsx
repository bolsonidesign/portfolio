const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-600 mb-4 md:mb-0">
            © 2024 Mateus Bolsoni. All rights reserved.
          </div>
          
          <div className="flex space-x-6">
            <a
              href="https://github.com/hsl-mateusbolsoni"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/mateusbolsoni"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              LinkedIn
            </a>
            <a
              href="mailto:hello@mateusbolsoni.com"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer