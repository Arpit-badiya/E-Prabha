import React, { useState } from 'react'
import Navbar from '../components/Navbar'


const SearchPage = () => {
  const [searchType, setSearchType] = useState('name')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedResult, setSelectedResult] = useState(null)
  const [showQRScanner, setShowQRScanner] = useState(false)

  // Dummy search results
  const dummyResults = {
    name: [
      {
        id: 'user001',
        name: 'Arpit Patidar',
        rollNumber: '0112IT231008',
        dateOfBirth: '2000-01-01',
        certificates: [
          { 
            degree: 'Bachelor of Technology', 
            university: 'Delhi University', 
            year: '2023', 
            status: 'Verified',
            certificateId: 'CERT001',
            qrCode: 'QR_CERT001_2023_BTECH_DELHI_UNI',
            blockchainHash: '0x1234567890abcdef...'
          }
        ],
        totalCertificates: 1,
        verificationStatus: 'Active'
      },
      {
        id: 'user002',
        name: 'Priya Sharma',
        rollNumber: '0112IT231009',
        dateOfBirth: '1999-05-15',
        certificates: [
          { 
            degree: 'Master of Business Administration', 
            university: 'Mumbai University', 
            year: '2023', 
            status: 'Verified',
            certificateId: 'CERT002',
            qrCode: 'QR_CERT002_2023_MBA_MUMBAI_UNI',
            blockchainHash: '0xabcdef1234567890...'
          }
        ],
        totalCertificates: 1,
        verificationStatus: 'Active'
      }
    ],
    certificate: [
      {
        id: 'cert001',
        certificateId: 'CERT001',
        studentName: 'Arpit Patidar',
        rollNumber: '0112IT231008',
        dateOfBirth: '2000-01-01',
        degree: 'Bachelor of Technology',
        university: 'Delhi University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0x1234567890abcdef...',
        qrCode: 'QR_CERT001_2023_BTECH_DELHI_UNI'
      },
      {
        id: 'cert002',
        certificateId: 'CERT002',
        studentName: 'Priya Sharma',
        rollNumber: '0112IT231009',
        dateOfBirth: '1999-05-15',
        degree: 'Master of Business Administration',
        university: 'Mumbai University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0xabcdef1234567890...',
        qrCode: 'QR_CERT002_2023_MBA_MUMBAI_UNI'
      },
      {
        id: 'cert003',
        certificateId: 'CERT003',
        studentName: 'Rajesh Kumar',
        rollNumber: '0112IT231010',
        dateOfBirth: '1998-08-20',
        degree: 'Bachelor of Engineering',
        university: 'Pune University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0xfedcba0987654321...',
        qrCode: 'QR_CERT003_2023_BENG_PUNE_UNI'
      },
      {
        id: 'cert004',
        certificateId: 'CERT004',
        studentName: 'Sneha Patel',
        rollNumber: '0112IT231011',
        dateOfBirth: '2001-03-12',
        degree: 'Master of Science',
        university: 'Bangalore University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0x9876543210abcdef...',
        qrCode: 'QR_CERT004_2023_MSC_BANGALORE_UNI'
      },
      {
        id: 'cert005',
        certificateId: 'CERT005',
        studentName: 'Amit Singh',
        rollNumber: '0112IT231012',
        dateOfBirth: '1997-11-05',
        degree: 'Bachelor of Commerce',
        university: 'Kolkata University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0x13579bdf02468ace...',
        qrCode: 'QR_CERT005_2023_BCOM_KOLKATA_UNI'
      }
    ],
    qr: [
      {
        id: 'qr001',
        qrCode: 'QR_CERT001_2023_BTECH_DELHI_UNI',
        certificateId: 'CERT001',
        studentName: 'Arpit Patidar',
        rollNumber: '0112IT231008',
        dateOfBirth: '2000-01-01',
        degree: 'Bachelor of Technology',
        university: 'Delhi University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0x1234567890abcdef...'
      },
      {
        id: 'qr002',
        qrCode: 'QR_CERT002_2023_MBA_MUMBAI_UNI',
        certificateId: 'CERT002',
        studentName: 'Priya Sharma',
        rollNumber: '0112IT231009',
        dateOfBirth: '1999-05-15',
        degree: 'Master of Business Administration',
        university: 'Mumbai University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0xabcdef1234567890...'
      },
      {
        id: 'qr003',
        qrCode: 'QR_CERT003_2023_BENG_PUNE_UNI',
        certificateId: 'CERT003',
        studentName: 'Rajesh Kumar',
        rollNumber: '0112IT231010',
        dateOfBirth: '1998-08-20',
        degree: 'Bachelor of Engineering',
        university: 'Pune University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0xfedcba0987654321...'
      },
      {
        id: 'qr004',
        qrCode: 'QR_CERT004_2023_MSC_BANGALORE_UNI',
        certificateId: 'CERT004',
        studentName: 'Sneha Patel',
        rollNumber: '0112IT231011',
        dateOfBirth: '2001-03-12',
        degree: 'Master of Science',
        university: 'Bangalore University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0x9876543210abcdef...'
      },
      {
        id: 'qr005',
        qrCode: 'QR_CERT005_2023_BCOM_KOLKATA_UNI',
        certificateId: 'CERT005',
        studentName: 'Amit Singh',
        rollNumber: '0112IT231012',
        dateOfBirth: '1997-11-05',
        degree: 'Bachelor of Commerce',
        university: 'Kolkata University',
        year: '2023',
        status: 'Verified',
        blockchainHash: '0x13579bdf02468ace...'
      }
    ]
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      const results = dummyResults[searchType] || []
      setSearchResults(results)
      setIsLoading(false)
    }, 1000)
  }

  const handleQRScan = (qrData) => {
    setSearchQuery(qrData)
    setSearchType('qr')
    setShowQRScanner(false)
    
    setIsLoading(true)
    setTimeout(() => {
      const results = dummyResults.qr.filter(item => item.qrCode === qrData)
      setSearchResults(results)
      setIsLoading(false)
    }, 1000)
  }

  const simulateQRScan = () => {
    // Simulate scanning a QR code - randomly select from available QR codes
    const qrCodes = [
      'QR_CERT001_2023_BTECH_DELHI_UNI',
      'QR_CERT002_2023_MBA_MUMBAI_UNI',
      'QR_CERT003_2023_BENG_PUNE_UNI',
      'QR_CERT004_2023_MSC_BANGALORE_UNI',
      'QR_CERT005_2023_BCOM_KOLKATA_UNI'
    ]
    const randomQR = qrCodes[Math.floor(Math.random() * qrCodes.length)]
    handleQRScan(randomQR)
  }

  const handleResultClick = (result) => {
    setSelectedResult(result)
  }

  const closeModal = () => {
    setSelectedResult(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Certificate Verification Search</h1>
          <p className="text-xl text-gray-600">Search for student certificates using QR code, name, or certificate ID</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex border-b border-gray-200 mb-6">
            <button 
              className={`px-6 py-3 font-medium ${
                searchType === 'qr' 
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setSearchType('qr')}
            >
              Search by QR Code
            </button>
            <button 
              className={`px-6 py-3 font-medium ${
                searchType === 'name' 
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setSearchType('name')}
            >
              Search by Name
            </button>
            <button 
              className={`px-6 py-3 font-medium ${
                searchType === 'certificate' 
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setSearchType('certificate')}
            >
              Search by Certificate ID
            </button>
          </div>

          {searchType === 'qr' ? (
            <div className="mb-6">
              <div className="text-center mb-6">
                <div className="w-32 h-32 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <span className="text-6xl"><img src="https://imgs.search.brave.com/NDsZVwbjyXA_3ZeJCSW2u6FsDRPgtR7RDPmdJKgGqf4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvOTkx/MjIxMDU2L3ZlY3Rv/ci9tb2Rlcm4taWQt/c3ltYm9sLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1Mby1O/TWpoSTBMTWxFNHBE/SXNoeGE5Wnd1N3Ry/UnJQbjREcVA1UjBk/b0VvPQ" alt="" /></span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Scan QR Code</h3>
                <p className="text-gray-600 mb-4">Use your camera to scan the QR code on the certificate</p>
              </div>
              
              <div className="flex justify-center space-x-4">
                <button 
                  onClick={() => setShowQRScanner(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                >
                  📷 Open Camera Scanner
                </button>
                <button 
                  onClick={simulateQRScan}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  📁Upload File
                </button>
              </div>

              {/* <div className="mt-6 text-center">
                <p className="text-sm text-gray-500 mb-2">Or manually enter QR code data:</p>
                <div className="flex gap-4">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter QR Code Data (e.g., QR_CERT001_2023_BTECH_DELHI_UNI)"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button 
                    onClick={handleSearch}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                    disabled={isLoading || !searchQuery.trim()}
                  >
                    {isLoading ? 'Searching...' : 'Search'}
                  </button>
                </div>
              </div> */}
            </div>
          ) : (
            <form onSubmit={handleSearch} className="mb-6">
              <div className="flex gap-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    searchType === 'name' ? 'Enter Student Name' :
                    'Enter Certificate ID (e.g., CERT001)'
                  }
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <button 
                  type="submit" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50"
                  disabled={isLoading}
                >
                  {isLoading ? 'Searching...' : 'Search'}
                </button>
              </div>
            </form>
          )}

          <div className="flex justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <span className="mr-2">🔒</span>
              <span>All searches are secure and encrypted</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">⛓️</span>
              <span>Results verified on blockchain</span>
            </div>
          </div>
        </div>

        {searchResults.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Search Results ({searchResults.length})</h2>
            
            {searchType === 'certificate' || searchType === 'qr' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {searchResults.map((result) => (
                  <div 
                    key={result.id} 
                    className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => handleResultClick(result)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="text-3xl">{searchType === 'qr' ? '' : '📜'}</div>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                        {result.status}
                      </span>
                    </div>
                    
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{result.degree}</h3>
                      <p className="text-blue-600 font-medium mb-1">{result.university}</p>
                      <p className="text-gray-600 mb-1">Student: {result.studentName}</p>
                      <p className="text-gray-500 text-sm">Year: {result.year}</p>
                      <p className="text-gray-800 font-mono text-sm">Certificate ID: {result.certificateId}</p>
                      {result.rollNumber && (
                        <p className="text-gray-500 text-sm">Roll: {result.rollNumber}</p>
                      )}
                      {result.qrCode && (
                        <p className="text-gray-500 text-sm font-mono">QR: {result.qrCode}</p>
                      )}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <div className="flex items-center text-green-600 text-sm">
                        <span className="mr-1">{searchType === 'qr' ? '' : '⛓️'}</span>
                        <span>{searchType === 'qr' ? 'QR Verified' : 'Blockchain Verified'}</span>
                      </div>
                      <div className="text-blue-600 text-sm font-medium">
                        View Details →
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {searchResults.map((result) => (
                  <div 
                    key={result.id} 
                    className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => handleResultClick(result)}
                  >
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl text-white">
                        👤
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{result.name}</h3>
                        <p className="text-gray-600">Aadhaar: {result.aadhaarNumber}</p>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
                          {result.verificationStatus}
                        </span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-gray-700 mb-2">Certificates ({result.totalCertificates})</h4>
                      <div className="space-y-2">
                        {result.certificates.map((cert, index) => (
                          <div key={index} className="bg-gray-50 p-3 rounded-lg">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div className="font-medium text-gray-800">{cert.degree}</div>
                              <div className="text-blue-600">{cert.university}</div>
                              <div className="text-gray-600">{cert.year}</div>
                              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full justify-self-end">
                                {cert.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <div className="flex items-center text-green-600 text-sm">
                        <span className="mr-1">✅</span>
                        <span>Profile Verified</span>
                      </div>
                      <div className="text-blue-600 text-sm font-medium">
                        View Full Profile →
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Result Detail Modal */}
        {selectedResult && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={closeModal}>
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800">Search Result Details</h2>
                <button 
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                >
                  ×
                </button>
              </div>
              
              <div className="p-6">
                {searchType === 'certificate' || searchType === 'qr' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Certificate Information</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Certificate ID:</span>
                          <span className="text-gray-800">{selectedResult.certificateId}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Degree:</span>
                          <span className="text-gray-800">{selectedResult.degree}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">University:</span>
                          <span className="text-gray-800">{selectedResult.university}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Graduation Year:</span>
                          <span className="text-gray-800">{selectedResult.year}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Status:</span>
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                            {selectedResult.status}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600 font-medium">Blockchain Hash:</span>
                          <div className="text-xs text-blue-600 font-mono bg-gray-100 p-2 rounded mt-1 break-all">
                            {selectedResult.blockchainHash}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Student Information</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Student Name:</span>
                          <span className="text-gray-800">{selectedResult.studentName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Roll Number:</span>
                          <span className="text-gray-800">{selectedResult.rollNumber || '0112IT231008'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Date of Birth:</span>
                          <span className="text-gray-800">{selectedResult.dateOfBirth || '2000-01-01'}</span>
                        </div>
                        {selectedResult.qrCode && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">QR Code:</span>
                            <span className="text-gray-800 font-mono text-sm">{selectedResult.qrCode}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Student Profile</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Name:</span>
                          <span className="text-gray-800">{selectedResult.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Aadhaar Number:</span>
                          <span className="text-gray-800">{selectedResult.aadhaarNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Verification Status:</span>
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                            {selectedResult.verificationStatus}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Total Certificates:</span>
                          <span className="text-gray-800">{selectedResult.totalCertificates}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Academic Certificates</h3>
                      <div className="space-y-4">
                        {selectedResult.certificates.map((cert, index) => (
                          <div key={index} className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-gray-800">{cert.degree}</h4>
                              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                {cert.status}
                              </span>
                            </div>
                            <p className="text-blue-600 mb-1">{cert.university}</p>
                            <p className="text-gray-600 text-sm">{cert.year}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-center space-x-4 pt-8 border-t border-gray-200 mt-8">
                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Verify Certificate
                  </button>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Download Report
                  </button>
                  <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Share Results
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QR Scanner Modal */}
        {showQRScanner && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setShowQRScanner(false)}>
            <div className="bg-white rounded-xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">Scan QR Code</h2>
                <button 
                  onClick={() => setShowQRScanner(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                >
                  ×
                </button>
              </div>
              
              <div className="p-6 text-center">
                <div className="w-64 h-64 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-2"><img src="https://imgs.search.brave.com/NDsZVwbjyXA_3ZeJCSW2u6FsDRPgtR7RDPmdJKgGqf4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvOTkx/MjIxMDU2L3ZlY3Rv/ci9tb2Rlcm4taWQt/c3ltYm9sLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1Mby1O/TWpoSTBMTWxFNHBE/SXNoeGE5Wnd1N3Ry/UnJQbjREcVA1UjBk/b0VvPQ" alt="" /></div>
                    <p className="text-gray-600 text-sm">Camera Scanner</p>
                    <p className="text-gray-500 text-xs">Place QR code within frame</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">Position the QR code within the camera view</p>
                
                <div className="flex justify-center space-x-4">
                  <button 
                    onClick={() => {
                      setShowQRScanner(false)
                      simulateQRScan()
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Demo Scan
                  </button>
                  <button 
                    onClick={() => setShowQRScanner(false)}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchPage