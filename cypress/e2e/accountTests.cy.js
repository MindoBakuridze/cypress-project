describe('Account Management Tests', () => {

  beforeEach(() => {
    cy.login('Mindia92', '19923029')
  })

    it('Test 1: Edit account details', () => {
    // 1. ვაჭერთ "Edit account details" ლინკს
    cy.get('a[data-original-title="Edit account details"]').click()

    // 2. ვასუფთავებთ ველს (.clear()) და ვწერთ ახალ მნიშვნელობას
    cy.get('#AccountFrm_firstname').clear().type('MindiaNew')
    cy.get('#AccountFrm_telephone').clear().type('555123456')

    // 3. ვაჭერთ Continue ღილაკს
    cy.get('button[title="Continue"]').click()

    // 4. ვამოწმებთ, რომ გამოჩნდა მწვანე წარმატების შეტყობინება
    cy.get('.alert-success')
      .should('be.visible')
      .and('contain', 'Success: Your account has been successfully updated.')
    })
    
    
      it('Test 2: Add new address in Manage Address Book', () => {
    // 1. ვაჭერთ "Manage Address Book" ღილაკს
    cy.get('a[data-original-title="Manage Address Book"]').first().click()

    // 2. ვაჭერთ "New Address" ღილაკს ახალი მისამართის დასამატებლად
    cy.get('a[title="New Address"]').click()

    // 3. ვავსებთ სავალდებულო ველებს სატესტო მონაცემებით
    cy.get('#AddressFrm_firstname').type('Mindia')
    cy.get('#AddressFrm_lastname').type('Bakuridze')
    cy.get('#AddressFrm_address_1').type('Pekini Ave 15')
    cy.get('#AddressFrm_city').type('Tbilisi')

    // 4. ვირჩევთ ქვეყანას და რეგიონს Dropdown-იდან
    cy.get('#AddressFrm_country_id').select('Georgia')
    cy.get('#AddressFrm_zone_id').select('Tbilisi')

    // 5. ვწერთ საფოსტო ინდექსს და ვაჭერთ Continue-ს
    cy.get('#AddressFrm_postcode').type('0160')
    cy.get('button[title="Continue"]').click()

    // 6. ვამოწმებთ მწვანე წარმატების შეტყობინებას
    cy.get('.alert-success')
      .should('be.visible')
      .and('contain', 'Your address has been successfully inserted')
  })

  it('Test 3: Change password', () => {
    // 1. ვაჭერთ "Change password" ლინკს
    cy.get('a[data-original-title="Change password"]').first().click()

    // 2. ვწერთ მიმდინარე პაროლს და ორჯერ ახალ პაროლს
    cy.get('#PasswordFrm_current_password').type('19923029')
    cy.get('#PasswordFrm_password').type('19922930')
    cy.get('#PasswordFrm_confirm').type('19922930')

    // 3. ვაჭერთ Continue ღილაკს
    cy.get('button[title="Continue"]').click()

    // 4. ვამოწმებთ მწვანე წარმატების შეტყობინებას
    cy.get('.alert-success')
      .should('be.visible')
      .and('contain', 'Success: Your password has been successfully updated.')
  })


})
