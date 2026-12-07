import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { list } from './api-user.js'

export default function Users() {
  const [users, setUsers] = useState([])

  // get the users from the backend
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    list(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else {
        setUsers(data || [])
      }
    })
    return function cleanup() {
      abortController.abort()
    }
  }, [])

  return (
    <div className="card">
      <h2>Users</h2>
      {users.length === 0 ? (
        <p>No users yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Joined</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.role}</td>
                <td>{new Date(user.created).toDateString()}</td>
                <td><Link to={'/user/' + user._id}>View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
