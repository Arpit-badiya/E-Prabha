import React, { useState, useRef } from 'react'
import Navbar from '../components/Navbar'

const UniversityDashboard = () => {
  const [activeTab, setActiveTab] = useState('pending')
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [uploadError, setUploadError] = useState('')
  const fileInputRef = useRef(null)
  
  // Dummy data for pending certificates
  const pendingCertificates = [
    {
      id: 'CERT001',
      studentName: 'Arpit Patidar',
      aadhaarNumber: '1234-5678-9012',
      degree: 'Bachelor of Technology',
      branch: 'Computer Science',
      year: '2023',
      status: 'Pending Verification',
      submittedDate: '2024-01-15'
    },
    {
      id: 'CERT002',
      studentName: 'Priya Sharma',
      aadhaarNumber: '2345-6789-0123',
      degree: 'Master of Business Administration',
      branch: 'Finance',
      year: '2023',
      status: 'Under Review',
      submittedDate: '2024-01-14'
    },
    {
      id: 'CERT003',
      studentName: 'Rajesh Kumar',
      aadhaarNumber: '3456-7890-1234',
      degree: 'Bachelor of Engineering',
      branch: 'Electronics',
      year: '2023',
      status: 'Pending Approval',
      submittedDate: '2024-01-13'
    }
  ]

  // Dummy data for approved certificates
  const approvedCertificates = [
    {
      id: 'CERT004',
      studentName: 'Sneha Patel',
      aadhaarNumber: '4567-8901-2345',
      degree: 'Bachelor of Technology',
      branch: 'Information Technology',
      year: '2022',
      status: 'Approved',
      approvedDate: '2024-01-10',
      blockchainHash: '0x1234567890abcdef...'
    },
    {
      id: 'CERT005',
      studentName: 'Amit Singh',
      aadhaarNumber: '5678-9012-3456',
      degree: 'Master of Science',
      branch: 'Data Science',
      year: '2022',
      status: 'Approved',
      approvedDate: '2024-01-08',
      blockchainHash: '0xabcdef1234567890...'
    }
  ]

  const handleApprove = (certId) => {
    alert(`Certificate ${certId} approved successfully!`)
  }

  const handleReject = (certId) => {
    alert(`Certificate ${certId} rejected. Please check the details.`)
  }

  // File validation function
  const validateFile = (file) => {
    const allowedTypes = [
      'image/jpeg',
      'image/jpg', 
      'image/png',
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
      'application/msword' // .doc
    ]
    
    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.pdf', '.doc', '.docx']
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'))
    
    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
      return false
    }
    
    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024 // 10MB in bytes
    if (file.size > maxSize) {
      return false
    }
    
    return true
  }

  // Handle file upload
  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files)
    setUploadError('')
    
    const validFiles = []
    const invalidFiles = []
    
    files.forEach(file => {
      if (validateFile(file)) {
        validFiles.push(file)
      } else {
        invalidFiles.push(file.name)
      }
    })
    
    if (invalidFiles.length > 0) {
      setUploadError(`Invalid files: ${invalidFiles.join(', ')}. Only JPG, PNG, PDF, and Word files are allowed (max 10MB each).`)
    }
    
    if (validFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...validFiles])
    }
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Remove uploaded file
  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  // Handle upload button click
  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">University Dashboard</h1>
          <div className="mb-2">
            <h2 className="text-2xl text-blue-600 font-semibold">Delhi University</h2>
            <p className="text-gray-600">Manage and track student certificates</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-2xl text-red-600 mr-4">
                ⏳
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">{pendingCertificates.length}</div>
                <div className="text-gray-600">Pending Certificates</div>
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
                <div className="text-gray-600">Approved Certificates</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl text-blue-600 mr-4">
                📊
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">{pendingCertificates.length + approvedCertificates.length}</div>
                <div className="text-gray-600">Total Certificates</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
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
                Pending Certificates ({pendingCertificates.length})
              </button>
              <button 
                className={`flex-1 px-6 py-4 font-medium ${
                  activeTab === 'approved' 
                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('approved')}
              >
                Approved Certificates ({approvedCertificates.length})
              </button>
            </div>
          </div>

          <div className="p-8">
            {activeTab === 'pending' && (
              <div>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Pending Certificates</h3>
                  <p className="text-gray-600">Certificates awaiting verification and approval</p>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Certificate ID</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aadhaar Number</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Degree</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Branch</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {pendingCertificates.map((cert) => (
                        <tr key={cert.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{cert.id}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.studentName}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">{cert.aadhaarNumber}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.degree}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.branch}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.year}</td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              cert.status === 'Pending Verification' ? 'bg-red-100 text-red-800' :
                              cert.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {cert.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.submittedDate}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button 
                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs font-medium"
                                onClick={() => handleApprove(cert.id)}
                              >
                                Approve
                              </button>
                              <button 
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-medium"
                                onClick={() => handleReject(cert.id)}
                              >
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'approved' && (
              <div>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Approved Certificates</h3>
                  <p className="text-gray-600">Certificates that have been verified and approved</p>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Certificate ID</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aadhaar Number</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Degree</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Branch</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Approved Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Blockchain Hash</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {approvedCertificates.map((cert) => (
                        <tr key={cert.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{cert.id}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.studentName}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">{cert.aadhaarNumber}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.degree}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.branch}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.year}</td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                              {cert.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{cert.approvedDate}</td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-blue-600 font-mono">{cert.blockchainHash}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Bulk Upload Certificates</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
            <div className="text-5xl mb-4">📄</div>
            <p className="text-gray-600 mb-4">Upload Certificates</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Choose File
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-medium mb-1">Supported formats:</p>
              <p>CSV, Excel</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-medium mb-1">Required fields:</p>
              <p>Student Name, Aadhaar Number, Degree, Branch, Year</p>
            </div>
          </div>
        </div> */}

        {/* Individual Certificate Upload Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Upload Certificate</h3>
          
          {/* Hidden file input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
            multiple
            className="hidden"
          />
          
          {/* Upload area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6 hover:border-blue-400 transition-colors">
            <div className="text-5xl mb-4">📄</div>
            <p className="text-gray-600 mb-4">Upload Document</p>
            <button 
              onClick={handleUploadClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Choose Files
            </button>
          </div>

          {/* Error message */}
          {uploadError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <span className="text-red-400 text-xl">⚠️</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{uploadError}</p>
                </div>
              </div>
            </div>
          )}

          {/* Uploaded files list */}
          {uploadedFiles.length > 0 && (
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Selected Files:</h4>
              <div className="space-y-2">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">
                        {file.type.startsWith('image/') ? '🖼️' : 
                         file.type === 'application/pdf' ? '📄' : '📝'}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{file.name}</p>
                        <p className="text-xs text-gray-500">
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 flex justify-end">
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                  Upload Certificates
                </button>
              </div>
            </div>
          )}

          {/* File format info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-medium mb-1">Supported formats:</p>
              <p>JPG, PNG, PDF, Word (.doc, .docx)</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-medium mb-1">File size limit:</p>
              <p>Maximum 10MB per file</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UniversityDashboard
