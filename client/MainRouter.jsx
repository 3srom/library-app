import React, { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/Home'
import PrivateRoute from './lib/PrivateRoute'

// these pages load only when the user opens them
const Books = lazy(() => import('./src/books'))
const Signup = lazy(() => import('./user/Signup'))
const Signin = lazy(() => import('./lib/Signin'))
const Users = lazy(() => import('./user/Users'))
const Profile = lazy(() => import('./user/Profile'))
const EditProfile = lazy(() => import('./user/EditProfile'))
const NewBook = lazy(() => import('./book/NewBook'))
const EditBook = lazy(() => import('./book/EditBook'))
const MyLoans = lazy(() => import('./loan/MyLoans'))
const Loans = lazy(() => import('./loan/Loans'))
const EditLoan = lazy(() => import('./loan/EditLoan'))

const MainRouter = () => {
  return (
    <div>
      <Layout />
      <main>
        <Suspense fallback={<p>Loading...</p>}>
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
        </Suspense>
      </main>
    </div>
  )
}

export default MainRouter
