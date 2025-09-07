import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I open the login page', () => {
  cy.visit('/login');
});

When('I enter valid credentials', () => {
  cy.get('#username').type('admin');
  cy.get('#password').type('password');
  cy.get('button[type="submit"]').click();
});

Then('I should see the dashboard', () => {
  cy.contains('Welcome').should('be.visible');
});
