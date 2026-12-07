// get all
const list = async (signal) => {
  try {
    let response = await fetch('/api/books', {
      method: 'GET',
      signal: signal
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// add a new one, admin only
const create = async (credentials, book) => {
  try {
    let response = await fetch('/api/books', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: JSON.stringify(book)
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// get one by id
const read = async (params, signal) => {
  try {
    let response = await fetch('/api/books/' + params.bookId, {
      method: 'GET',
      signal: signal
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// change one, admin only
const update = async (params, credentials, book) => {
  try {
    let response = await fetch('/api/books/' + params.bookId, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: JSON.stringify(book)
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// delete one, admin only
const remove = async (params, credentials) => {
  try {
    let response = await fetch('/api/books/' + params.bookId, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

export { list, create, read, update, remove }
