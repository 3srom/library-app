import React, { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import auth from './auth-helper.js'
import { signin } from './api-auth.js'

export default function Signin() {
  const location = useLocation()
  const [values, setValues] = useState({
    email: '',
    password: '',
    error: '',
    redirectToReferrer: false
  })

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value })
  }

  // send email and password, save the token if it worked
  const clickSubmit = (event) => {
    event.preventDefault()
    const user = {
      email: values.email || undefined,
      password: values.password || undefined
    }
    signin(user).then((data) => {
      if (!data) {
        setValues({ ...values, error: 'Could not reach the server' })
      } else if (data.error) {
        setValues({ ...values, error: data.error })
      } else {
        auth.authenticate(data, () => {
          setValues({ ...values, error: '', redirectToReferrer: true })
        })
      }
    })
  }

  // go back to the page they wanted
  const from = (location.state && location.state.from) || '/'
  if (values.redirectToReferrer) {
    return <Navigate to={from} />
  }

  return (
    <div className="card form-card">
      <h2>Sign In</h2>
      <form onSubmit={clickSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={values.email} onChange={handleChange('email')} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={values.password} onChange={handleChange('password')} />
        {values.error && <p className="error">{values.error}</p>}
        <button type="submit" className="btn">Sign In</button>
      </form>
      <p>No account yet? <Link to="/signup">Sign up</Link></p>
    </div>
  )
}
