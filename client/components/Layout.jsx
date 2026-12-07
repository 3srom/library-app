import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import logo from '../src/assets/logo.svg'

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const jwt = auth.isAuthenticated()

  // marks the link of the page we are on
  const isActive = (path) => {
    if (location.pathname == path)
      return 'nav-link active'
    else
      return 'nav-link'
  }

  const clickSignout = () => {
    auth.clearJWT(() => navigate('/'))
  }

  return (
    <header className="menu">
      <Link to="/" className="brand">
        <img src={logo} alt="Stacks logo" />
        <span>Stacks Library</span>
      </Link>
      <nav>
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/books" className={isActive('/books')}>Books</Link>
        <Link to="/users" className={isActive('/users')}>Users</Link>
        {!jwt && (
          <span>
            <Link to="/signup" className={isActive('/signup')}>Sign Up</Link>
            <Link to="/signin" className={isActive('/signin')}>Sign In</Link>
          </span>
        )}
        {jwt && (
          <span>
            <Link to="/loans/mine" className={isActive('/loans/mine')}>My Loans</Link>
            {auth.isAdmin() && (
              <Link to="/loans" className={isActive('/loans')}>All Loans</Link>
            )}
            <Link to={'/user/' + jwt.user._id} className={isActive('/user/' + jwt.user._id)}>My Profile</Link>
            <button type="button" className="nav-link nav-button" onClick={clickSignout}>Sign Out</button>
          </span>
        )}
      </nav>
    </header>
  )
}
