import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { QRCodeSVG as QRCode } from 'qrcode.react';

const UserDashboard = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  
  // Dummy data for user certificates
  const userCertificates = [
    {
      id: 'CERT001',
      degree: 'Bachelor of Technology',
      branch: 'Computer Science',
      university: 'Delhi University',
      year: '2023',
      status: 'Verified',
      issueDate: '2023-06-15',
      blockchainHash: '0x1234567890abcdef1234567890abcdef12345678',
      gpa: '8.5',
      percentage: '85%',
      verificationStatus: 'Active',
      aadhaarLinked: true
    },
    {
      id: 'CERT002',
      degree: 'Master of Business Administration',
      branch: 'Finance',
      university: 'Mumbai University',
      year: '2021',
      status: 'Verified',
      issueDate: '2021-05-20',
      blockchainHash: '0xabcdef1234567890abcdef1234567890abcdef12',
      gpa: '9.2',
      percentage: '92%',
      verificationStatus: 'Active',
      aadhaarLinked: true
    },
    {
      id: 'CERT003',
      degree: 'Diploma in Information Technology',
      branch: 'IT',
      university: 'Pune University',
      year: '2019',
      status: 'Verified',
      issueDate: '2019-04-10',
      blockchainHash: '0x9876543210fedcba9876543210fedcba98765432',
      gpa: '8.8',
      percentage: '88%',
      verificationStatus: 'Active',
      aadhaarLinked: true
    }
  ]

  const handleCertificateClick = (certificate) => {
    setSelectedCertificate(certificate)
  }

  const closeModal = () => {
    setSelectedCertificate(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl text-white">
              👤
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Arpit Patidar</h1>
              <p className="text-gray-600">Aadhaar: XXXX-XXXX-9012</p>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 mt-2">
                ✅ Verified Profile
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl text-blue-600 mr-4">
                📄
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">{userCertificates.length}</div>
                <div className="text-gray-600">Total Certificates</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl text-green-600 mr-4">
                ✅
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">
                  {userCertificates.filter(c => c.status === 'Verified').length}
                </div>
                <div className="text-gray-600">Verified Certificates</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-2xl text-purple-600 mr-4">
                🏛️
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">
                  {new Set(userCertificates.map(c => c.university)).size}
                </div>
                <div className="text-gray-600">Universities</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">My Certificates</h2>
            <p className="text-gray-600">All your verified academic certificates from different universities</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {userCertificates.map((certificate) => (
              <div 
                key={certificate.id} 
                className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => handleCertificateClick(certificate)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-3xl">🎓</div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    {certificate.status}
                  </span>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-1">{certificate.degree}</h3>
                  <p className="text-blue-600 font-medium mb-1">{certificate.branch}</p>
                  <p className="text-gray-600 mb-1">{certificate.university}</p>
                  <p className="text-gray-500 text-sm">Graduation Year: {certificate.year}</p>
                  <p className="text-gray-800 font-semibold">GPA: {certificate.gpa}</p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="flex items-center text-green-600 text-sm">
                    <span className="mr-1">⛓️</span>
                    <span>Blockchain Verified</span>
                  </div>
                  <div className="text-blue-600 text-sm font-medium">
                    View Details →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certificate Detail Modal */}
        {selectedCertificate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={closeModal}>
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800">Certificate Details</h2>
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
                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Academic Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Certificate ID:</span>
                        <span className="text-gray-800">{selectedCertificate.id}</span>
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
                        <span className="text-gray-600 font-medium">Issue Date:</span>
                        <span className="text-gray-800">{selectedCertificate.issueDate}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Performance Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">GPA:</span>
                        <span className="text-gray-800">{selectedCertificate.gpa}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Percentage:</span>
                        <span className="text-gray-800">{selectedCertificate.percentage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Status:</span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                          {selectedCertificate.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Blockchain Verification</h3>
                    <div className="space-y-3">
                      <div>
                        <span className="text-gray-600 font-medium">Blockchain Hash:</span>
                        <div className="text-xs text-blue-600 font-mono bg-gray-100 p-2 rounded mt-1 break-all">
                          {selectedCertificate.blockchainHash}
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Verification Status:</span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                          {selectedCertificate.verificationStatus}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Aadhaar Linked:</span>
                        <span className={selectedCertificate.aadhaarLinked ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                          {selectedCertificate.aadhaarLinked ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dummy QR code for certificate search */}
                <div className="flex flex-col items-center pt-6 border-t border-gray-200">
                  <span className="mb-2 text-gray-700 font-medium">Certificate QR (dummy)</span>
                  <QRCode value={`dummy-certificate-qr-${selectedCertificate.id}`} size={128} />
                  <span className="mt-2 text-xs text-gray-400">Scan for future search (dummy)</span>
                </div>
                <div className="flex justify-center space-x-4 pt-6">
                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Download Certificate
                  </button>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Share Certificate
                  </button>
                  <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Verify on Blockchain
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

export default UserDashboard
