import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/Home'
import Books from './src/books'
import Signup from './user/Signup'
import Signin from './lib/Signin'
import Users from './user/Users'
import Profile from './user/Profile'
import EditProfile from './user/EditProfile'
import NewBook from './book/NewBook'
import EditBook from './book/EditBook'
import MyLoans from './loan/MyLoans'
import Loans from './loan/Loans'
import EditLoan from './loan/EditLoan'
import PrivateRoute from './lib/PrivateRoute'

const MainRouter = () => {
  return (
    <div>
      <Layout />
      <main>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/books" element={<Books />} />
          <Route path="/books/new" element={<PrivateRoute><NewBook /></PrivateRoute>} />
          <Route path="/books/edit/:bookId" element={<PrivateRoute><EditBook /></PrivateRoute>} />
          <Route path="/users" element={<Users />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/user/edit/:userId" element={<PrivateRoute><EditProfile /></PrivateRoute>} />
          <Route path="/user/:userId" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/loans/mine" element={<PrivateRoute><MyLoans /></PrivateRoute>} />
          <Route path="/loans/edit/:loanId" element={<PrivateRoute><EditLoan /></PrivateRoute>} />
          <Route path="/loans" element={<PrivateRoute><Loans /></PrivateRoute>} />
        </Routes>
      </main>
    </div>
  )
}

export default MainRouter
