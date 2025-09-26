import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import UserDashboard from './pages/UserDashboard'
import UniversityDashboard from './pages/UniversityDashboard'
import SearchPage from './pages/SearchPage'
import ApprovalDashboard from './pages/ApprovalDashboard'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route 
            path="/user-dashboard" 
            element={
              <ProtectedRoute allowedUserTypes={['student']}>
                <UserDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/university-dashboard" 
            element={
              <ProtectedRoute allowedUserTypes={['university']}>
                <UniversityDashboard />
              </ProtectedRoute>
            } 
          />
          <Route path="/search" element={<SearchPage />} />
          <Route 
            path="/approval-dashboard" 
            element={
              <ProtectedRoute allowedUserTypes={['verifier']}>
                <ApprovalDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App