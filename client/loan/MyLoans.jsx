import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { listByUser, returnBook } from './api-loan.js'

export default function MyLoans() {
  const [loans, setLoans] = useState([])
  const [message, setMessage] = useState('')
  const jwt = auth.isAuthenticated()

  // get my loans from the backend
  const loadLoans = (signal) => {
    listByUser({ userId: jwt.user._id }, { t: jwt.token }, signal).then((data) => {
      if (data && data.error) {
        setMessage(data.error)
      } else {
        setLoans(data || [])
      }
    })
  }

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    loadLoans(signal)
    return function cleanup() {
      abortController.abort()
    }
  }, [])

  // give a book back
  const clickReturn = (loan) => {
    returnBook({ loanId: loan._id }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        setMessage(data.error)
      } else {
        setMessage('Book returned.')
        loadLoans()
      }
    })
  }

  return (
    <div className="card">
      <h2>My Loans</h2>
      {message && <p className="notice">{message}</p>}
      {loans.length === 0 ? (
        <p>You have no loans. <Link to="/books">Find a book</Link></p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Book</th>
              <th>Borrowed</th>
              <th>Due</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan._id}>
                <td>{loan.book ? loan.book.title : 'Removed book'}</td>
                <td>{new Date(loan.borrowed).toDateString()}</td>
                <td>{loan.due ? new Date(loan.due).toDateString() : ''}</td>
                <td>{loan.status}</td>
                <td className="actions">
                  {loan.status !== 'returned' && (
                    <button type="button" className="btn small" onClick={() => clickReturn(loan)}>Return</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
