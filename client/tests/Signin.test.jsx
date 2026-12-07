import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter } from 'react-router-dom'
import Signin from '../lib/Signin'
import { signin } from '../lib/api-auth.js'

// fake backend call so the test does not need the server
vi.mock('../lib/api-auth.js', () => ({
  signin: vi.fn(),
  signout: vi.fn()
}))

describe('Signin page', () => {
  it('shows the email and password boxes', () => {
    render(<MemoryRouter><Signin /></MemoryRouter>)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument()
  })

  it('keeps what the user types', () => {
    render(<MemoryRouter><Signin /></MemoryRouter>)
    const email = screen.getByLabelText('Email')
    fireEvent.change(email, { target: { value: 'sam@test.com' } })
    expect(email.value).toBe('sam@test.com')
  })

  it('shows the error from the backend', async () => {
    signin.mockResolvedValue({ error: 'User not found' })
    render(<MemoryRouter><Signin /></MemoryRouter>)
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'nobody@test.com' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong123' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))
    expect(await screen.findByText('User not found')).toBeInTheDocument()
  })
})
