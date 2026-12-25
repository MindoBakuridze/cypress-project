describe('Login Test', () => {
  it('log in with correct credentials', () => {
    cy.login('MindiaQaTest@gmail.com', '19922930')
    cy.contains('Logged in as').should('be.visible')
})
    it('log in with incorrect credentials', () => {
    cy.login('MindiaQaTest@gmail.com', '19922931')
    cy.contains('Your email or password is incorrect!').should('be.visible')
  })
})