import userData from '../fixtures/users.json'

describe('template spec', () => {
    it('passes', () => {
        cy.visit('https://automationteststore.com/index.php?rt=account/login')
        cy.get('[name=loginname]').type('lida123')
        cy.get('[name=password]').type('Test123!!')
        //cy.get('[title=Login]').click()
        cy.get('#loginFrm').submit()
        cy.contains('My Account').should('be.visible')
        cy.get('.maintext').should('contain', 'My Account').and('be.visible')
        cy.contains('My Account').should('be.visible')
    })
})