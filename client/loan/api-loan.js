// check out a book
const create = async (credentials, loan) => {
  try {
    let response = await fetch('/api/loans', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: JSON.stringify(loan)
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// get all, admin only
const list = async (credentials, signal) => {
  try {
    let response = await fetch('/api/loans', {
      method: 'GET',
      signal: signal,
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// get the loans of one user
const listByUser = async (params, credentials, signal) => {
  try {
    let response = await fetch('/api/loans/by/' + params.userId, {
      method: 'GET',
      signal: signal,
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// get one by id
const read = async (params, credentials, signal) => {
  try {
    let response = await fetch('/api/loans/' + params.loanId, {
      method: 'GET',
      signal: signal,
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// change one, admin only
const update = async (params, credentials, loan) => {
  try {
    let response = await fetch('/api/loans/' + params.loanId, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: JSON.stringify(loan)
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// give the book back
const returnBook = async (params, credentials) => {
  try {
    let response = await fetch('/api/loans/' + params.loanId + '/return', {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// delete one, admin only
const remove = async (params, credentials) => {
  try {
    let response = await fetch('/api/loans/' + params.loanId, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

export { create, list, listByUser, read, update, returnBook, remove }
