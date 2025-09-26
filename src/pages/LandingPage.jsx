import React from 'react'
import Navbar from '../components/Navbar'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Secure Certificate Verification Platform
              </h1>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                A comprehensive platform for universities, students, and recruiters to issue, 
                manage, and verify academic certificates with blockchain-level security.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 transform hover:-translate-y-1">
                  Register
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200">
                  Select Credential
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="text-9xl opacity-80">📜</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">
              Our platform serves three key user groups with specialized tools for each role.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="text-5xl mb-6 text-blue-500">🏛️</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Universities</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Issue verified certificates
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Manage certificate templates
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Bulk upload student data
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Track certificate status
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="text-5xl mb-6 text-green-500">🎓</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Students</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Access universal dashboard
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  View all certificates
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Download verified certificates
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Track verification status
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="text-5xl mb-6 text-orange-500">🔍</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Verifiers</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Instant certificate verification
                </li>
                {/* <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Approve/reject certificates
                </li> */}
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  QR code scanning
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Blockchain verification
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Powered by Advanced Technology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4 ">⛓️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Blockchain Security</h3>
              <p className="text-gray-600">Private and public blockchain integration for tamper-proof certificate storage</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🔐</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Digital Signatures</h3>
              <p className="text-gray-600">Cryptographic signatures ensure authenticity and prevent forgery</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">OCR Technology</h3>
              <p className="text-gray-600">Advanced OCR for automatic data extraction from physical certificates</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🆔</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Aadhaar Integration</h3>
              <p className="text-gray-600">Universal identification linking all certificates to individual students</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-blue-400 mb-2">10,000+</div>
              <div className="text-gray-300">Certificates Verified</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-green-400 mb-2">500+</div>
              <div className="text-gray-300">Universities Registered</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-purple-400 mb-2">50,000+</div>
              <div className="text-gray-300">Students Served</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-400 mb-2">99.9%</div>
              <div className="text-gray-300">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-blue-400">E-Prabha</h3>
              <p className="text-gray-400">Revolutionizing certificate verification with blockchain technology</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-400">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/search" className="hover:text-white transition-colors">Search Certificates</a></li>
                <li><a href="/login" className="hover:text-white transition-colors">Login</a></li>
                <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-400">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="/help" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 E-Prabha. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
