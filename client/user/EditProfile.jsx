import React, { useState, useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { read, update } from './api-user.js'

export default function EditProfile() {
  const { userId } = useParams()
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    error: '',
    redirectToProfile: false
  })
  const jwt = auth.isAuthenticated()

  // fill the form with the saved values
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    read({ userId: userId }, { t: jwt.token }, signal).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error })
      } else if (data) {
        setValues({ ...values, name: data.name, email: data.email })
      }
    })
    return function cleanup() {
      abortController.abort()
    }
  }, [userId])

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value })
  }

  // save the changes
  const clickSubmit = (event) => {
    event.preventDefault()
    const user = {
      name: values.name || undefined,
      email: values.email || undefined,
      password: values.password || undefined
    }
    update({ userId: userId }, { t: jwt.token }, user).then((data) => {
      if (!data) {
        setValues({ ...values, error: 'Could not reach the server' })
      } else if (data.error) {
        setValues({ ...values, error: data.error })
      } else {
        // keep the name in the menu up to date
        jwt.user.name = data.name
        jwt.user.email = data.email
        auth.authenticate(jwt, () => {
          setValues({ ...values, error: '', redirectToProfile: true })
        })
      }
    })
  }

  if (values.redirectToProfile) {
    return <Navigate to={'/user/' + userId} />
  }

  return (
    <div className="card form-card">
      <h2>Edit Profile</h2>
      <form onSubmit={clickSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" value={values.name} onChange={handleChange('name')} />
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={values.email} onChange={handleChange('email')} />
        <label htmlFor="password">New password (leave empty to keep the old one)</label>
        <input id="password" type="password" value={values.password} onChange={handleChange('password')} />
        {values.error && <p className="error">{values.error}</p>}
        <button type="submit" className="btn">Save</button>
      </form>
    </div>
  )
}
