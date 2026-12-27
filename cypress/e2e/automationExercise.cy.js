describe('Automation Exercise - User Auth & Registration', () => {
  let user

  beforeEach(() => {
  
    cy.fixture('userData').then((data) => {
      user = data
    })

    cy.visit('https://automationexercise.com/')
    cy.get('body').should('be.visible')
  })

  it('Test Case 1: Register User (up to step 16)', () => {
    // Signup / Login და check 'New User Signup!'
    cy.contains('Signup / Login').click()
    cy.contains('New User Signup!').should('be.visible')

    // Signup
    cy.get('[data-qa="signup-name"]').type(user.name)
    cy.get('[data-qa="signup-email"]').type(user.email)
    cy.get('[data-qa="signup-button"]').click()

    // ვამოწმებთ 'ENTER ACCOUNT INFORMATION'
    cy.contains('Enter Account Information').should('be.visible')

    // ვავსებთ Title, Password და დაბადების თარიღს
    cy.get('#id_gender1').check()
    cy.get('[data-qa="password"]').type(user.password)
    cy.get('[data-qa="days"]').select(user.day)
    cy.get('[data-qa="months"]').select(user.month)
    cy.get('[data-qa="years"]').select(user.year)

    // ვნიშნავთ ორივე Checkbox-ს
    cy.get('#newsletter').check()
    cy.get('#optin').check()

    // ვავსებთ მისამართის დეტალებს fixture-დან
    cy.get('[data-qa="first_name"]').type(user.firstName)
    cy.get('[data-qa="last_name"]').type(user.lastName)
    cy.get('[data-qa="company"]').type(user.company)
    cy.get('[data-qa="address"]').type(user.address1)
    cy.get('[data-qa="address2"]').type(user.address2)
    cy.get('[data-qa="country"]').select(user.country)
    cy.get('[data-qa="state"]').type(user.state)
    cy.get('[data-qa="city"]').type(user.city)
    cy.get('[data-qa="zipcode"]').type(user.zipcode)
    cy.get('[data-qa="mobile_number"]').type(user.mobileNumber)

    // ვაჭერთ Create Account-ს და ვამოწმებთ 'ACCOUNT CREATED!'
    cy.get('[data-qa="create-account"]').click()
    cy.contains('Account Created!').should('be.visible')

    // ვაჭერთ Continue-ს და ვამოწმებთ 'Logged in as username'
    cy.get('[data-qa="continue-button"]').click()
    cy.contains(`Logged in as ${user.name}`).should('be.visible')

  })

    it('Test Case 2: Login User with correct email and password', () => {
    // ვაჭერთ Signup / Login-ს და ვამოწმებთ 'Login to your account'
    cy.contains('Signup / Login').click()
    cy.contains('Login to your account').should('be.visible')

    // ვიყენებთ Custom Command-ს და fixture მონაცემებს
    cy.login(user.email, user.password)

    // ვამოწმებთ, რომ შევიდა პროფილში
    cy.contains(`Logged in as ${user.name}`).should('be.visible')

    // ვშლით ექაუნთს და ვამოწმებთ 'ACCOUNT DELETED!'
    cy.contains('Delete Account').click()
    cy.contains('Account Deleted!').should('be.visible')
  })

  it('Test Case 3: Login User with incorrect email and password', () => {
    // ვაჭერთ Signup / Login-ს და ვამოწმებთ 'Login to your account'
    cy.contains('Signup / Login').click()
    cy.contains('Login to your account').should('be.visible')

    // ვიყენებთ cy.login-ს არასწორი მონაცემებით fixture-დან
    cy.login(user.wrongEmail, user.wrongPassword)

    // ვამოწმებთ შეცდომის შეტყობინებას
    cy.contains('Your email or password is incorrect!').should('be.visible')
  })

})
