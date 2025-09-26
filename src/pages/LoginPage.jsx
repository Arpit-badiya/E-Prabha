import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    userType: 'student'
  })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Dummy credentials
  const credentials = {
    student: [
      { username: 'student1', password: 'pass123', name: 'Arpit Patidar' },
      { username: 'student2', password: 'pass123', name: 'Priya Sharma' }
    ],
    university: [
      { username: 'university1', password: 'uni123', name: 'Delhi University' },
      { username: 'university2', password: 'uni123', name: 'Mumbai University' }
    ],
    verifier: [
      { username: 'verifier1', password: 'verify123', name: 'Govt Verifier' },
      { username: 'verifier2', password: 'verify123', name: 'HR Department' }
    ]
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Login attempt:', formData) // Debug log
    
    const user = credentials[formData.userType].find(
      u => u.username === formData.username && u.password === formData.password
    )

    console.log('Found user:', user) // Debug log

    if (user) {
      const userData = {
        ...user,
        userType: formData.userType,
        loginTime: new Date().toISOString()
      }
      
      console.log('Saving user to localStorage:', userData) // Debug log
      localStorage.setItem('user', JSON.stringify(userData))
      
      // Navigate based on user type
      switch (formData.userType) {
        case 'student':
          navigate('/user-dashboard')
          break
        case 'university':
          navigate('/university-dashboard')
          break
        case 'verifier':
          navigate('/approval-dashboard')
          break
        default:
          navigate('/')
      }
    } else {
      setError('Invalid credentials')
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="text-4xl">🛡️</div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">E-Prabha</h1>
          <p className="text-gray-600">Secure Certificate Verification Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">User Type</label>
            <select 
              name="userType" 
              value={formData.userType} 
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="student">Student</option>
              <option value="university">University</option>
              <option value="verifier">Verifier</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Enter username"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Demo Credentials:</h3>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Students:</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>Username: student1 | Password: pass123</p>
                <p>Username: student2 | Password: pass123</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Universities:</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>Username: university1 | Password: uni123</p>
                <p>Username: university2 | Password: uni123</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Verifiers:</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>Username: verifier1 | Password: verify123</p>
                <p>Username: verifier2 | Password: verify123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
