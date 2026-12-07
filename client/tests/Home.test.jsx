import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter } from 'react-router-dom'
import Home from '../components/Home'
import { list } from '../book/api-book.js'

// fake book list
vi.mock('../book/api-book.js', () => ({
  list: vi.fn()
}))

describe('Home page', () => {
  it('shows the site name and the sign up link', async () => {
    list.mockResolvedValue([])
    render(<MemoryRouter><Home /></MemoryRouter>)
    expect(screen.getByText('Stacks Library')).toBeInTheDocument()
    expect(screen.getByText('Sign Up')).toBeInTheDocument()
    expect(await screen.findByText('No books yet.')).toBeInTheDocument()
  })

  it('shows the books from the backend', async () => {
    list.mockResolvedValue([
      { _id: '1', title: 'Dune', author: 'Frank Herbert', genre: 'Fiction', year: 1965, available: 2 },
      { _id: '2', title: 'Emma', author: 'Jane Austen', genre: 'Fiction', year: 1815, available: 0 }
    ])
    render(<MemoryRouter><Home /></MemoryRouter>)
    expect(await screen.findByText('Dune')).toBeInTheDocument()
    expect(screen.getByText('2 available')).toBeInTheDocument()
    expect(screen.getByText('All copies out')).toBeInTheDocument()
  })
})
