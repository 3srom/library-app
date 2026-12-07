import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { remove } from './api-user.js'

export default function DeleteUser(props) {
  const [open, setOpen] = useState(false)
  const [redirect, setRedirect] = useState(false)
  const jwt = auth.isAuthenticated()

  // delete the account then sign out
  const deleteAccount = () => {
    remove({ userId: props.userId }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else {
        auth.clearJWT(() => console.log('deleted'))
        setRedirect(true)
      }
    })
  }

  if (redirect) {
    return <Navigate to="/" />
  }

  if (open) {
    return (
      <span className="confirm">
        Delete your account?
        <button type="button" className="btn danger" onClick={deleteAccount}>Confirm</button>
        <button type="button" className="btn plain" onClick={() => setOpen(false)}>Cancel</button>
      </span>
    )
  }

  return (
    <button type="button" className="btn danger" onClick={() => setOpen(true)}>Delete</button>
  )
}
