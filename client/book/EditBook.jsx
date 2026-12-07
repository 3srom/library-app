import React, { useState, useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { read, update } from './api-book.js'

export default function EditBook() {
  const { bookId } = useParams()
  const [values, setValues] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    year: '',
    copies: 1,
    available: 1,
    error: '',
    redirect: false
  })
  const jwt = auth.isAuthenticated()

  // fill the form with the saved book
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    read({ bookId: bookId }, signal).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error })
      } else if (data) {
        setValues({
          ...values,
          title: data.title,
          author: data.author,
          isbn: data.isbn || '',
          genre: data.genre || '',
          year: data.year || '',
          copies: data.copies,
          available: data.available
        })
      }
    })
    return function cleanup() {
      abortController.abort()
    }
  }, [bookId])

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value })
  }

  // save the changes
  const clickSubmit = (event) => {
    event.preventDefault()
    const book = {
      title: values.title,
      author: values.author,
      isbn: values.isbn,
      genre: values.genre,
      year: values.year || undefined,
      copies: values.copies,
      available: values.available
    }
    update({ bookId: bookId }, { t: jwt.token }, book).then((data) => {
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
    return <Navigate to="/books" />
  }

  return (
    <div className="card form-card">
      <h2>Edit Book</h2>
      <form onSubmit={clickSubmit}>
        <label htmlFor="title">Title</label>
        <input id="title" type="text" value={values.title} onChange={handleChange('title')} />
        <label htmlFor="author">Author</label>
        <input id="author" type="text" value={values.author} onChange={handleChange('author')} />
        <label htmlFor="isbn">ISBN</label>
        <input id="isbn" type="text" value={values.isbn} onChange={handleChange('isbn')} />
        <label htmlFor="genre">Genre</label>
        <input id="genre" type="text" value={values.genre} onChange={handleChange('genre')} />
        <label htmlFor="year">Year</label>
        <input id="year" type="number" value={values.year} onChange={handleChange('year')} />
        <label htmlFor="copies">Copies</label>
        <input id="copies" type="number" min="0" value={values.copies} onChange={handleChange('copies')} />
        <label htmlFor="available">Available</label>
        <input id="available" type="number" min="0" value={values.available} onChange={handleChange('available')} />
        {values.error && <p className="error">{values.error}</p>}
        <button type="submit" className="btn">Save</button>
      </form>
    </div>
  )
}
