import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { create } from './api-user.js'

export default function Signup() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    open: false,
    error: ''
  })

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value })
  }

  // send the new user to the backend
  const clickSubmit = (event) => {
    event.preventDefault()
    const user = {
      name: values.name || undefined,
      email: values.email || undefined,
      password: values.password || undefined
    }
    create(user).then((data) => {
      if (!data) {
        setValues({ ...values, error: 'Could not reach the server' })
      } else if (data.error) {
        setValues({ ...values, error: data.error })
      } else {
        setValues({ ...values, error: '', open: true })
      }
    })
  }

  if (values.open) {
    return (
      <div className="card form-card">
        <h2>New Account</h2>
        <p className="success">New account successfully created.</p>
        <Link to="/signin" className="btn">Sign In</Link>
      </div>
    )
  }

  return (
    <div className="card form-card">
      <h2>Sign Up</h2>
      <form onSubmit={clickSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" value={values.name} onChange={handleChange('name')} />
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={values.email} onChange={handleChange('email')} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={values.password} onChange={handleChange('password')} />
        {values.error && <p className="error">{values.error}</p>}
        <button type="submit" className="btn">Sign Up</button>
      </form>
      <p>Already have an account? <Link to="/signin">Sign in</Link></p>
    </div>
  )
}
