import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { list, returnBook, remove } from './api-loan.js'

// admin page, shows every loan
export default function Loans() {
  const [loans, setLoans] = useState([])
  const [message, setMessage] = useState('')
  const jwt = auth.isAuthenticated()

  // get all the loans from the backend
  const loadLoans = (signal) => {
    list({ t: jwt.token }, signal).then((data) => {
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

  // mark a loan as returned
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

  // delete a loan
  const clickDelete = (loan) => {
    remove({ loanId: loan._id }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        setMessage(data.error)
      } else {
        setMessage('Loan removed.')
        loadLoans()
      }
    })
  }

  return (
    <div className="card">
      <h2>All Loans</h2>
      {message && <p className="notice">{message}</p>}
      {loans.length === 0 ? (
        <p>No loans yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Book</th>
              <th>Member</th>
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
                <td>{loan.user ? loan.user.name : 'Removed user'}</td>
                <td>{new Date(loan.borrowed).toDateString()}</td>
                <td>{loan.due ? new Date(loan.due).toDateString() : ''}</td>
                <td>{loan.status}</td>
                <td className="actions">
                  {loan.status !== 'returned' && (
                    <button type="button" className="btn small" onClick={() => clickReturn(loan)}>Return</button>
                  )}
                  <Link to={'/loans/edit/' + loan._id} className="btn small plain">Edit</Link>
                  <button type="button" className="btn small danger" onClick={() => clickDelete(loan)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
