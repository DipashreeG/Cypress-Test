describe('ENV', () => {
  beforeEach(() => {
   // cy.visit(Cypress.env('url'));   // loads URL from env file
     cy.visit(Cypress.env('URL')); 
    //cy.log('URL:', Cypress.env('url'));

  });
   //with cypress.env file
  it.skip('check the Login', () => {
    cy.get('#user-name',{ timeout: 10000 }).should('be.visible').type(Cypress.env('APP_USERNAME'));
    cy.get('#password').should('be.visible').type(Cypress.env('APP_PASSWORD'));
    cy.get('input[type=submit]').click();

    // ✅ After login, SauceDemo shows "Products"
    cy.get('.title').should('have.text', 'Products');
  });
});

//with .env
describe('Login', () => {
  beforeEach(() => {
    cy.log('Loaded URL:', Cypress.env('url'));
    cy.visit(Cypress.env('url'));
  });

  it.only('logs into SauceDemo', () => {
    cy.get('#user-name').type(Cypress.env('username'));
    cy.get('#password').type(Cypress.env('password'));
    cy.get('input[type=submit]').click();

    cy.get('.title').should('have.text', 'Products');
  });
});
