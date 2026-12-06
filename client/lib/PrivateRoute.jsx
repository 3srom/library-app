import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import auth from './auth-helper.js'

// only signed in users get the page, others go to sign in
const PrivateRoute = ({ children }) => {
  const location = useLocation()
  if (auth.isAuthenticated()) {
    return children
  }
  return <Navigate to="/signin" state={{ from: location.pathname }} replace />
}

export default PrivateRoute
