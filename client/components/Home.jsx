import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { list } from '../book/api-book.js'
import logo from '../src/assets/logo.svg'

export default function Home() {
  const [books, setBooks] = useState([])
  const jwt = auth.isAuthenticated()

  // get the books to show on the landing page
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    list(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else {
        setBooks(data || [])
      }
    })
    return function cleanup() {
      abortController.abort()
    }
  }, [])

  return (
    <div>
      <section className="hero">
        <img src={logo} alt="Stacks logo" />
        <div>
          <h1>Stacks Library</h1>
          <p>Find a book, borrow it, and bring it back. All in one place.</p>
          <p>New: sign in to see every book you borrowed on the My Loans page.</p>
          {jwt ? (
            <p>Welcome back, {jwt.user.name}.</p>
          ) : (
            <p>
              <Link to="/signup" className="btn">Sign Up</Link>
              <Link to="/signin" className="btn plain">Sign In</Link>
            </p>
          )}
        </div>
      </section>

      <h2>Our Books</h2>
      {books.length === 0 ? (
        <p>No books yet.</p>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <div className="book-card" key={book._id}>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <p className="hint">{book.genre} {book.year}</p>
              <p className={book.available > 0 ? 'in' : 'out'}>
                {book.available > 0 ? book.available + ' available' : 'All copies out'}
              </p>
            </div>
          ))}
        </div>
      )}
      <p><Link to="/books">See the full list</Link></p>
    </div>
  )
}
