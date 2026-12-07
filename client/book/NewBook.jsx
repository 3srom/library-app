import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { create } from './api-book.js'

export default function NewBook() {
  const [values, setValues] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    year: '',
    copies: 1,
    error: '',
    redirect: false
  })
  const jwt = auth.isAuthenticated()

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value })
  }

  // send the new book to the backend
  const clickSubmit = (event) => {
    event.preventDefault()
    const book = {
      title: values.title || undefined,
      author: values.author || undefined,
      isbn: values.isbn || undefined,
      genre: values.genre || undefined,
      year: values.year || undefined,
      copies: values.copies,
      available: values.copies
    }
    create({ t: jwt.token }, book).then((data) => {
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
      <h2>Add Book</h2>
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
        <input id="copies" type="number" min="1" value={values.copies} onChange={handleChange('copies')} />
        {values.error && <p className="error">{values.error}</p>}
        <button type="submit" className="btn">Add Book</button>
      </form>
    </div>
  )
}
