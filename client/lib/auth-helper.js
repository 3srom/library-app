import { signout } from './api-auth.js'

// the token is kept in sessionStorage
const auth = {
  // gives back the saved token and user, or false
  isAuthenticated() {
    if (typeof window == 'undefined')
      return false

    if (sessionStorage.getItem('jwt'))
      return JSON.parse(sessionStorage.getItem('jwt'))
    else
      return false
  },
  // save it after sign in
  authenticate(jwt, cb) {
    if (typeof window !== 'undefined')
      sessionStorage.setItem('jwt', JSON.stringify(jwt))
    cb()
  },
  // remove it on sign out
  clearJWT(cb) {
    if (typeof window !== 'undefined')
      sessionStorage.removeItem('jwt')
    cb()
    signout().then(() => {
      document.cookie = 't=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
    })
  },
  // true when the signed in user is an admin
  isAdmin() {
    const jwt = auth.isAuthenticated()
    return jwt && jwt.user && jwt.user.role === 'admin'
  }
}

export default auth
