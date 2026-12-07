import React, { useState, useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { read, update } from './api-loan.js'

// admin changes the due date of a loan
export default function EditLoan() {
  const { loanId } = useParams()
  const [values, setValues] = useState({
    title: '',
    member: '',
    due: '',
    error: '',
    redirect: false
  })
  const jwt = auth.isAuthenticated()

  // fill the form with the saved loan
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    read({ loanId: loanId }, { t: jwt.token }, signal).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error })
      } else if (data) {
        setValues({
          ...values,
          title: data.book ? data.book.title : '',
          member: data.user ? data.user.name : '',
          due: data.due ? data.due.substring(0, 10) : ''
        })
      }
    })
    return function cleanup() {
      abortController.abort()
    }
  }, [loanId])

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value })
  }

  // save the new due date
  const clickSubmit = (event) => {
    event.preventDefault()
    // noon so the day does not shift with the time zone
    const loan = { due: values.due + 'T12:00:00' }
    update({ loanId: loanId }, { t: jwt.token }, loan).then((data) => {
      if (!data) {
        setValues({ ...values, error: 'Could not reach the server' })
      } else if (data.error) {
        setValues({ ...values, error: data.error })
      } else {
        setValues({ ...values, error: '', redirect: true })
      }
    })
  }

  if (values.redirect) {
    return <Navigate to="/loans" />
  }

  return (
    <div className="card form-card">
      <h2>Edit Loan</h2>
      <p><strong>Book:</strong> {values.title}</p>
      <p><strong>Member:</strong> {values.member}</p>
      <form onSubmit={clickSubmit}>
        <label htmlFor="due">Due date</label>
        <input id="due" type="date" value={values.due} onChange={handleChange('due')} />
        {values.error && <p className="error">{values.error}</p>}
        <button type="submit" className="btn">Save</button>
      </form>
    </div>
  )
}
