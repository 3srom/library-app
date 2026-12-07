// sign up, sign in, borrow a book, return it, sign out
describe('Stacks Library', () => {
  const email = 'cy' + Date.now() + '@test.com'
  const password = 'test1234'

  it('shows the home page with the book list', () => {
    cy.visit('/')
    cy.contains('h1', 'Stacks Library')
    cy.contains('Our Books')
    cy.get('.book-card').should('have.length.greaterThan', 0)
    cy.screenshot('home')
  })

  it('shows an error for a wrong sign in', () => {
    cy.visit('/signin')
    cy.get('#email').type('nobody@test.com')
    cy.get('#password').type('wrong123')
    cy.get('form').contains('button', 'Sign In').click()
    cy.get('.error').should('be.visible')
    cy.screenshot('wrong-signin')
  })

  it('lets a new user sign up, borrow and return a book', () => {
    cy.visit('/signup')
    cy.get('#name').type('Cypress User')
    cy.get('#email').type(email)
    cy.get('#password').type(password)
    cy.get('form').contains('button', 'Sign Up').click()
    cy.contains('New account successfully created.')

    cy.contains('a', 'Sign In').click()
    cy.get('#email').type(email)
    cy.get('#password').type(password)
    cy.get('form').contains('button', 'Sign In').click()
    cy.contains('Welcome back, Cypress User.')
    cy.screenshot('signed-in')
    cy.contains('nav', 'My Profile')
    cy.contains('nav', 'Sign Out')

    cy.contains('nav a', 'Books').click()
    cy.contains('button', 'Borrow').first().click()
    cy.contains('.notice', 'You borrowed')
    cy.screenshot('borrowed')

    cy.contains('nav a', 'My Loans').click()
    cy.contains('h2', 'My Loans')
    cy.contains('button', 'Return').click()
    cy.contains('td', 'returned')
    cy.screenshot('returned')

    cy.contains('button', 'Sign Out').click()
    cy.contains('nav', 'Sign In')
  })
})
