import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { list, remove } from '../book/api-book.js'
import { create } from '../loan/api-loan.js'

export default function Books() {
  const [books, setBooks] = useState([])
  const [message, setMessage] = useState('')
  const jwt = auth.isAuthenticated()

  // get the books from the backend
  const loadBooks = (signal) => {
    list(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else {
        setBooks(data || [])
      }
    })
  }

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    loadBooks(signal)
    return function cleanup() {
      abortController.abort()
    }
  }, [])

  // check out a book for the signed in user
  const borrowBook = (book) => {
    create({ t: jwt.token }, { book: book._id, user: jwt.user._id }).then((data) => {
      if (data && data.error) {
        setMessage(data.error)
      } else {
        setMessage('You borrowed ' + book.title + '.')
        loadBooks()
      }
    })
  }

  // admin deletes a book
  const deleteBook = (book) => {
    remove({ bookId: book._id }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        setMessage(data.error)
      } else {
        setMessage(book.title + ' was removed.')
        loadBooks()
      }
    })
  }

  return (
    <div className="card">
      <div className="card-head">
        <h2>Books</h2>
        {auth.isAdmin() && <Link to="/books/new" className="btn">Add Book</Link>}
      </div>
      {message && <p className="notice">{message}</p>}
      {books.length === 0 ? (
        <p>No books yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Year</th>
              <th>Available</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.genre}</td>
                <td>{book.year}</td>
                <td>{book.available} / {book.copies}</td>
                <td className="actions">
                  {jwt && book.available > 0 && (
                    <button type="button" className="btn small" onClick={() => borrowBook(book)}>Borrow</button>
                  )}
                  {auth.isAdmin() && (
                    <Link to={'/books/edit/' + book._id} className="btn small plain">Edit</Link>
                  )}
                  {auth.isAdmin() && (
                    <button type="button" className="btn small danger" onClick={() => deleteBook(book)}>Delete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {!jwt && <p className="hint"><Link to="/signin">Sign in</Link> to borrow a book.</p>}
    </div>
  )
}
