import React, { useState, useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { read } from './api-user.js'
import DeleteUser from './DeleteUser.jsx'

export default function Profile() {
  const { userId } = useParams()
  const [user, setUser] = useState({})
  const [redirectToSignin, setRedirectToSignin] = useState(false)
  const jwt = auth.isAuthenticated()

  // get this user from the backend
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    read({ userId: userId }, { t: jwt.token }, signal).then((data) => {
      if (data && data.error) {
        setRedirectToSignin(true)
      } else if (data) {
        setUser(data)
      }
    })
    return function cleanup() {
      abortController.abort()
    }
  }, [userId])

  if (redirectToSignin) {
    return <Navigate to="/signin" />
  }

  return (
    <div className="card form-card">
      <h2>Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Joined:</strong> {user.created ? new Date(user.created).toDateString() : ''}</p>
      {jwt.user && jwt.user._id == user._id && (
        <div className="actions">
          <Link to={'/user/edit/' + user._id} className="btn">Edit</Link>
          <DeleteUser userId={user._id} />
        </div>
      )}
    </div>
  )
}
