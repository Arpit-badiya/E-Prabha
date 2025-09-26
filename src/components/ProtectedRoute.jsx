import React from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children, allowedUserTypes }) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  
  console.log('ProtectedRoute - User:', user) // Debug log
  console.log('ProtectedRoute - Allowed types:', allowedUserTypes) // Debug log
  
  if (!user) {
    console.log('ProtectedRoute - No user found, redirecting to login') // Debug log
    return <Navigate to="/login" replace />
  }
  
  if (allowedUserTypes && !allowedUserTypes.includes(user.userType)) {
    console.log('ProtectedRoute - User type not allowed, redirecting to home') // Debug log
    return <Navigate to="/" replace />
  }
  
  console.log('ProtectedRoute - Access granted') // Debug log
  return children
}

export default ProtectedRoute
