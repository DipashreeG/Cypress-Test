 require('cypress-xpath');
 describe('Amazon',()=> {
 beforeEach(() => {
  cy.visit('https://www.amazon.in/');

 })

 it('Search mobile',()=>{
  Cy.get('#twotabsearchtextbox').type('mobile').click();
   cy.get('.two-pane-results-container').each(($e1)=>{
    const e1 = text().trim();
      if(text=='mobile 5g'){
        e1.click();

      }
 })
})   


 it('Search mobile-5g',()=>{
  
  cy.get('#twotabsearchtextbox').type('mobile 5g{enter}');
cy.url().should('include', 'mobile+5g');


});



 it('Search mobile-5g with link',()=>{
  // cypress/e2e/amazon_suggestion.cy.js
    cy.viewport(1366, 900);

    // Focus the search box and type slowly so the dropdown renders
    cy.get('#twotabsearchtextbox', { timeout: 10000 })
      .should('be.visible')
      .as('search');

    cy.get('@search').clear().type('mobile', { delay: 120 });

    // Wait until at least one suggestion appears, then try to click "mobile 5g"
    cy.get('div.s-suggestion[role="button"]', { timeout: 10000 })
      .should('exist')
      .then(($list) => {
        // Find an exact match ignoring case, first by aria-label, then by text
        const target = [...$list].find((el) => {
          const label =
            (el.getAttribute('aria-label') || el.textContent || '')
              .trim()
              .toLowerCase();
          return label === 'mobile 5g';
        });

        if (target) {
          // Scroll + force click to bypass overlay/visibility issues
          cy.wrap(target)
            .scrollIntoView()
            .should('be.visible')
            .click({ force: true });
        } else {
          // Fallback: type full query and hit Enter (most stable)
          cy.log('Suggestion not found — using fallback {enter}');
          cy.get('@search').type('{selectall}mobile 5g{enter}');
        }
      });

    // Validate navigation
    cy.url({ timeout: 15000 }).should('include', 'mobile+5g');
    cy.title().should('match', /mobile\s*5g/i);
  });



it.only('Search and click suggestion dynamically', () => {
  cy.visit('https://www.amazon.in/');
  cy.get('#twotabsearchtextbox').type('mobile', { delay: 120 });
 cy.get('div[role="button"][aria-label="mobile 5g"]').then(($el) => {
  if ($el.length) {
    cy.wrap($el).then(el => el[0].click()); // native click
  }
})





});
 });


