import React, { useState } from 'react'
import Navbar from '../components/Navbar'

const ApprovalDashboard = () => {
  const [activeTab, setActiveTab] = useState('search')
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  
  // Dummy data for pending approvals
  const pendingApprovals = [
    {
      id: 'APP001',
      certificateId: 'CERT001',
      studentName: 'Arpit Patidar',
      aadhaarNumber: '1234-5678-9012',
      degree: 'Bachelor of Technology',
      branch: 'Computer Science',
      university: 'Delhi University',
      year: '2023',
      submittedDate: '2024-01-15',
      documents: ['Degree Certificate', 'Transcript', 'Identity Proof'],
      verificationStatus: 'Documents Verified',
      blockchainHash: null,
      verificationNotes: 'All documents appear authentic. Student records match university database.'
    },
    {
      id: 'APP002',
      certificateId: 'CERT002',
      studentName: 'Priya Sharma',
      aadhaarNumber: '2345-6789-0123',
      degree: 'Master of Business Administration',
      branch: 'Finance',
      university: 'Mumbai University',
      year: '2023',
      submittedDate: '2024-01-14',
      documents: ['Degree Certificate', 'Transcript'],
      verificationStatus: 'Under Review',
      blockchainHash: null,
      verificationNotes: 'Transcript verification in progress. University confirmation pending.'
    },
    {
      id: 'APP003',
      certificateId: 'CERT003',
      studentName: 'Rajesh Kumar',
      aadhaarNumber: '3456-7890-1234',
      degree: 'Bachelor of Engineering',
      branch: 'Electronics',
      university: 'Pune University',
      year: '2023',
      submittedDate: '2024-01-13',
      documents: ['Degree Certificate', 'Transcript', 'Identity Proof', 'Fee Receipt'],
      verificationStatus: 'Initial Review',
      blockchainHash: null,
      verificationNotes: 'Complete documentation provided. Ready for final verification.'
    }
  ]

  // Dummy data for approved certificates
  const approvedCertificates = [
    {
      id: 'APP004',
      certificateId: 'CERT004',
      studentName: 'Sneha Patel',
      aadhaarNumber: '4567-8901-2345',
      degree: 'Bachelor of Technology',
      branch: 'Information Technology',
      university: 'Delhi University',
      year: '2022',
      submittedDate: '2024-01-10',
      approvedDate: '2024-01-12',
      documents: ['Degree Certificate', 'Transcript', 'Identity Proof'],
      verificationStatus: 'Approved',
      blockchainHash: '0x1234567890abcdef1234567890abcdef12345678',
      verificationNotes: 'Certificate verified and approved. All documents authentic.',
      verifierName: 'Govt Verifier'
    },
    {
      id: 'APP005',
      certificateId: 'CERT005',
      studentName: 'Amit Singh',
      aadhaarNumber: '5678-9012-3456',
      degree: 'Master of Science',
      branch: 'Data Science',
      university: 'Mumbai University',
      year: '2022',
      submittedDate: '2024-01-08',
      approvedDate: '2024-01-10',
      documents: ['Degree Certificate', 'Transcript'],
      verificationStatus: 'Approved',
      blockchainHash: '0xabcdef1234567890abcdef1234567890abcdef12',
      verificationNotes: 'University records verified. Certificate authentic.',
      verifierName: 'HR Department'
    }
  ]

  // Search functionality
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      alert('Please enter a search query')
      return
    }
    
    setIsSearching(true)
    
    // Simulate API call
    setTimeout(() => {
      // Combine all certificates for search
      const allCertificates = [...pendingApprovals, ...approvedCertificates]
      
      // Filter certificates based on search query
      const filtered = allCertificates.filter(cert => 
        cert.certificateId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.aadhaarNumber.includes(searchQuery) ||
        cert.degree.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.university.toLowerCase().includes(searchQuery.toLowerCase())
      )
      
      setSearchResults(filtered)
      setIsSearching(false)
    }, 1000)
  }

  const handleViewDetails = (certificate) => {
    setSelectedCertificate(certificate)
  }

  const closeModal = () => {
    setSelectedCertificate(null)
  }

  const clearSearch = () => {
    setSearchQuery('')
    setSearchResults([])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Certificate Search Dashboard</h1>
          <div className="mb-2">
            <h2 className="text-2xl text-blue-600 font-semibold">Certificate Verification System</h2>
            <p className="text-gray-600">Search and verify certificate authenticity</p>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Search Certificates</h3>
          
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by Certificate ID, Student Name, Degree, or University..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </button>
            {searchResults.length > 0 && (
              <button
                onClick={clearSearch}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {searchResults.length > 0 && (
            <div className="mb-4">
              <p className="text-gray-600">
                Found <span className="font-semibold text-blue-600">{searchResults.length}</span> certificate(s) matching your search
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl text-blue-600 mr-4">
                🔍
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">{searchResults.length}</div>
                <div className="text-gray-600">Search Results</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl text-green-600 mr-4">
                ✅
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">{approvedCertificates.length}</div>
                <div className="text-gray-600">Verified Certificates</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-2xl text-yellow-600 mr-4">
                📊
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">{pendingApprovals.length + approvedCertificates.length}</div>
                <div className="text-gray-600">Total Certificates</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search Results Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-8">
            {searchResults.length > 0 ? (
              <div>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Search Results</h3>
                  <p className="text-gray-600">Certificate verification results</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {searchResults.map((certificate) => (
                    <div key={certificate.id} className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-lg transition-all duration-300">
                      <div className="flex justify-between items-start mb-4">
                        <div className="font-mono font-semibold text-gray-800">{certificate.certificateId}</div>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          certificate.verificationStatus === 'Approved' ? 'bg-green-100 text-green-800' :
                          certificate.verificationStatus === 'Documents Verified' ? 'bg-green-100 text-green-800' :
                          certificate.verificationStatus === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {certificate.verificationStatus}
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="text-lg font-bold text-gray-800 mb-1">{certificate.degree}</h4>
                        <p className="text-blue-600 font-medium mb-1">{certificate.university}</p>
                        <p className="text-gray-600 mb-1">Student: {certificate.studentName}</p>
                        <p className="text-gray-600 font-mono text-sm mb-1">Aadhaar: {certificate.aadhaarNumber}</p>
                        <p className="text-gray-500 text-sm">Graduation Year: {certificate.year}</p>
                      </div>

                      <div className="mb-4">
                        <h5 className="font-medium text-gray-700 mb-2">Submitted Documents:</h5>
                        <div className="flex flex-wrap gap-2">
                          {certificate.documents.map((doc, index) => (
                            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs border">
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <h5 className="font-medium text-gray-700 mb-2">Verification Notes:</h5>
                        <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg border-l-4 border-blue-500">
                          {certificate.verificationNotes}
                        </p>
                      </div>

                      <div className="flex space-x-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
                          onClick={() => handleViewDetails(certificate)}
                        >
                          View Details
                        </button>
                        {certificate.blockchainHash && (
                          <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors">
                            Verify on Blockchain
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No Search Results</h3>
                <p className="text-gray-500">Enter a search query above to find certificates</p>
              </div>
            )}
          </div>
        </div>

        {/* Browse All Certificates Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mt-8">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button 
                className={`flex-1 px-6 py-4 font-medium ${
                  activeTab === 'pending' 
                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('pending')}
              >
                Pending Certificates ({pendingApprovals.length})
              </button>
              <button 
                className={`flex-1 px-6 py-4 font-medium ${
                  activeTab === 'approved' 
                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('approved')}
              >
                Verified Certificates ({approvedCertificates.length})
              </button>
            </div>
          </div>

          <div className="p-8">
            {activeTab === 'pending' && (
              <div>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Pending Certificate Approvals</h3>
                  <p className="text-gray-600">Review and verify certificate authenticity</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {pendingApprovals.map((approval) => (
                    <div key={approval.id} className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-lg transition-all duration-300">
                      <div className="flex justify-between items-start mb-4">
                        <div className="font-mono font-semibold text-gray-800">{approval.certificateId}</div>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          approval.verificationStatus === 'Documents Verified' ? 'bg-green-100 text-green-800' :
                          approval.verificationStatus === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {approval.verificationStatus}
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="text-lg font-bold text-gray-800 mb-1">{approval.degree}</h4>
                        <p className="text-blue-600 font-medium mb-1">{approval.university}</p>
                        <p className="text-gray-600 mb-1">Student: {approval.studentName}</p>
                        <p className="text-gray-600 font-mono text-sm mb-1">Aadhaar: {approval.aadhaarNumber}</p>
                        <p className="text-gray-500 text-sm">Graduation Year: {approval.year}</p>
                      </div>

                      <div className="mb-4">
                        <h5 className="font-medium text-gray-700 mb-2">Submitted Documents:</h5>
                        <div className="flex flex-wrap gap-2">
                          {approval.documents.map((doc, index) => (
                            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs border">
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <h5 className="font-medium text-gray-700 mb-2">Verification Notes:</h5>
                        <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg border-l-4 border-blue-500">
                          {approval.verificationNotes}
                        </p>
                      </div>

                      <div className="flex space-x-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
                          onClick={() => handleViewDetails(approval)}
                        >
                          View Details
                        </button>
                        <button 
                          className="flex-1 bg-orange-600 hover:bg-orange-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
                        >
                          Check Status
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'approved' && (
              <div>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Approved Certificates</h3>
                  <p className="text-gray-600">Recently approved and blockchain-verified certificates</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {approvedCertificates.map((certificate) => (
                    <div key={certificate.id} className="border-2 border-gray-200 rounded-xl p-6 hover:border-green-500 hover:shadow-lg transition-all duration-300">
                      <div className="flex justify-between items-start mb-4">
                        <div className="font-mono font-semibold text-gray-800">{certificate.certificateId}</div>
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                          {certificate.verificationStatus}
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="text-lg font-bold text-gray-800 mb-1">{certificate.degree}</h4>
                        <p className="text-blue-600 font-medium mb-1">{certificate.university}</p>
                        <p className="text-gray-600 mb-1">Student: {certificate.studentName}</p>
                        <p className="text-gray-500 text-sm">Graduation Year: {certificate.year}</p>
                      </div>

                      <div className="space-y-2 mb-4 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Approved Date:</span>
                          <span className="text-gray-800">{certificate.approvedDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Verifier:</span>
                          <span className="text-gray-800">{certificate.verifierName}</span>
                        </div>
                        <div>
                          <span className="text-gray-600 font-medium">Blockchain Hash:</span>
                          <div className="text-xs text-blue-600 font-mono bg-gray-100 p-2 rounded mt-1 break-all">
                            {certificate.blockchainHash}
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
                          onClick={() => handleViewDetails(certificate)}
                        >
                          View Details
                        </button>
                        <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors">
                          Verify on Blockchain
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Certificate Detail Modal */}
        {selectedCertificate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={closeModal}>
            <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800">Certificate Verification Details</h2>
                <button 
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                >
                  ×
                </button>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Certificate Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Certificate ID:</span>
                        <span className="text-gray-800">{selectedCertificate.certificateId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Degree:</span>
                        <span className="text-gray-800">{selectedCertificate.degree}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Branch:</span>
                        <span className="text-gray-800">{selectedCertificate.branch}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">University:</span>
                        <span className="text-gray-800">{selectedCertificate.university}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Graduation Year:</span>
                        <span className="text-gray-800">{selectedCertificate.year}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Submitted Date:</span>
                        <span className="text-gray-800">{selectedCertificate.submittedDate}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Student Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Student Name:</span>
                        <span className="text-gray-800">{selectedCertificate.studentName}</span>
                      </div>
                      <div className="flex justify-between">
                        {/* <span className="text-gray-600 font-medium">Aadhaar Number:</span>
                        <span className="text-gray-800">{selectedCertificate.aadhaarNumber}</span> */}
                        <span className="text-gray-600 font-medium">Roll Number:</span>
                        <span className="text-gray-800">0112IT231008</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Date of Birth:</span>
                        <span className="text-gray-800">2000-01-01</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Verification Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Status:</span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          selectedCertificate.verificationStatus === 'Approved' ? 'bg-green-100 text-green-800' :
                          selectedCertificate.verificationStatus === 'Documents Verified' ? 'bg-green-100 text-green-800' :
                          selectedCertificate.verificationStatus === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {selectedCertificate.verificationStatus}
                        </span>
                      </div>
                      {selectedCertificate.approvedDate && (
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Approved Date:</span>
                          <span className="text-gray-800">{selectedCertificate.approvedDate}</span>
                        </div>
                      )}
                      {selectedCertificate.verifierName && (
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Verifier:</span>
                          <span className="text-gray-800">{selectedCertificate.verifierName}</span>
                        </div>
                      )}
                      {selectedCertificate.blockchainHash && (
                        <div>
                          <span className="text-gray-600 font-medium">Blockchain Hash:</span>
                          <div className="text-xs text-blue-600 font-mono bg-gray-100 p-2 rounded mt-1 break-all">
                            {selectedCertificate.blockchainHash}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Submitted Documents</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {selectedCertificate.documents.map((doc, index) => (
                      <div key={index} className="flex items-center bg-gray-50 p-4 rounded-lg border">
                        <div className="text-2xl mr-3">📄</div>
                        <span className="text-gray-800 font-medium">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Verification Notes</h3>
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-gray-700">{selectedCertificate.verificationNotes}</p>
                  </div>
                </div>

                <div className="flex justify-center space-x-4 pt-6 border-t border-gray-200">
                  <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Verify on Blockchain
                  </button>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Download Certificate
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

export default ApprovalDashboard